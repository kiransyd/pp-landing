'use client';

import React, { useEffect, useState } from 'react';
import posthog from 'posthog-js';
import { SIGNUP_URL, signupUrl, FORWARDED_PARAMS } from '@/lib/appLink';

const LEAD_FLAG = 'pp_lead_fired';

type Fbq = (...args: unknown[]) => void;

function getCookie(name: string) {
  return (
    document.cookie
      .split('; ')
      .find((c) => c.startsWith(name + '='))
      ?.split('=')[1] || ''
  );
}

/** Meta "Lead" via Pixel + Conversions API, deduped by event_id, once per browser session. */
function fireLeadOnce() {
  try {
    if (sessionStorage.getItem(LEAD_FLAG)) return;
    sessionStorage.setItem(LEAD_FLAG, '1');
  } catch {
    // storage unavailable: still fire, worst case a duplicate
  }
  const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (fbq) fbq('track', 'Lead', {}, { eventID: eventId });
  const body = JSON.stringify({
    event_name: 'Lead',
    event_id: eventId,
    source_url: window.location.href,
    fbc: getCookie('_fbc'),
    fbp: getCookie('_fbp'),
  });
  // keepalive lets the request finish after we navigate away
  fetch('/api/meta-capi', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => {});
}

export function trackCtaClick(location: string, plan?: string) {
  posthog.capture(
    'cta_clicked',
    { location, ...(plan ? { plan } : {}) },
    { send_instantly: true, transport: 'sendBeacon' },
  );
  fireLeadOnce();
}

// Keep only recognised campaign parameters for this tab. Internal navigation
// must not turn a referred signup into a direct one.
function signupDestination(location: string) {
  const current = new URLSearchParams(window.location.search);
  const campaign = new URLSearchParams();
  for (const key of FORWARDED_PARAMS) {
    const value = current.get(key);
    if (value) campaign.set(key, value);
  }
  let search = campaign;
  try {
    if (campaign.size) sessionStorage.setItem('pp_campaign', campaign.toString());
    else search = new URLSearchParams(sessionStorage.getItem('pp_campaign') || '');
  } catch {
    /* Storage is optional. */
  }
  if (!search.has('ref')) search.set('ref', 'pp_' + location);
  return signupUrl(search);
}

interface SignupLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  /** Where on the site the CTA lives, e.g. "nav", "hero", "pricing_card". */
  location: string;
  plan?: string;
}

/** Every "sign up" CTA on the site goes through this. */
export function SignupLink({ location, plan, onClick, children, ...rest }: SignupLinkProps) {
  const [href, setHref] = useState(SIGNUP_URL);
  useEffect(() => {
    setHref(signupDestination(location));
  }, [location]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    trackCtaClick(location, plan);
    // New tab / window: let the browser handle it, tracking already sent.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const target = signupDestination(location);
    // Give the pixel a moment; CAPI + PostHog use keepalive/beacon and survive navigation.
    window.setTimeout(() => window.location.assign(target), 150);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
