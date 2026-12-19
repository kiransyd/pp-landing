"use client";

import React from 'react';
import { motion } from 'motion/react';
import {
  SiteNav, SiteFooter, Seo, SITE_CSS, SITE_URL, breadcrumbLd,
  containerVariant, itemVariant, CountUp, PaperSheet,
} from '@/components/site-chrome';
import PracticeDemo from '@/components/sample/PracticeDemo';
import { ProgressTour, TOUR_CSS } from '@/components/product-tour';
import { SignupLink } from '@/components/signup-link';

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
  { icon: Icon.paper, title: 'HSC-style practice papers', body: 'Choose Advanced, Extension 1 or Extension 2. Look for 2027 papers when preparing for the first HSC exams under the new syllabus.' },
  { icon: Icon.solution, title: 'Check your working', body: 'Follow each calculation, spot the step you missed and mark how you went.' },
  { icon: Icon.target, title: 'Progress by syllabus dot point', body: 'Your latest marks on distinct questions show which skills you’re practising, improving or mastering.' },
  { icon: Icon.build, title: 'Timed exams and worksheets', body: 'Choose topics for a timed mock exam or build a printable worksheet. Drag questions into order, remove one and undo if you change your mind.' },
  { icon: Icon.chart, title: 'Weak areas, tracked automatically', body: 'Mark your answers and PracticePapers learns your weakest topics, then surfaces them first. Your revision plan builds itself from real performance data.' },
  { icon: Icon.isaac, title: 'Ask Isaac', body: 'Start with a clue, then ask why a formula works or try a similar question. In timed exams, Isaac waits until you finish.' },
  { icon: Icon.dashboard, title: 'Your personal best', body: 'See your highest recorded score for a paper and build a streak by completing papers on consecutive days.' },
  { icon: Icon.globe, title: 'Explanations in your language', body: "If English isn't your first language, Isaac explains in yours (Arabic, Chinese, Hindi, Vietnamese and eight more), so the maths is never lost in translation." },
];

const PAGE_CSS = `

  .feat-stats-headline { max-width: 16ch; margin-bottom: 64px !important; color: #fff; }
`;

export default function FeaturesPage() {
  const courseLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'HSC Mathematics Practice | PracticePapers.io',
    description: 'Practice for NSW HSC Mathematics Advanced, Extension 1 and Extension 2 (Standard 2 coming soon) with real HSC-style questions, worked solutions, custom papers, weak-area tracking, and an AI maths tutor.',
    publisher: { '@type': 'Organization', name: 'PracticePapers.io', sameAs: SITE_URL },
  };

  return (
    <>
      <Seo
        title="Features | PracticePapers.io: HSC Maths Practice, Solutions & AI Tutor"
        description="See everything inside PracticePapers.io: real HSC-style papers, step-by-step worked solutions, practice by topic, custom paper builder, automatic weak-area tracking, and Isaac the AI maths tutor."
        path="/features"
        keywords="HSC maths practice features, HSC worked solutions, practice by topic, custom HSC paper, weak area tracking, AI maths tutor"
        jsonLd={[courseLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Features', path: '/features' }])]}
        css={SITE_CSS + TOUR_CSS + PAGE_CSS}
      />

      <div className="night">
        <SiteNav />

        {/* Try the product before creating an account. */}
        <header className="page-hero" style={{paddingBottom:0}}>
          <div className="page-hero-glow" />
          <motion.div className="page-hero-inner" variants={containerVariant} initial={false} animate="visible">
            <motion.h1 variants={itemVariant} className="page-hero-title">See how practice works.</motion.h1>
            <motion.p variants={itemVariant} className="page-hero-sub">Try a question with Isaac, race the clock or print a worksheet. Your sample session starts below.</motion.p>
            <motion.div variants={itemVariant}>
              <SignupLink location="features_hero" className="btn-primary">Start practising free</SignupLink>
              <a href="#features" style={{display:"block",marginTop:14,textDecoration:"underline"}}>Try a sample first</a>
            </motion.div>
          </motion.div>
        </header>
        <PracticeDemo />
      </div>

      {/* FEATURE GRID — on paper */}
      <PaperSheet>
        <section className="section">
          <div className="section-inner">
            <h2 className="feat-grid-headline">Built around one idea: deliberate practice.</h2>
            <motion.div className="feat-grid" initial={false} whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}>
              {FEATURES.map((f) => (
                <motion.div key={f.title} className="feat-card" variants={itemVariant}>
                  <div className="feat-card-icon">{f.icon}</div>
                  <div className="feat-card-title">{f.title}</div>
                  <p className="feat-card-body">{f.body}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </PaperSheet>

      <div className="night">
        {/* DEEP DIVES — pinned tour of the real screens */}
        <section className="section">
          <ProgressTour />
        </section>

        {/* SCOPE */}
        <section className="section section-dark">
          <div className="section-inner">
            <h2 className="section-headline feat-stats-headline">Built for every HSC Maths student in NSW.</h2>
            <div className="stat-row">
              <div><div className="stat-num"><CountUp to={4} /></div><div className="stat-label">Course levels, with Standard 2 coming soon</div></div>
              <div><div className="stat-num"><CountUp to={50} suffix="+" /></div><div className="stat-label">Topics, organised to the NESA syllabus</div></div>
              <div><div className="stat-num"><CountUp to={12} suffix="+" /></div><div className="stat-label">Languages Isaac explains in</div></div>
              <div><div className="stat-num"><span>$0</span></div><div className="stat-label">To start, free during the beta</div></div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-band">
          <div className="cta-band-inner">
            <h2 className="cta-band-title">See it for yourself.</h2>
            <p className="cta-band-sub">Every feature is free during the beta. No credit card, no trial clock. Just start practising.</p>
            <SignupLink location="features_cta" className="btn-white">Join the beta, it&apos;s free</SignupLink>
            <p className="cta-band-micro">No credit card. No catch.</p>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
