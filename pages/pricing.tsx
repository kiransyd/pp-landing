"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { SiteNav, SiteFooter, Seo, SITE_CSS, SITE_URL, breadcrumbLd } from '@/components/site-chrome';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7.5" stroke="#18181B" strokeWidth="1" />
    <path d="M5 8l2 2 4-4" stroke="#18181B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PRICING_FAQ = [
  {
    q: 'Is it really free right now?',
    a: 'Yes. During the beta, every feature is free with no credit card required. The prices below are what plans will cost after the beta period ends.',
  },
  {
    q: "What's the difference between Essential and Smart?",
    a: 'Essential gives you the full question bank, worked solutions, practice by topic, custom papers, and weak-area tracking. Smart adds Isaac — the AI maths tutor that explains any solution step-by-step, in plain language, in your language.',
  },
  {
    q: 'Do beta students get a discount when you launch?',
    a: 'Yes. Students who join during the beta lock in founding-member pricing and will never pay full price.',
  },
  {
    q: 'Can I cancel any time?',
    a: 'There is nothing to cancel during the free beta. Once paid plans launch, you can cancel any time from your account settings — no phone calls, no retention hoops.',
  },
];

const ESSENTIAL_FEATURES = [
  'Unlimited access to all practice papers',
  'Full worked solutions for every question',
  'Practice by topic — all subjects',
  'Build your own custom papers',
  'Weak areas tracking',
  'Self-marking tools',
];

const SMART_FEATURES = [
  'Everything in Essential',
  'Isaac — unlimited AI maths tutor',
  'Step-by-step explanations on any solution',
  'Explanations in 12+ languages',
];

const PAGE_CSS = `
  .pricing-page-wrap { max-width: 920px; margin: 0 auto; }
  .pricing-toggle-note { display: inline-block; font-size: 13px; font-weight: 500; color: #4F46E5; background: #EEF2FF; border: 1px solid rgba(79,70,229,0.2); padding: 6px 16px; border-radius: 20px; margin-bottom: 28px; }
  .pricing-fine-print { font-size: 13px; color: #A1A1AA; max-width: 520px; margin: 32px auto 0; line-height: 1.6; text-align: center; }
  .pricing-faq-wrap { max-width: 760px; margin: 0 auto; }
`;

function PricingFaq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq-list">
      {PRICING_FAQ.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`faq-item${isOpen ? ' open' : ''}`}>
            <h3 style={{ margin: 0 }}>
              <button className="faq-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                {item.q}
                <svg className="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
                  <div className="faq-a-inner">{item.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export default function PricingPage() {
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'PracticePapers.io',
    description: 'HSC Mathematics practice plans for NSW Year 11 and 12 students.',
    brand: { '@type': 'Brand', name: 'PracticePapers.io' },
    offers: [
      { '@type': 'Offer', name: 'Essential', price: '12.00', priceCurrency: 'AUD', url: `${SITE_URL}/pricing`, availability: 'https://schema.org/InStock' },
      { '@type': 'Offer', name: 'Smart', price: '22.00', priceCurrency: 'AUD', url: `${SITE_URL}/pricing`, availability: 'https://schema.org/InStock' },
    ],
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRICING_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <Seo
        title="Pricing — PracticePapers.io | HSC Maths Practice Plans"
        description="Simple, honest pricing for HSC Maths practice. Free during the beta. Essential from $12/month, Smart with the Isaac AI tutor from $22/month. No credit card to start."
        path="/pricing"
        keywords="HSC maths subscription, HSC maths practice price, NSW maths tutor cost, practice papers pricing"
        jsonLd={[productLd, faqLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])]}
        css={SITE_CSS + PAGE_CSS}
      />

      <SiteNav />

      {/* HERO */}
      <header className="page-hero">
        <div className="page-hero-glow" />
        <div className="page-hero-inner">
          <span className="pricing-toggle-note">Free for everyone during the beta</span>
          <h1 className="page-hero-title">Simple pricing. No surprises.</h1>
          <p className="page-hero-sub">One subscription, everything included. No per-paper fees, no upsells, no dark patterns. Start free during the beta — these are the plans for when we launch.</p>
        </div>
      </header>

      {/* PRICING CARDS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="pricing-page-wrap">
          <div className="pricing-cards">
            {/* Essential */}
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} whileHover={{ y: -8, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)' }} className="pricing-card">
              <div className="pricing-plan-name">Essential</div>
              <div className="pricing-price">$12 <span>/ month</span></div>
              <p className="pricing-descriptor">Everything you need to practise properly.</p>
              <hr className="pricing-divider" />
              <ul className="pricing-features">
                {ESSENTIAL_FEATURES.map((f) => (
                  <li key={f}><CheckIcon />{f}</li>
                ))}
              </ul>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link href="/beta" className="btn-outline">Join the beta</Link>
              </motion.div>
            </motion.div>

            {/* Smart */}
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.08 }} whileHover={{ y: -8, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)' }} className="pricing-card recommended">
              <div className="pricing-recommended-badge">Recommended</div>
              <div className="pricing-plan-name">Smart</div>
              <div className="pricing-price">$22 <span>/ month</span></div>
              <p className="pricing-descriptor">For students chasing Band 6 — and who mean it.</p>
              <hr className="pricing-divider" />
              <ul className="pricing-features">
                {SMART_FEATURES.map((f) => (
                  <li key={f}><CheckIcon />{f}</li>
                ))}
              </ul>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link href="/beta" className="btn-dark">Join the beta</Link>
              </motion.div>
            </motion.div>
          </div>
          <p className="pricing-fine-print">Pricing applies after the beta period. Beta access is free with no credit card required. Prices in AUD.</p>
        </div>
      </section>

      {/* PRICING FAQ */}
      <section className="faq-section">
        <div className="faq-inner pricing-faq-wrap">
          <h2 className="faq-headline">Pricing questions</h2>
          <p className="faq-sub">The honest answers, before you commit anything.</p>
          <PricingFaq />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <h2 className="cta-band-title">Try everything free while we&apos;re in beta.</h2>
          <p className="cta-band-sub">Full access to every feature, no credit card, founding-member pricing locked in for when we launch.</p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'inline-block' }}>
            <Link href="/beta" className="btn-white">Join the beta — it&apos;s free</Link>
          </motion.div>
          <p className="cta-band-micro">No credit card. No catch.</p>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
