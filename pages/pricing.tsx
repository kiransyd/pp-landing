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
    a: 'There is nothing to cancel during free early access. Once paid plans launch, you can cancel any time from your account settings. No phone calls, no retention hoops.',
  },
];

const EARLY_ACCESS_FEATURES = [
  'Advanced, Extension 1 and Extension 2 papers',
  'Standard 2 topic practice (full papers coming soon)',
  'Step-by-step worked solutions',
  'Practice by topic and build your own paper',
  'Weak areas tracking',
  'Isaac, the AI maths tutor',
];

const PAGE_CSS = `
  .pricing-page-wrap { max-width: 920px; margin: 0 auto; }
  .pricing-fine-print { font-size: 13px; color: var(--pp-ink-3); max-width: 520px; margin: 32px auto 0; line-height: 1.6; text-align: center; }
  .pricing-faq-wrap { max-width: 760px; margin: 0 auto; }
  .pricing-price.pricing-price-soon { font-size: 40px; line-height: 1.05; }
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

      <div className="night">
        <SiteNav />

        {/* HERO */}
        <header className="page-hero">
          <div className="page-hero-glow" />
          <motion.div className="page-hero-inner" initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <span className="hero-badge liquid-glass">Free during early access</span>
            <h1 className="page-hero-title">Simple pricing. No surprises.</h1>
            <p className="page-hero-sub">PracticePapers is free while we&apos;re in early access. No per-paper fees, no upsells, no dark patterns. Premium plans arrive in early 2027, and you&apos;ll hear about them first.</p>
          </motion.div>
        </header>
      </div>

      {/* PLANS — on paper */}
      <PaperSheet>
        <section className="section">
          <div className="pricing-page-wrap">
            <div className="pricing-cards">
              {/* Early access: free now */}
              <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="pricing-card recommended">
                <div className="pricing-recommended-badge">Available now</div>
                <div className="pricing-plan-name">Early access</div>
                <div className="pricing-price">Free</div>
                <p className="pricing-descriptor">Everything that&apos;s available today, free while we&apos;re in early access.</p>
                <hr className="pricing-divider" />
                <ul className="pricing-features">
                  {EARLY_ACCESS_FEATURES.map((f) => (
                    <li key={f}><CheckIcon />{f}</li>
                  ))}
                </ul>
                <div><SignupLink location="pricing_card" plan="early_access" className="btn-dark">Start free</SignupLink></div>
              </motion.div>

              {/* Premium: later */}
              <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.08 }} className="pricing-card">
                <div className="pricing-plan-name">Premium</div>
                <div className="pricing-price pricing-price-soon">Coming early 2027</div>
                <p className="pricing-descriptor">Paid plans for after early access. We&apos;ll share what Premium includes and what it costs before anything changes.</p>
                <hr className="pricing-divider" />
                <p className="pricing-descriptor">Join during early access to lock in founding-member pricing. You&apos;ll always pay less than full price.</p>
              </motion.div>
            </div>
            <p className="pricing-fine-print">Free during early access. No credit card required.</p>
          </div>
        </section>
      </PaperSheet>

      <div className="night">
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
            <SignupLink location="pricing_cta" className="btn-white">Join the beta, it&apos;s free</SignupLink>
            <p className="cta-band-micro">No credit card. No catch.</p>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
