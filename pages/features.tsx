"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  SiteNav, SiteFooter, Seo, SITE_CSS, SITE_URL, breadcrumbLd,
  containerVariant, itemVariant, CountUp, BrowserFrame,
} from '@/components/site-chrome';

const Icon = {
  paper: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="18" rx="2" /><line x1="8" y1="8" x2="16" y2="8" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="8" y1="16" x2="13" y2="16" /></svg>
  ),
  solution: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="6" r="2.5" /><circle cx="17" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M7 8.5v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3" /><path d="M12 13.5v2" /></svg>
  ),
  target: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" /></svg>
  ),
  build: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16" /><path d="M4 12h10" /><path d="M4 17h7" /><path d="M17 14v6" /><path d="M14 17h6" /></svg>
  ),
  chart: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="20" x2="6" y2="13" /><line x1="12" y1="20" x2="12" y2="5" /><line x1="18" y1="20" x2="18" y2="10" /></svg>
  ),
  isaac: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M9 10h.01" /><path d="M15 10h.01" /></svg>
  ),
  dashboard: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></svg>
  ),
  globe: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" /></svg>
  ),
};

const FEATURES = [
  { icon: Icon.paper, tile: 'tile-indigo', title: 'Real HSC-style papers', body: 'Past-paper-quality questions across Standard, Advanced, Extension 1, and Extension 2 — formatted exactly like the real exam, so practice feels like the real thing.' },
  { icon: Icon.solution, tile: 'tile-emerald', title: 'Worked solutions, step by step', body: 'Every question has a complete worked solution — the method, the reasoning, correct notation, and how to set out your working for full marks. Not just the final answer.' },
  { icon: Icon.target, tile: 'tile-sky', title: 'Practice by topic', body: 'Drill a single topic — Integration, Probability, Vectors, Proof by Induction — across every past paper at once. Focused repetition, not random noise.' },
  { icon: Icon.build, tile: 'tile-violet', title: 'Build your own paper', body: 'Tick the topics you want and generate a custom paper drawn from across every past paper. Sit one focused exam on exactly the areas costing you marks.' },
  { icon: Icon.chart, tile: 'tile-rose', title: 'Weak areas, tracked automatically', body: 'Mark your answers and PracticePapers learns your weakest topics, then surfaces them first. Your revision plan builds itself from real performance data.' },
  { icon: Icon.isaac, tile: 'tile-amber', title: 'Isaac, your AI maths tutor', body: 'Stuck on a step? Ask Isaac. He explains the reasoning, flags common HSC traps, and re-explains as many times as you need — without ever making you feel slow.' },
  { icon: Icon.dashboard, tile: 'tile-indigo', title: 'A personalised dashboard', body: 'Open the app and see exactly where you stand: your average score and trend, papers completed, and your weakest topic front and centre — so you always know what to do next.' },
  { icon: Icon.globe, tile: 'tile-sky', title: 'Explanations in your language', body: "If English isn't your first language, Isaac explains in yours — Arabic, Chinese, Hindi, Vietnamese and eight more — so the maths is never lost in translation." },
];

const PAGE_CSS = `
  .feat-grid-label { text-align: center; font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: #71717A; margin-bottom: 16px; }
  .feat-grid-headline { text-align: center; font-size: clamp(26px,3vw,40px); font-weight: 700; letter-spacing: -0.03em; color: #09090B; margin-bottom: 56px; }
  .feat-showcase { margin-top: 8px; }
`;

export default function FeaturesPage() {
  const courseLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'HSC Mathematics Practice — PracticePapers.io',
    description: 'Practice for NSW HSC Mathematics Standard, Advanced, Extension 1, and Extension 2 with real HSC-style questions, worked solutions, custom papers, weak-area tracking, and an AI maths tutor.',
    provider: { '@type': 'Organization', name: 'PracticePapers.io', sameAs: SITE_URL },
  };

  return (
    <>
      <Seo
        title="Features — PracticePapers.io | HSC Maths Practice, Solutions & AI Tutor"
        description="See everything inside PracticePapers.io: real HSC-style papers, step-by-step worked solutions, practice by topic, custom paper builder, automatic weak-area tracking, and Isaac the AI maths tutor."
        path="/features"
        keywords="HSC maths practice features, HSC worked solutions, practice by topic, custom HSC paper, weak area tracking, AI maths tutor"
        jsonLd={[courseLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Features', path: '/features' }])]}
        css={SITE_CSS + PAGE_CSS}
      />

      <SiteNav />

      {/* HERO */}
      <header className="page-hero">
        <div className="page-hero-glow" />
        <motion.div className="page-hero-inner" variants={containerVariant} initial="hidden" animate="visible">
          <motion.span variants={itemVariant} className="page-hero-eyebrow">Features</motion.span>
          <motion.h1 variants={itemVariant} className="page-hero-title">Everything you need to practise HSC Maths properly.</motion.h1>
          <motion.p variants={itemVariant} className="page-hero-sub">One platform that turns past-paper grind into a focused, measurable system — real questions, real solutions, and feedback that tells you exactly where to spend your time.</motion.p>
          <motion.div variants={itemVariant}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'inline-block' }}>
              <Link href="/beta" className="btn-primary">Start practising free</Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </header>

      {/* SHOWCASE — dashboard bento inside browser chrome */}
      <section className="section" style={{ paddingTop: 0 }}>
        <motion.div className="showcase feat-showcase" initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-80px' }} transition={{ type: 'spring', bounce: 0, duration: 1 }}>
          <div className="glow-blob" style={{ width: 520, height: 360, left: '50%', top: '-40px', transform: 'translateX(-50%)', background: 'radial-gradient(circle, rgba(79,70,229,0.16) 0%, transparent 70%)' }} />
          <BrowserFrame url="practicepapers.io/dashboard">
            <motion.div className="bento-grid" variants={containerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div variants={itemVariant} className="bento-card large">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div className="bento-title">Calculus Mastery</div>
                    <div className="bento-value"><CountUp to={84} suffix="%" /></div>
                    <div className="bento-sub">Top 10% of state</div>
                  </div>
                  <svg width="48" height="48" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.9155" fill="transparent" stroke="rgba(79,70,229,0.1)" strokeWidth="3" />
                    <motion.circle cx="18" cy="18" r="15.9155" fill="transparent" stroke="#4F46E5" strokeWidth="3" strokeDashoffset="25" strokeLinecap="round" initial={{ strokeDasharray: '0 100' }} whileInView={{ strokeDasharray: '84 16' }} transition={{ duration: 1.5, ease: 'easeOut', delay: 0.4 }} />
                  </svg>
                </div>
              </motion.div>
              <motion.div variants={itemVariant} className="bento-card">
                <div className="bento-title" style={{ color: '#0284C7' }}>Trigonometry</div>
                <div className="bento-value" style={{ fontSize: 18 }}><CountUp to={142} /> / 160</div>
                <div className="bento-sub">Questions completed</div>
                <div style={{ marginTop: 8, height: 3, background: 'rgba(2,132,199,0.1)', borderRadius: 2, overflow: 'hidden' }}>
                  <motion.div style={{ height: '100%', background: '#0284C7', borderRadius: 2 }} initial={{ width: '0%' }} whileInView={{ width: '88%' }} transition={{ duration: 1, delay: 0.5 }} />
                </div>
              </motion.div>
              <motion.div variants={itemVariant} className="bento-card">
                <div className="bento-title" style={{ color: '#D97706' }}>Probability</div>
                <div className="bento-value" style={{ fontSize: 18 }}><CountUp to={48} /> / 65</div>
                <div className="bento-sub">Questions completed</div>
                <div style={{ marginTop: 8, height: 3, background: 'rgba(217,119,6,0.1)', borderRadius: 2, overflow: 'hidden' }}>
                  <motion.div style={{ height: '100%', background: '#D97706', borderRadius: 2 }} initial={{ width: '0%' }} whileInView={{ width: '73%' }} transition={{ duration: 1, delay: 0.6 }} />
                </div>
              </motion.div>
            </motion.div>
          </BrowserFrame>
        </motion.div>
      </section>

      {/* FEATURE GRID */}
      <section className="section section-tinted">
        <div className="section-inner">
          <div className="feat-grid-label">The whole toolkit</div>
          <h2 className="feat-grid-headline">Built around one idea: deliberate practice.</h2>
          <motion.div className="feat-grid" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}>
            {FEATURES.map((f) => (
              <motion.div key={f.title} className="feat-card" variants={itemVariant} whileHover={{ y: -6 }}>
                <div className={`feat-card-icon ${f.tile}`}>{f.icon}</div>
                <div className="feat-card-title">{f.title}</div>
                <p className="feat-card-body">{f.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* DEEP DIVES */}
      <section className="section">
        <div className="section-inner">

          {/* Dive 1 — practice by topic */}
          <motion.div className="dive-block" variants={itemVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
            <BrowserFrame url="practicepapers.io/topics" glow="radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)">
              <div className="dive-mini">
                {[
                  { label: 'Integration', meta: '38 questions', color: '#4F46E5', w: '64%' },
                  { label: 'Trigonometry', meta: '41 questions', color: '#0284C7', w: '88%' },
                  { label: 'Probability', meta: '27 questions', color: '#D97706', w: '52%' },
                  { label: 'Vectors', meta: '22 questions', color: '#059669', w: '73%' },
                ].map((r) => (
                  <div className="dive-mini-row" key={r.label}>
                    <span className="dive-mini-dot" style={{ background: `${r.color}15` }}><i style={{ background: r.color }} /></span>
                    <div className="dive-mini-main">
                      <div className="dive-mini-top"><span className="dive-mini-label">{r.label}</span><span className="dive-mini-meta" style={{ color: '#A1A1AA' }}>{r.meta}</span></div>
                      <div className="dive-mini-bar"><motion.div className="dive-mini-fill" style={{ background: r.color }} initial={{ width: '0%' }} whileInView={{ width: r.w }} transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }} /></div>
                    </div>
                  </div>
                ))}
              </div>
            </BrowserFrame>
            <div>
              <span className="dive-eyebrow">Practice by topic</span>
              <h3 className="dive-title">Every topic. Every paper. One place.</h3>
              <p className="dive-body">Browse by course, then drill into any topic — from Differentiation to Binomial Probability. Each shows exactly how many questions are in the bank across all past papers, so you always know what&apos;s left to practise and which areas you&apos;ve actually covered.</p>
            </div>
          </motion.div>

          {/* Dive 2 — weak areas */}
          <motion.div className="dive-block reverse" variants={itemVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
            <BrowserFrame url="practicepapers.io/weak-areas" glow="radial-gradient(circle, rgba(239,68,68,0.12) 0%, transparent 70%)">
              <div className="dive-mini">
                {[
                  { label: 'Integration', meta: '42%', color: '#EF4444', w: '42%' },
                  { label: 'Complex Numbers', meta: '55%', color: '#F59E0B', w: '55%' },
                  { label: 'Probability', meta: '68%', color: '#3B82F6', w: '68%' },
                  { label: 'Trigonometry', meta: '84%', color: '#10B981', w: '84%' },
                ].map((r) => (
                  <div className="dive-mini-row" key={r.label}>
                    <span className="dive-mini-dot" style={{ background: `${r.color}15` }}><i style={{ background: r.color }} /></span>
                    <div className="dive-mini-main">
                      <div className="dive-mini-top"><span className="dive-mini-label">{r.label}</span><span className="dive-mini-meta" style={{ color: r.color }}>{r.meta}</span></div>
                      <div className="dive-mini-bar"><motion.div className="dive-mini-fill" style={{ background: r.color }} initial={{ width: '0%' }} whileInView={{ width: r.w }} transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }} /></div>
                    </div>
                  </div>
                ))}
              </div>
            </BrowserFrame>
            <div>
              <span className="dive-eyebrow">Weak areas tracking</span>
              <h3 className="dive-title">It knows where you keep going wrong.</h3>
              <p className="dive-body">After you mark your answers, PracticePapers tracks performance by topic across every course level. Consistently dropping marks on Extension 1 Trigonometric Equations? It rises to the top. Your next session targets exactly what&apos;s costing you marks — a revision plan that&apos;s yours, not generic.</p>
            </div>
          </motion.div>

          {/* Dive 3 — Isaac */}
          <motion.div className="dive-block" variants={itemVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}>
            <BrowserFrame url="practicepapers.io/practice" glow="radial-gradient(circle, rgba(255,180,100,0.18) 0%, transparent 70%)">
              <div className="dive-chat">
                <div className="dive-chat-user">Why do we set the two equations equal first?</div>
                <div className="dive-chat-bot"><strong>Great question.</strong> Setting the curves equal finds where they cross — those points are your integration bounds. You can&apos;t find the area between two curves until you know where they meet.</div>
                <div className="dive-chat-bot" style={{ color: '#D97706', fontWeight: 600, fontSize: 12 }}>Common HSC trap: students forget to check which curve is on top.</div>
              </div>
            </BrowserFrame>
            <div>
              <span className="dive-eyebrow">Meet Isaac</span>
              <h3 className="dive-title">A maths tutor who&apos;s awake at 11pm the night before your exam.</h3>
              <p className="dive-body">Tap &quot;Ask Isaac&quot; next to any solution step. He breaks down why the method works, what the marker looks for, and where students slip up — and he&apos;ll explain it a different way, and another, for as long as you need. Not a chatbot that hands you the answer; a patient tutor that makes it click.</p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* DARK STAT BAND */}
      <section className="section section-dark">
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <span className="page-hero-eyebrow" style={{ color: '#71717A' }}>The scope</span>
          <h2 className="section-headline" style={{ color: '#fff', maxWidth: 640, margin: '0 auto 56px' }}>Built for every HSC Maths student in NSW.</h2>
          <div className="stat-row">
            <div><div className="stat-num"><CountUp to={4} /></div><div className="stat-label">Course levels — Standard to Extension 2</div></div>
            <div><div className="stat-num"><CountUp to={50} suffix="+" /></div><div className="stat-label">Topics, organised to the NESA syllabus</div></div>
            <div><div className="stat-num"><CountUp to={12} suffix="+" /></div><div className="stat-label">Languages Isaac explains in</div></div>
            <div><div className="stat-num"><span>$0</span></div><div className="stat-label">To start — free during the beta</div></div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <h2 className="cta-band-title">See it for yourself.</h2>
          <p className="cta-band-sub">Every feature is free during the beta. No credit card, no trial clock — just start practising.</p>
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
