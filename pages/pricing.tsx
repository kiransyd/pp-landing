"use client";

import React, { useState } from 'react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { motion, AnimatePresence } from 'motion/react';
import { SiteNav, SiteFooter, Seo, SITE_CSS, SITE_URL, breadcrumbLd, PaperSheet } from '@/components/site-chrome';
import { SignupLink } from '@/components/signup-link';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7.5" stroke="currentColor" strokeWidth="1" />
    <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PRICING_FAQ = [
  {
    q: 'Is it really free right now?',
    a: 'Yes. During early access, every feature is free with no credit card required. Premium plans are coming in early 2027.',
  },
  {
    q: 'What will Premium include, and what will it cost?',
    a: "We're shaping Premium with feedback from early access students. We'll share what it includes and what it costs before early access ends, and nothing changes for you without notice.",
  },
  {
    q: 'Do early access students get a discount when Premium launches?',
    a: 'Yes. Students who join during early access lock in founding-member pricing and will never pay full price.',
  },
  {
    q: 'Can I cancel any time?',
    a: 'There is nothing to cancel during free early access. Once paid plans launch, you can cancel any time from your account settings.',
  },
];

const EARLY_ACCESS_FEATURES = [
  'Advanced, Extension 1 and Extension 2 papers',
  'Step-by-step worked solutions',
  'Timed mock exams and printable worksheets',
  'Weak areas and syllabus progress',
  'Isaac hints and follow-up explanations',
];

const PAGE_CSS = `
  .night + .paper-sheet > .plans:first-child { padding-block: clamp(56px, 6vw, 96px); }
  .pricing-page-wrap { max-width: 1040px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 8vw; }
  .pricing-page-wrap p { color: var(--pp-ink-2); margin-bottom: 18px; }
  .pricing-features { list-style: none; margin: 0 0 28px; }
  .pricing-features li { display: flex; align-items: baseline; gap: 12px; margin-bottom: 12px; }
  .pricing-features svg { color: #086747; flex-shrink: 0; align-self: center; }
  .pricing-faq-wrap { max-width: 760px; }
  .pricing-faq-wrap .faq-headline { margin-bottom: 42px; }
  @media(max-width: 800px) {
    .pricing-page-wrap { grid-template-columns: 1fr; gap: 56px; max-width: 540px; }
  }
`;

function PricingFaq() {
  const reduce = useReducedMotion();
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
            <AnimatePresence key={reduce ? "static" : "motion"} initial={false}>
              {isOpen && (
                <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduce ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}>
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
    offers: {
      '@type': 'Offer',
      name: 'Early access',
      description: 'Free during early access. No credit card required.',
      price: '0',
      priceCurrency: 'AUD',
      url: `${SITE_URL}/pricing/`,
      availability: 'https://schema.org/InStock',
    },
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRICING_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <Seo
        title="Pricing | PracticePapers.io: Free During Early Access"
        description="PracticePapers.io is free during early access, with no credit card required. Premium plans are coming in early 2027."
        path="/pricing"
        keywords="HSC maths subscription, HSC maths practice price, NSW maths tutor cost, practice papers pricing"
        jsonLd={[productLd, faqLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }])]}
        css={SITE_CSS + PAGE_CSS}
      />

      <SiteNav />
      <div className="night">
        {/* HERO */}
        <header className="page-hero">
          <motion.div className="page-hero-inner" initial={false} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <h1 className="page-hero-title">How much will this cost?</h1>
            <p className="page-hero-sub">It’s free during early access. You don’t need a credit card.</p>
          </motion.div>
        </header>
      </div>

      <PaperSheet>
        <section className="section plans">
          <div className="pricing-page-wrap">
            <div>
              <h2 className="section-headline">What’s included?</h2>
              <ul className="pricing-features">
                {EARLY_ACCESS_FEATURES.map((f) => (
                  <li key={f}><CheckIcon />{f}</li>
                ))}
              </ul>
              <SignupLink location="pricing_card" plan="early_access" className="btn-dark">Start practising free</SignupLink>
            </div>
            <div>
              <h2 className="section-headline">What happens in 2027?</h2>
              <p>We plan to introduce Premium in early 2027. We’ll let you know what’s included and how much it costs before early access ends.</p>
              <p>Sign up during early access and you’ll qualify for founding-member pricing.</p>
            </div>
          </div>
        </section>
      </PaperSheet>

      <div className="night">
        {/* PRICING FAQ */}
        <section className="faq-section">
          <div className="faq-inner pricing-faq-wrap">
            <h2 className="faq-headline">Pricing questions</h2>
            <PricingFaq />
          </div>
        </section>

        {/* CTA */}
        <section className="cta-band">
          <div className="cta-band-inner">
            <h2 className="cta-band-title">Ready to try a paper?</h2>
            <p className="cta-band-sub">Join during early access to lock in founding-member pricing when Premium launches.</p>
            <SignupLink location="pricing_cta" className="btn-white">Start practising free</SignupLink>
            <p className="cta-band-micro">Free during early access. No credit card required.</p>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
