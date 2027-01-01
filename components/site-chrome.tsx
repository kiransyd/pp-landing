"use client";

import { useReducedMotion } from '@/lib/use-reduced-motion';
import React, { useEffect, useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Globe, ChevronDown, Menu, X, Instagram, Twitter } from 'lucide-react';
import { motion, useScroll, useTransform, useInView, useMotionValue, animate, type Variants } from 'motion/react';
import { SignupLink } from '@/components/signup-link';

export const SITE_URL = 'https://practicepapers.io';

function pageUrl(path: string) {
  return SITE_URL + (path.endsWith('/') ? path : path + '/');
}
export const SITE_NAME = 'PracticePapers.io';
export const CURRENT_YEAR = new Date().getFullYear();

/* ------------------------------------------------------------------ */
/*  SHARED MOTION VARIANTS (match the home page's reveal feel)         */
/* ------------------------------------------------------------------ */

export const containerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

export const itemVariant: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(5px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring', bounce: 0, duration: 0.8 } },
};

/* ------------------------------------------------------------------ */
/*  COUNT-UP (animated stat, identical to the home page)              */
/* ------------------------------------------------------------------ */

export function CountUp({ to, suffix = '', prefix = '' }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const motionVal = useMotionValue(0);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (reduce) {
      if (ref.current) ref.current.textContent = prefix + to + suffix;
      return;
    }
    if (!inView) return;
    const controls = animate(motionVal, to, {
      duration: 1.5,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = prefix + Math.round(v) + suffix;
      },
    });
    return controls.stop;
  }, [reduce, inView, motionVal, to, suffix, prefix]);
  return <span ref={ref}>{prefix}{reduce ? to : 0}{suffix}</span>;
}

/* ------------------------------------------------------------------ */
/*  BROWSER FRAME (glassmorphic product-shot chrome, like home)       */
/* ------------------------------------------------------------------ */

export function BrowserFrame({ url, children, glow, style }: { url: string; children: React.ReactNode; glow?: string; style?: React.CSSProperties }) {
  return (
    <div className="screenshot-wrap" style={style}>
      <div className="screenshot-placeholder">
        <div className="screenshot-inner-chrome">
          <div className="browser-dots">
            <div className="browser-dot dot-red" />
            <div className="browser-dot dot-yellow" />
            <div className="browser-dot dot-green" />
          </div>
          <div className="browser-url">{url}</div>
        </div>
        <div className="screenshot-body-content">
          {glow && <div className="glow-blob" style={{ width: 240, height: 240, background: glow, top: '-40px', right: '-40px' }} />}
          {children}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SEO HEAD                                                           */
/* ------------------------------------------------------------------ */

type JsonLd = Record<string, unknown>;

interface SeoProps {
  title: string;
  description: string;
  /** Path beginning with "/" — used to build the canonical + og:url. */
  path: string;
  image?: string;
  /** Defaults to "website". Use "article" for blog-style pages. */
  type?: string;
  keywords?: string;
  /** One or more JSON-LD objects injected as <script type="application/ld+json">. */
  jsonLd?: JsonLd | JsonLd[];
  /** Page-level CSS injected into <head> as a <style> tag. */
  css?: string;
  noIndex?: boolean;
}

export function Seo({
  title,
  description,
  path,
  image = '/og-pp.png',
  type = 'website',
  keywords,
  jsonLd,
  css,
  noIndex = false,
}: SeoProps) {
  const canonical = pageUrl(path);
  const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_AU" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />

      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}

      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </Head>
  );
}

/* ------------------------------------------------------------------ */
/*  NAV                                                                */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
];

export const COURSE_LINKS = [
  { href: '/hsc-maths-standard-2', label: 'Standard 2' },
  { href: '/hsc-maths-advanced', label: 'Advanced' },
  { href: '/hsc-maths-extension-1', label: 'Extension 1' },
  { href: '/hsc-maths-extension-2', label: 'Extension 2' },
  { href: '/hsc-maths-past-papers', label: 'Past Papers' },
];

export const BLOG_URL = '/blog';
const RESOURCES = [
  { label: 'Past paper finder', href: '/hsc-maths-past-papers/#question-finder' },
  { label: 'Topic worksheets', href: BLOG_URL + '/hsc-maths-by-topic/#worksheet' },
  { label: 'Formula sheet', href: BLOG_URL + '/hsc-maths-formula-sheet/' },
  { label: 'Study guides', href: BLOG_URL + '/' },
];

type NavMenu = 'courses' | 'resources';

export function SiteNav() {
  const [openMenu, setOpenMenu] = React.useState<{ id: NavMenu; pinned: boolean } | null>(null);
  const linksRef = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!openMenu) return;
    const trigger = linksRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
    const onOutsidePress = (event: PointerEvent) => {
      if (!trigger?.parentElement?.contains(event.target as Node)) setOpenMenu(null);
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (trigger?.parentElement?.contains(document.activeElement)) trigger.focus();
      setOpenMenu(null);
    };
    document.addEventListener('pointerdown', onOutsidePress);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('pointerdown', onOutsidePress);
      document.removeEventListener('keydown', onEscape);
    };
  }, [openMenu]);

  function dropdown(id: NavMenu, label: string, items: typeof COURSE_LINKS) {
    const expanded = openMenu?.id === id;
    return (
      <div
        className="site-nav-courses"
        onPointerEnter={event => {
          if (event.pointerType === 'mouse' && !expanded) setOpenMenu({ id, pinned: false });
        }}
        onPointerLeave={event => {
          if (event.pointerType === 'mouse' && expanded && !openMenu.pinned) setOpenMenu(null);
        }}
        onBlur={event => {
          if (expanded && !event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
        }}
      >
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id + '-links'}
          onClick={() => setOpenMenu(expanded && openMenu.pinned ? null : { id, pinned: true })}
        >
          {label} <ChevronDown size={14} />
        </button>
        <div id={id + '-links'} className="site-nav-menu">
          <ul>
            {items.map(item => (
              <li key={item.href}>
                {id === 'resources'
                  ? <a href={item.href} onClick={() => setOpenMenu(null)}>{item.label}</a>
                  : <Link href={item.href} onClick={() => setOpenMenu(null)}>{item.label}</Link>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const { pathname } = useRouter();
  const isActive = (href: string) => pathname === href || pathname === `${href}/`;
  const [scrolled, setScrolled] = React.useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-nav-bar liquid-glass">
        <div className="site-nav-left">
          <Link href="/" className="site-nav-logo"><Globe size={22} />PracticePapers.io</Link>
          <div ref={linksRef} className="site-nav-links">
            {NAV_LINKS.slice(0, 2).map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? 'is-active' : undefined}>{l.label}</Link>
            ))}
            {dropdown('courses', 'Courses', COURSE_LINKS)}
            <Link href="/about" className={isActive('/about') ? 'is-active' : undefined}>About</Link>
            {dropdown('resources', 'Free resources', RESOURCES)}
          </div>
        </div>
        <div className="site-nav-right">
          <SignupLink location="nav" className="site-nav-cta liquid-glass">Join the beta</SignupLink>
          <button type="button" className="site-nav-burger" aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen((o) => !o)}>
            {mobileNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {mobileNavOpen && (
        <div className="site-nav-mobile">
          {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => setMobileNavOpen(false)}>{l.label}</Link>)}
          <p className="site-nav-mobile-label">Courses</p>
          {COURSE_LINKS.map((c) => <Link key={c.href} href={c.href} onClick={() => setMobileNavOpen(false)}>{c.label}</Link>)}
          <p className="site-nav-mobile-label">Free resources</p>
          {RESOURCES.map(r => <a key={r.href} href={r.href} onClick={() => setMobileNavOpen(false)}>{r.label}</a>)}
          <SignupLink location="nav_mobile" className="site-nav-mobile-cta" onClick={() => setMobileNavOpen(false)}>Join the beta</SignupLink>
        </div>
      )}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  PAPER SHEET — warm exam-paper chapter that rises over the night    */
/* ------------------------------------------------------------------ */

export function PaperSheet({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [96, 48]);
  return (
    <motion.div ref={ref} className="paper-sheet" style={{ scale: reduce ? 1 : scale, borderRadius: reduce ? 48 : radius }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link href="/" className="footer-logo">PracticePapers.io</Link>
        <ul className="footer-links">
          <li><Link href="/features">Features</Link></li>
          <li><Link href="/pricing">Pricing</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/#faq">FAQ</Link></li>
          <li><SignupLink location="footer">Join beta</SignupLink></li>
          <li><a href={BLOG_URL + '/'}>Blog</a></li>
          <li><Link href="/privacy">Privacy</Link></li>
          <li><Link href="/terms">Terms</Link></li>
        </ul>
        <div className="footer-end">
          <a href="https://www.instagram.com/practicepapers.io" target="_blank" rel="noreferrer" aria-label="PracticePapers on Instagram" className="footer-social"><Instagram size={16} /></a>
          <a href="https://x.com/practicepapers" target="_blank" rel="noreferrer" aria-label="PracticePapers on X" className="footer-social"><Twitter size={16} /></a>
          <span className="footer-copy">© {CURRENT_YEAR} PracticePapers.io</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  SHARED JSON-LD HELPERS                                             */
/* ------------------------------------------------------------------ */

export function breadcrumbLd(items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: pageUrl(it.path),
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  SHARED DESIGN-SYSTEM CSS (used by sub-pages)                       */
/* ------------------------------------------------------------------ */

export const NAV_CSS = `
  /* LIQUID GLASS (same as the hero) */
  .liquid-glass {
    background: rgba(129, 140, 248, 0.07);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    box-shadow: inset 0 1px 1px rgba(199, 210, 254, 0.15);
    position: relative;
  }
  .liquid-glass::before {
    content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1.4px;
    background: linear-gradient(180deg, rgba(224,231,255,0.5) 0%, rgba(199,210,254,0.2) 30%, rgba(199,210,254,0.14) 50%, rgba(199,210,254,0.18) 70%, rgba(224,231,255,0.32) 100%);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor; mask-composite: exclude; pointer-events: none;
  }

  /* NAV: the hero's glass pill, floating over every page */
  .site-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 16px 24px 0; pointer-events: none; }
  .site-nav-bar, .site-nav-mobile { pointer-events: auto; }
  .site-nav.is-scrolled .site-nav-bar { background: rgba(10, 10, 16, 0.84); box-shadow: inset 0 1px 1px rgba(199, 210, 254, 0.15), 0 18px 40px -18px rgba(0, 0, 0, 0.75); }
  /* The dropdown panels extend below the rounded glass bar. */
  .site-nav-bar { overflow: visible; max-width: 1024px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; border-radius: 999px; padding: 6px 6px 6px 22px; background: rgba(12, 12, 20, 0.45); transition: background 0.3s, box-shadow 0.3s; }
  .site-nav-left { display: flex; align-items: center; gap: 32px; }
  .site-nav-logo { display: flex; align-items: center; gap: 8px; color: #fff; font-size: 17px; font-weight: 600; text-decoration: none; }
  .site-nav-links { display: flex; align-items: center; gap: 28px; }
  .site-nav-links a, .site-nav-courses > button { font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.75); text-decoration: none; background: none; border: 0; cursor: pointer; display: flex; align-items: center; gap: 4px; font-family: inherit; transition: color 0.15s; }
  .site-nav-links a:hover, .site-nav-links a.is-active, .site-nav-courses > button[aria-expanded="true"] { color: #fff; }
  .site-nav-courses { position: relative; }
  .site-nav-courses svg { transition: transform 0.2s; }
  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    .site-nav-courses > button[aria-expanded="true"] svg { transform: rotate(180deg); }
  }
  .site-nav-menu { position: absolute; left: 50%; top: 100%; transform: translateX(-50%); padding-top: 14px; opacity: 0; visibility: hidden; transition: opacity 0.15s; }
  .site-nav-courses > button[aria-expanded="true"] + .site-nav-menu { opacity: 1; visibility: visible; }
  .site-nav-menu ul { list-style: none; min-width: 190px; padding: 8px; border-radius: 18px; background: #0C0C12; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 24px 48px -16px rgba(0,0,0,0.8); }
  .site-nav-menu a { display: block; padding: 8px 12px; border-radius: 12px; font-size: 14px; color: rgba(255,255,255,0.8); text-decoration: none; }
  .site-nav-menu a:hover { background: rgba(255,255,255,0.08); color: #fff; }
  .site-nav-right { display: flex; align-items: center; gap: 12px; }
  .site-nav-cta { display: inline-flex; align-items: center; height: 40px; border-radius: 999px; padding: 0 20px; font-size: 14px; font-weight: 500; color: #fff; text-decoration: none; transition: background 0.2s; }
  .site-nav-cta:hover { background: rgba(129, 140, 248, 0.16); }
  .site-nav-burger { display: none; width: 40px; height: 40px; align-items: center; justify-content: center; border-radius: 999px; background: none; border: 0; color: #fff; cursor: pointer; }
  .site-nav-mobile { max-height: calc(100dvh - 100px); overflow-y: auto; max-width: 1024px; margin: 12px auto 0; padding: 16px; border-radius: 24px; background: rgba(8, 8, 12, 0.92); backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column; }
  .site-nav-mobile a { padding: 12px; border-radius: 12px; color: rgba(255,255,255,0.9); text-decoration: none; font-size: 16px; }
  .site-nav-mobile-label { padding: 16px 12px 4px; font-size: 12px; color: rgba(255,255,255,0.45); }
  .site-nav-mobile .site-nav-mobile-cta { margin-top: 12px; text-align: center; background: var(--pp-accent); border-radius: 999px; font-weight: 500; }

  @media (max-width: 990px) {
    .site-nav { padding: 12px 12px 0; }
    .site-nav-links { display: none; }
    .site-nav-cta { display: none; }
    .site-nav-burger { display: inline-flex; }
  }
`;

export const SITE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@400;500;600;700&display=swap');

  /* ============================================================
     NIGHT / PAPER — the homepage system, shared by sub-pages.
     ============================================================ */
  :root {
    color-scheme: dark;
    --pp-ink-0: #07070B;
    --pp-ink-1: #0E0E15;
    --pp-ink-2: #15151F;
    --pp-line: rgba(199, 210, 254, 0.10);
    --pp-line-strong: rgba(199, 210, 254, 0.18);
    --pp-text: #F2F2F7;
    --pp-text-2: #B4B4C3;
    --pp-text-3: #8C8C9E;
    --pp-accent: #4F46E5;
    --pp-accent-hover: #5D55F0;
    --pp-accent-text: #A5B4FC;
    --pp-serif: 'Instrument Serif', Georgia, serif;
  }
  /* In the base layer so Tailwind utilities (used by the app screens) still win */
  @layer base { *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; } }
  html { scroll-behavior: smooth; }
  html:root { background: var(--pp-ink-0); scrollbar-color: #2A2A3B var(--pp-ink-0); }
  html body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    background: var(--pp-ink-0);
    color: var(--pp-text);
    font-size: 16px;
    line-height: 1.65;
    -webkit-font-smoothing: antialiased;
  }
  ::selection { background: rgba(99, 102, 241, 0.45); color: #fff; }
  :focus-visible { outline: 2px solid #818CF8; outline-offset: 3px; border-radius: 8px; }

  ${NAV_CSS}

  /* TYPE */
  .page-hero-title, .section-headline, .dive-title, .feat-card-title, .faq-headline,
  .cta-band-title, .about-belief-q, .about-value-title, .stat-num, .pricing-price, .feat-grid-headline {
    font-family: var(--pp-serif); font-weight: 400; letter-spacing: -0.01em; text-wrap: balance;
  }
  .section-headline, .feat-grid-headline, .faq-headline { font-size: clamp(36px, 4.2vw, 56px); line-height: 1.04; color: var(--pp-text); margin-bottom: 24px; }

  /* BUTTONS — the hero's two shapes */
  .btn-primary, .btn-white, .btn-dark {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    background: var(--pp-accent); color: #fff; font-size: 15px; font-weight: 500;
    padding: 14px 30px; border-radius: 999px; text-decoration: none;
    box-shadow: 0 12px 32px -12px rgba(79, 70, 229, 0.8);
    transition: background 0.2s, box-shadow 0.2s;
  }
  .btn-dark { display: flex; width: 100%; }
  .btn-primary:hover, .btn-white:hover, .btn-dark:hover { background: var(--pp-accent-hover); }
  .btn-outline {
    display: flex; width: 100%; align-items: center; justify-content: center;
    background: rgba(129, 140, 248, 0.06); color: var(--pp-text); font-size: 15px; font-weight: 500;
    padding: 14px 30px; border-radius: 999px; border: 1px solid var(--pp-line-strong); text-decoration: none;
    transition: background 0.2s, border-color 0.2s;
  }
  .btn-outline:hover { background: rgba(129, 140, 248, 0.12); }
  .btn-link { font-size: 15px; color: var(--pp-text-2); text-decoration: none; }
  .btn-link:hover { color: var(--pp-text); }

  /* SUB-PAGE HERO — night, lit from above like the homepage */
  .page-hero { padding: 176px 40px 96px; position: relative; overflow: hidden; }
  .page-hero-inner { max-width: 900px; margin: 0 auto; text-align: center; position: relative; z-index: 1; }
  .page-hero-title { font-size: clamp(44px, 6vw, 80px); line-height: 1.0; color: #fff; margin-bottom: 28px; }
  .page-hero-sub { font-size: 18px; color: var(--pp-text-2); line-height: 1.7; max-width: 620px; margin: 0 auto 40px; }
  .page-hero-glow { position: absolute; top: -260px; left: 50%; transform: translateX(-50%); width: 1100px; height: 700px; background: radial-gradient(ellipse at center, rgba(79, 70, 229, 0.32) 0%, rgba(79, 70, 229, 0.08) 45%, transparent 70%); pointer-events: none; z-index: 0; }
  .hero-badge { display: inline-block; font-size: 13px; font-weight: 500; color: var(--pp-accent-text); padding: 7px 18px; border-radius: 999px; margin-bottom: 28px; }

  /* SECTIONS */
  .section { padding: 140px 40px; position: relative; }
  .section-inner { max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }
  .section-dark { overflow: hidden; }
  .section-dark::before { content: ''; position: absolute; top: -200px; left: 50%; transform: translateX(-50%); width: 1000px; height: 600px; background: radial-gradient(ellipse at center, rgba(79, 70, 229, 0.2) 0%, transparent 65%); pointer-events: none; }

  /* PAPER SHEET */
  .paper-sheet {
    --pp-paper: #F3F0E8; --pp-paper-2: #FBF9F4; --pp-ink: #0B0B12; --pp-ink-2: #3E3E4C; --pp-ink-3: #66667A;
    --pp-rule: rgba(11, 11, 18, 0.10); --pp-rule-strong: rgba(11, 11, 18, 0.16);
    position: relative; z-index: 2; background: var(--pp-paper); color: var(--pp-ink);
    border-radius: 48px; overflow: hidden; transform-origin: 50% 0%;
    box-shadow: 0 -40px 120px -40px rgba(79, 70, 229, 0.35);
  }
  .paper-sheet::before {
    content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      repeating-linear-gradient(180deg, transparent 0, transparent 39px, rgba(67, 56, 202, 0.045) 39px, rgba(67, 56, 202, 0.045) 40px),
      url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
  }
  .paper-sheet > * { position: relative; z-index: 1; }
  .paper-sheet > section + section { border-top: 1px solid var(--pp-rule); }
  .paper-sheet ::selection { background: rgba(79, 70, 229, 0.22); color: var(--pp-ink); }
  .paper-sheet .section-headline, .paper-sheet .feat-grid-headline, .paper-sheet .faq-headline,
  .paper-sheet .dive-title, .paper-sheet .feat-card-title, .paper-sheet .about-value-title { color: var(--pp-ink); }
  .paper-sheet .btn-outline { background: transparent; color: var(--pp-ink); border-color: var(--pp-ink); }
  .paper-sheet .btn-outline:hover { background: var(--pp-ink); color: #fff; }
  .night { position: relative; z-index: 1; }
  .night + .paper-sheet, .paper-sheet + .night { margin-top: -48px; }
  .paper-sheet + .night > section:first-child { padding-top: 188px; }
  .night + .paper-sheet > section:first-child, .night + .paper-sheet > div:first-child { padding-top: 140px; }

  /* FEATURE GRID — a ruled list on paper, not a wall of boxes */
  .feat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 56px 40px; }
  .feat-card { border-top: 1px solid var(--pp-ink, var(--pp-line-strong)); padding-top: 28px; }
  .feat-card-icon { width: 28px; height: 28px; margin-bottom: 22px; color: #4338CA; }
  .feat-card-icon svg { width: 28px; height: 28px; }
  .feat-card-title { font-size: 26px; line-height: 1.1; margin-bottom: 12px; color: var(--pp-text); }
  .feat-card-body { font-size: 15px; line-height: 1.7; color: var(--pp-ink-2, var(--pp-text-2)); }
  .feat-grid-headline { text-align: center; margin: 0 auto 72px; max-width: 16ch; }

  /* DEEP DIVES / two-column blocks */
  .dive-block { display: grid; grid-template-columns: 1fr 1fr; gap: 88px; align-items: center; max-width: 1200px; margin: 0 auto; }
  .dive-title { font-size: clamp(30px, 3vw, 44px); line-height: 1.06; margin-bottom: 20px; color: var(--pp-text); }
  .dive-body { font-size: 16px; color: var(--pp-text-2); line-height: 1.8; max-width: 60ch; }

  /* STAT BAND */
  .stat-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; border-top: 1px solid var(--pp-line-strong); }
  .stat-row > div { padding-top: 32px; text-align: left; }
  .stat-num { font-size: clamp(48px, 5vw, 72px); line-height: 1; color: #fff; margin-bottom: 12px; font-variant-numeric: lining-nums; }
  .stat-num span { color: var(--pp-accent-text); }
  .stat-label { font-size: 14px; color: var(--pp-text-2); line-height: 1.5; max-width: 22ch; }

  /* CTA BAND */
  .cta-band { padding: 160px 40px; text-align: center; position: relative; overflow: hidden; }
  .cta-band::before { content: ''; position: absolute; bottom: -300px; left: 50%; transform: translateX(-50%); width: 1000px; height: 700px; background: radial-gradient(ellipse at center, rgba(79, 70, 229, 0.25) 0%, transparent 65%); pointer-events: none; }
  .cta-band-inner { max-width: 720px; margin: 0 auto; position: relative; z-index: 1; }
  .cta-band-title { font-size: clamp(40px, 5vw, 68px); line-height: 1.02; color: #fff; margin-bottom: 24px; }
  .cta-band-sub { font-size: 18px; color: var(--pp-text-2); line-height: 1.7; margin: 0 auto 40px; max-width: 52ch; }
  .cta-band-micro { font-size: 13px; color: var(--pp-text-3); margin-top: 16px; }

  /* PRICING — paper cards, Smart is a piece of the night */
  .pricing-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; text-align: left; }
  .pricing-card { background: var(--pp-paper-2, rgba(255,255,255,0.04)); border: 1px solid var(--pp-rule-strong, var(--pp-line)); border-radius: 24px; padding: 36px; display: flex; flex-direction: column; box-shadow: 0 24px 50px -36px rgba(11, 11, 18, 0.4); }
  .pricing-card > div:last-child { margin-top: auto; }
  .pricing-card.recommended { background: radial-gradient(120% 80% at 50% 0%, rgba(79, 70, 229, 0.45) 0%, rgba(79, 70, 229, 0) 60%), #0B0B14; border-color: rgba(129, 140, 248, 0.45); box-shadow: 0 50px 90px -40px rgba(49, 46, 129, 0.75); color: #F2F2F7; }
  .pricing-recommended-badge { align-self: flex-start; font-size: 11px; font-weight: 600; background: rgba(129, 140, 248, 0.16); color: var(--pp-accent-text); border: 1px solid rgba(129, 140, 248, 0.35); padding: 4px 12px; border-radius: 999px; margin-bottom: 20px; }
  .pricing-plan-name { font-size: 15px; font-weight: 600; color: var(--pp-ink, var(--pp-text)); margin-bottom: 8px; }
  .pricing-price { font-size: 64px; line-height: 1; color: var(--pp-ink, var(--pp-text)); margin-bottom: 10px; }
  .pricing-price span { font-family: 'Inter', sans-serif; font-size: 15px; color: var(--pp-ink-3, var(--pp-text-3)); }
  .pricing-descriptor { font-size: 14px; color: var(--pp-ink-2, var(--pp-text-2)); margin-bottom: 28px; line-height: 1.5; }
  .pricing-divider { border: none; border-top: 1px solid var(--pp-rule, var(--pp-line)); margin-bottom: 24px; }
  .pricing-features { list-style: none; margin-bottom: 32px; }
  .pricing-features li { display: flex; align-items: flex-start; gap: 10px; font-size: 14px; color: var(--pp-ink-2, var(--pp-text-2)); margin-bottom: 12px; line-height: 1.5; }
  .pricing-features li svg { flex-shrink: 0; margin-top: 2px; color: #4338CA; }
  .pricing-card.recommended .pricing-plan-name, .pricing-card.recommended .pricing-price { color: #F2F2F7; }
  .pricing-card.recommended .pricing-descriptor, .pricing-card.recommended .pricing-features li { color: #C4C4D4; }
  .pricing-card.recommended .pricing-price span { color: #9A9AAE; }
  .pricing-card.recommended .pricing-divider { border-top-color: rgba(199, 210, 254, 0.14); }
  .pricing-card.recommended .pricing-features li svg { color: #A5B4FC; }

  /* FAQ (night) */
  .faq-section { padding: 140px 40px; }
  .faq-inner { max-width: 820px; margin: 0 auto; }
  .faq-headline { text-align: center; margin-bottom: 16px; }
  .faq-sub { font-size: 16px; color: var(--pp-text-2); text-align: center; margin-bottom: 56px; }
  .faq-list { display: flex; flex-direction: column; }
  .faq-item { border-top: 1px solid var(--pp-line); }
  .faq-item:last-child { border-bottom: 1px solid var(--pp-line); }
  .faq-q { width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 26px 8px; display: flex; align-items: center; justify-content: space-between; gap: 24px; font-size: 18px; font-weight: 500; color: var(--pp-text); font-family: inherit; line-height: 1.4; transition: color 0.15s; }
  .faq-q:hover { color: var(--pp-accent-text); }
  .faq-icon { flex-shrink: 0; width: 20px; height: 20px; color: var(--pp-text-3); transition: transform 0.25s ease; }
  .faq-item.open .faq-icon { transform: rotate(45deg); color: var(--pp-accent-text); }
  .faq-a { overflow: hidden; }
  .faq-a-inner { padding: 0 8px 28px; font-size: 16px; color: var(--pp-text-2); line-height: 1.75; max-width: 68ch; }

  /* ABOUT */
  .about-prose { max-width: 700px; margin: 0 auto; }
  .about-prose p { font-size: 19px; line-height: 1.8; color: var(--pp-ink-2); margin-bottom: 26px; }
  .about-prose p:last-child { margin-bottom: 0; }
  .about-prose strong { color: var(--pp-ink); font-weight: 600; }
  .about-prose .about-lead { font-family: var(--pp-serif); font-size: clamp(28px, 3vw, 38px); line-height: 1.25; color: var(--pp-ink); margin-bottom: 40px; }
  .about-belief { max-width: 980px; margin: 0 auto; text-align: center; position: relative; z-index: 1; }
  .about-belief-q { font-size: clamp(36px, 4.6vw, 64px); line-height: 1.12; color: #fff; }
  .about-belief-q em { color: var(--pp-accent-text); }
  .about-values { display: grid; grid-template-columns: repeat(3, 1fr); gap: 48px; max-width: 1080px; margin: 0 auto; }
  .about-value-card { border-top: 1px solid var(--pp-ink); padding-top: 28px; }
  .about-value-icon { color: #4338CA; margin-bottom: 22px; }
  .about-value-title { font-size: 30px; line-height: 1.1; margin-bottom: 12px; }
  .about-value-body { font-size: 15px; color: var(--pp-ink-2); line-height: 1.7; }

  /* BROWSER FRAME (kept for older pages) */
  .screenshot-wrap { position: relative; }
  .screenshot-placeholder { background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015)); border: 1px solid var(--pp-line); border-radius: 20px; overflow: hidden; }
  .screenshot-inner-chrome { padding: 12px 16px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid var(--pp-line); }
  .browser-dots { display: flex; gap: 6px; flex-shrink: 0; }
  .browser-dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.14); }
  .browser-url { background: rgba(255,255,255,0.04); border-radius: 999px; padding: 5px 12px; font-size: 11px; color: var(--pp-text-3); flex: 1; border: 1px solid var(--pp-line); }
  .screenshot-body-content { padding: 36px 32px; min-height: 360px; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; }
  .glow-blob { position: absolute; border-radius: 50%; filter: blur(36px); z-index: 0; pointer-events: none; }

  /* FOOTER */
  .footer { background: var(--pp-ink-0); border-top: 1px solid var(--pp-line); padding: 48px 40px; }
  .footer-inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; }
  .footer-logo { font-size: 15px; font-weight: 600; color: var(--pp-text); text-decoration: none; letter-spacing: -0.02em; }
  .footer-links { display: flex; gap: 28px; list-style: none; flex-wrap: wrap; }
  .footer-links a { font-size: 13px; color: var(--pp-text-3); text-decoration: none; transition: color 0.15s; }
  .footer-links a:hover { color: var(--pp-text); }
  .footer-copy { font-size: 12px; color: var(--pp-text-3); }
  .footer-end { display: flex; align-items: center; gap: 12px; }
  .footer-social { display: inline-flex; width: 34px; height: 34px; align-items: center; justify-content: center; border-radius: 999px; border: 1px solid var(--pp-line); color: var(--pp-text-3); transition: color 0.15s, border-color 0.15s; }
  .footer-social:hover { color: #fff; border-color: var(--pp-line-strong); }

  @media (max-width: 1023px) {
    .feat-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 900px) {
    .page-hero { padding: 128px 20px 64px; }
    .section, .faq-section { padding: 96px 20px; }
    .cta-band { padding: 112px 20px; }
    .paper-sheet { border-radius: 28px; }
    .night + .paper-sheet, .paper-sheet + .night { margin-top: -28px; }
    .paper-sheet + .night > section:first-child { padding-top: 124px; }
    .night + .paper-sheet > section:first-child, .night + .paper-sheet > div:first-child { padding-top: 96px; }
    .feat-grid { grid-template-columns: 1fr; gap: 40px; }
    .dive-block { grid-template-columns: 1fr; gap: 40px; }
    .stat-row { grid-template-columns: 1fr 1fr; gap: 32px 20px; }
    .pricing-cards { grid-template-columns: 1fr; }
    .pricing-card { padding: 28px; }
    .about-values { grid-template-columns: 1fr; gap: 40px; }
    .about-prose p { font-size: 17px; }
    .btn-white { width: 100%; }
    .faq-q { font-size: 16px; padding: 22px 4px; }
    .footer { padding: 32px 20px; }
    .footer-inner { flex-direction: column; align-items: flex-start; gap: 16px; }
    .footer-links { gap: 16px; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; }
  }
`;
