"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { SiteNav, SiteFooter, Seo, SITE_CSS, itemVariant } from '@/components/site-chrome';

const CheckIcon = ({ on = true }: { on?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7.5" stroke={on ? '#18181B' : '#D4D4D8'} strokeWidth="1" />
    <path d="M5 8l2 2 4-4" stroke={on ? '#18181B' : '#D4D4D8'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Plan = {
  name: string;
  monthly: number;
  annual: number;
  descriptor: string;
  recommended?: boolean;
  cta: string;
  ctaClass: string;
  features: string[];
};

const PLANS: Plan[] = [
  {
    name: 'Essential',
    monthly: 14.99,
    annual: 99,
    descriptor: 'Everything you need to practise properly.',
    cta: 'Join the beta',
    ctaClass: 'btn-outline',
    features: [
      'Unlimited access to all practice papers',
      'Full step-by-step worked solutions',
      'Practice by topic — every course',
      'Build your own custom papers',
      'Automatic weak-area tracking & self-marking',
      'Isaac AI tutor — 3 questions a day',
    ],
  },
  {
    name: 'Smart',
    monthly: 24.99,
    annual: 169,
    descriptor: 'For students chasing Band 6 — and who mean it.',
    recommended: true,
    cta: 'Join the beta',
    ctaClass: 'btn-dark',
    features: [
      'Everything in Essential',
      'Isaac AI tutor — unlimited',
      'Step-by-step explanations in 12+ languages',
      'Personalised dashboard — score trends & focus areas',
      'Smarter weak-area recommendations',
    ],
  },
  {
    name: 'Complete',
    monthly: 39.99,
    annual: 279,
    descriptor: 'Full visibility for families who want every advantage.',
    cta: 'Join the beta',
    ctaClass: 'btn-outline',
    features: [
      'Everything in Smart',
      'Weekly parent progress reports',
      'Exam-readiness report & predicted band',
      'Priority access to new papers & subjects',
      'Covers up to 2 students (siblings)',
    ],
  },
];

const PRICING_FAQ = [
  { q: 'Is it really free right now?', a: 'Yes. During the beta, every feature is free with no credit card required. The prices here are what plans will cost after the beta period ends — and beta students lock their price in for their whole HSC.' },
  { q: 'Why is there a "Full HSC year" option?', a: 'Because the HSC is a goal with a deadline, not a monthly subscription. The Full HSC plan covers you all the way to your exams for far less than month-by-month — most students and parents choose it for exactly that reason.' },
  { q: "What's the difference between the plans?", a: 'Essential gives you the full question bank, worked solutions, custom papers, and weak-area tracking, plus a taste of Isaac. Smart unlocks unlimited Isaac and your performance dashboard. Complete adds parent progress reports, an exam-readiness report, and covers two siblings.' },
  { q: 'How does this compare to a tutor?', a: 'A private HSC Maths tutor in Sydney runs $60–120 an hour — often $2,000–4,000 across a year. A Full HSC year on PracticePapers costs less than two hours with a tutor, and you can use it every single day.' },
  { q: 'Can I cancel any time?', a: 'There is nothing to cancel during the free beta. Once paid plans launch, monthly plans cancel any time from your account — no phone calls, no retention hoops. The Full HSC plan simply runs until your exams.' },
];

const PAGE_CSS = `
  .p2-hero-anchor { display:inline-flex; align-items:center; gap:8px; font-size:13px; font-weight:500; color:#4F46E5; background:#EEF2FF; border:1px solid rgba(79,70,229,0.2); padding:6px 16px; border-radius:20px; margin-bottom:28px; }
  .bill-toggle-wrap { display:flex; justify-content:center; margin-bottom:48px; }
  .bill-toggle { display:inline-flex; align-items:center; gap:4px; background:#fff; border:1px solid rgba(0,0,0,0.08); border-radius:999px; padding:4px; box-shadow:0 2px 10px rgba(0,0,0,0.04); }
  .bill-opt { border:none; background:none; font-family:inherit; cursor:pointer; font-size:14px; font-weight:600; color:#52525B; padding:9px 20px; border-radius:999px; transition:color .2s, background .2s, box-shadow .2s; display:flex; align-items:center; gap:8px; }
  .bill-opt.active { color:#fff; background:#18181B; box-shadow:0 4px 12px rgba(0,0,0,0.12); }
  .bill-save { font-size:11px; font-weight:700; color:#059669; background:#ECFDF5; padding:2px 8px; border-radius:999px; }
  .bill-opt.active .bill-save { background:rgba(255,255,255,0.18); color:#6EE7B7; }

  .pricing-cards-3 { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; text-align:left; align-items:stretch; max-width:1080px; margin:0 auto; }
  .pricing-card { display:flex; flex-direction:column; }
  .plan-head { min-height:54px; }
  .plan-price-row { display:flex; align-items:baseline; gap:6px; margin-bottom:4px; flex-wrap:wrap; }
  .plan-price { font-size:42px; font-weight:700; letter-spacing:-0.04em; color:#09090B; line-height:1; }
  .plan-per { font-size:15px; font-weight:400; color:#71717A; }
  .plan-save-pill { font-size:11px; font-weight:700; color:#059669; background:#ECFDF5; border:1px solid rgba(5,150,105,0.15); padding:2px 8px; border-radius:999px; }
  .plan-sub { font-size:12px; color:#A1A1AA; margin-bottom:6px; min-height:18px; }
  .plan-perday { font-size:12px; color:#4F46E5; font-weight:600; margin-bottom:20px; }
  .pricing-features { flex:1; }
  .pricing-features li.muted { color:#A1A1AA; }

  /* TUTORING ANCHOR */
  .anchor-grid { max-width:760px; margin:0 auto; display:flex; flex-direction:column; gap:18px; }
  .anchor-row { display:grid; grid-template-columns:200px 1fr auto; align-items:center; gap:18px; }
  .anchor-label { font-size:14px; font-weight:600; color:#E4E4E7; }
  .anchor-label span { display:block; font-size:12px; font-weight:400; color:#71717A; }
  .anchor-track { height:32px; border-radius:8px; background:rgba(255,255,255,0.06); overflow:hidden; }
  .anchor-fill { height:100%; border-radius:8px; }
  .anchor-amt { font-size:15px; font-weight:700; color:#fff; white-space:nowrap; }
  .anchor-amt.win { color:#6EE7B7; }

  @media (max-width:900px){ .pricing-cards-3 { grid-template-columns:1fr; max-width:440px; } }
  @media (max-width:768px){
    .anchor-row { grid-template-columns:1fr; gap:8px; }
    .anchor-track { height:24px; }
  }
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
                <svg className="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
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

export default function PricingTwoPage() {
  const [billing, setBilling] = useState<'annual' | 'monthly'>('annual');

  return (
    <>
      <Seo
        title="Pricing (v2 draft) — PracticePapers.io"
        description="Draft pricing page for evaluation."
        path="/pricing-2"
        noIndex
        css={SITE_CSS + PAGE_CSS}
      />

      <SiteNav />

      {/* HERO */}
      <header className="page-hero">
        <div className="page-hero-glow" />
        <div className="page-hero-inner">
          <span className="p2-hero-anchor">A private tutor costs $60–120/hour. This costs less per day than a bus fare.</span>
          <h1 className="page-hero-title">Pick your plan for the whole HSC.</h1>
          <p className="page-hero-sub">Free for everyone during the beta. When we launch, here&apos;s what it costs — and beta students lock their price in for their entire HSC.</p>
        </div>
      </header>

      {/* PLANS */}
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="bill-toggle-wrap">
          <div className="bill-toggle" role="tablist" aria-label="Billing period">
            <button className={`bill-opt${billing === 'annual' ? ' active' : ''}`} onClick={() => setBilling('annual')} role="tab" aria-selected={billing === 'annual'}>
              Full HSC year <span className="bill-save">Save up to 45%</span>
            </button>
            <button className={`bill-opt${billing === 'monthly' ? ' active' : ''}`} onClick={() => setBilling('monthly')} role="tab" aria-selected={billing === 'monthly'}>
              Monthly
            </button>
          </div>
        </div>

        <motion.div className="pricing-cards-3" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}>
          {PLANS.map((plan) => {
            const isAnnual = billing === 'annual';
            const eq = (plan.annual / 12).toFixed(2);
            const save = Math.round(plan.monthly * 12 - plan.annual);
            const perDay = isAnnual ? plan.annual / 365 : plan.monthly / 30;
            return (
              <motion.div
                key={plan.name}
                className={`pricing-card${plan.recommended ? ' recommended' : ''}`}
                variants={itemVariant}
                whileHover={{ y: -8, boxShadow: plan.recommended ? '0 25px 50px -12px rgba(0,0,0,0.15)' : '0 20px 40px -10px rgba(0,0,0,0.1)' }}
              >
                {plan.recommended && <div className="pricing-recommended-badge">Most popular</div>}
                <div className="plan-head">
                  <div className="pricing-plan-name">{plan.name}</div>
                  <p className="pricing-descriptor" style={{ marginBottom: 16 }}>{plan.descriptor}</p>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={billing} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                    <div className="plan-price-row">
                      <span className="plan-price">${isAnnual ? eq : plan.monthly.toFixed(2)}</span>
                      <span className="plan-per">/ month</span>
                      {isAnnual && <span className="plan-save-pill">Save ${save}</span>}
                    </div>
                    <div className="plan-sub">{isAnnual ? `Billed $${plan.annual} for the full HSC year` : 'Billed monthly · cancel any time'}</div>
                  </motion.div>
                </AnimatePresence>

                <div className="plan-perday">≈ ${perDay.toFixed(2)} a day</div>

                <hr className="pricing-divider" />
                <ul className="pricing-features">
                  {plan.features.map((f) => (
                    <li key={f}><CheckIcon />{f}</li>
                  ))}
                </ul>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/beta" className={plan.ctaClass}>{plan.cta}</Link>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
        <p className="pricing-fine-print" style={{ maxWidth: 560, margin: '32px auto 0', textAlign: 'center', fontSize: 13, color: '#A1A1AA', lineHeight: 1.6 }}>
          Prices in AUD and apply after the beta. Beta access is free with no credit card — and your price is locked in for your whole HSC.
        </p>
      </section>

      {/* TUTORING ANCHOR */}
      <section className="section section-dark">
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <span className="page-hero-eyebrow" style={{ color: '#71717A' }}>What HSC Maths help usually costs</span>
          <h2 className="section-headline" style={{ color: '#fff', maxWidth: 640, margin: '0 auto 48px' }}>The same year of help, for a fraction of the price.</h2>
          <div className="anchor-grid">
            {[
              { label: 'Private 1:1 tutor', sub: '≈ $80/hr, weekly for a year', amt: '$2,880', w: '100%', fill: 'linear-gradient(90deg,#52525B,#3F3F46)', win: false },
              { label: 'Tutoring college', sub: 'Group classes, one subject', amt: '$2,200', w: '76%', fill: 'linear-gradient(90deg,#52525B,#3F3F46)', win: false },
              { label: 'PracticePapers · Smart', sub: 'Full HSC year, used every day', amt: '$169', w: '6%', fill: 'linear-gradient(90deg,#6EE7B7,#10B981)', win: true },
            ].map((r) => (
              <div className="anchor-row" key={r.label}>
                <div className="anchor-label">{r.label}<span>{r.sub}</span></div>
                <div className="anchor-track"><motion.div className="anchor-fill" style={{ background: r.fill }} initial={{ width: '0%' }} whileInView={{ width: r.w }} viewport={{ once: true }} transition={{ duration: 1.2, ease: 'easeOut' }} /></div>
                <div className={`anchor-amt${r.win ? ' win' : ''}`}>{r.amt}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: '#71717A', marginTop: 32 }}>A Full HSC year costs less than two hours with a private tutor.</p>
        </div>
      </section>

      {/* PRICING FAQ */}
      <section className="faq-section">
        <div className="faq-inner" style={{ maxWidth: 760 }}>
          <h2 className="faq-headline">Pricing questions</h2>
          <p className="faq-sub">The honest answers, before you commit anything.</p>
          <PricingFaq />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <h2 className="cta-band-title">Lock in your price. Start free today.</h2>
          <p className="cta-band-sub">Full access to every feature during the beta — no credit card — and founding-member pricing locked in for your whole HSC.</p>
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
