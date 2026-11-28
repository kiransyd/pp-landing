"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  SiteNav, SiteFooter, Seo, SITE_URL, SITE_CSS, breadcrumbLd,
  containerVariant, itemVariant, BrowserFrame,
} from '@/components/site-chrome';

const VALUES = [
  {
    num: '01',
    tile: 'tile-indigo',
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 5 2-7L2 9h7z" /></svg>),
    title: 'Honest, not hyped',
    body: 'No fake urgency, no inflated promises, no dark patterns. We tell students the truth about what works — even when it is simply "do more past papers".',
  },
  {
    num: '02',
    tile: 'tile-emerald',
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></svg>),
    title: 'Practice over passivity',
    body: 'Every feature exists to get students doing real questions and learning from real mistakes — not consuming more content that feels like progress but is not.',
  },
  {
    num: '03',
    tile: 'tile-amber',
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>),
    title: 'Built with students',
    body: 'We read every piece of beta feedback. The students using PracticePapers decide what we build next — topics, question formats, solution styles.',
  },
];

const PAGE_CSS = `
  .about-prose { max-width: 720px; margin: 0 auto; }
  .about-prose p { font-size: 18px; line-height: 1.8; color: #3F3F46; margin-bottom: 24px; }
  .about-prose p:last-child { margin-bottom: 0; }
  .about-prose strong { color: #09090B; font-weight: 600; }
  .about-lead { font-size: 22px !important; line-height: 1.6 !important; color: #18181B !important; font-weight: 500; }
  .about-belief { max-width: 820px; margin: 0 auto; text-align: center; }
  .about-belief-q { font-size: clamp(26px, 3.4vw, 42px); font-weight: 700; letter-spacing: -0.03em; line-height: 1.25; color: #fff; }
  .about-belief-q span { color: #A78BFA; }
  .about-values { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 1080px; margin: 0 auto; }
  .about-value-card { position: relative; background: #fff; border: 1px solid rgba(0,0,0,0.07); border-radius: 18px; padding: 32px; box-shadow: 0 1px 2px rgba(0,0,0,0.02); transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s; }
  .about-value-card:hover { transform: translateY(-6px); border-color: rgba(79,70,229,0.2); box-shadow: 0 20px 44px -18px rgba(79,70,229,0.18); }
  .about-value-num { position: absolute; top: 28px; right: 30px; font-size: 13px; font-weight: 700; color: #D4D4D8; letter-spacing: 0.04em; }
  .about-value-title { font-size: 19px; font-weight: 700; letter-spacing: -0.02em; color: #09090B; margin-bottom: 10px; }
  .about-value-body { font-size: 15px; color: #52525B; line-height: 1.65; }
  .about-build-check { width: 18px; height: 18px; border-radius: 5px; flex-shrink: 0; border: 1.5px solid #D4D4D8; display: flex; align-items: center; justify-content: center; color: #fff; }
  .about-build-row.on .about-build-check { background: #4F46E5; border-color: #4F46E5; }
  .about-build-row { display: flex; align-items: center; gap: 12px; padding: 11px 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.05); margin-bottom: 8px; background: rgba(255,255,255,0.9); width: 100%; max-width: 340px; }
  .about-build-row.on { border-color: rgba(79,70,229,0.35); background: linear-gradient(135deg, rgba(238,242,255,0.7), rgba(255,255,255,0.9)); }
  .about-build-label { flex: 1; font-size: 13px; font-weight: 600; color: #18181B; }
  .about-build-meta { font-size: 11px; color: #A1A1AA; font-weight: 500; }
  @media (max-width: 768px) {
    .about-values { grid-template-columns: 1fr; }
    .about-prose p { font-size: 17px; }
  }
`;

export default function AboutPage() {
  const aboutLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About PracticePapers.io',
    url: `${SITE_URL}/about`,
    description: 'Why we built PracticePapers.io — a focused HSC Mathematics practice platform for NSW students.',
  };

  return (
    <>
      <Seo
        title="About — PracticePapers.io | Why We Built It"
        description="The story behind PracticePapers.io — a focused HSC Mathematics practice platform built on one belief: students don't need more notes, they need more real practice with honest feedback."
        path="/about"
        keywords="about PracticePapers, HSC maths platform, why practice papers, NSW HSC maths"
        jsonLd={[aboutLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])]}
        css={SITE_CSS + PAGE_CSS}
      />

      <SiteNav />

      {/* HERO */}
      <header className="page-hero">
        <div className="page-hero-glow" />
        <motion.div className="page-hero-inner" variants={containerVariant} initial="hidden" animate="visible">
          <motion.span variants={itemVariant} className="page-hero-eyebrow">Our story</motion.span>
          <motion.h1 variants={itemVariant} className="page-hero-title">We built the tool we wish we&apos;d had.</motion.h1>
          <motion.p variants={itemVariant} className="page-hero-sub">PracticePapers.io started with a simple frustration: HSC students work incredibly hard, yet so much of that effort goes into studying that doesn&apos;t move the needle. We wanted to fix that.</motion.p>
        </motion.div>
      </header>

      {/* MISSION PROSE */}
      <section className="section" style={{ paddingTop: 0 }}>
        <motion.div className="about-prose" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
          <p className="about-lead">Every year, thousands of NSW students sit down to revise for HSC Maths and reach for the same things: re-reading notes, re-watching videos, colour-coding summaries. It feels productive. It mostly isn&apos;t.</p>
          <p>The students who actually perform aren&apos;t smarter or luckier. They&apos;ve just figured out something the rest learn too late — <strong>the only thing that builds exam skill in maths is doing real questions under real conditions, checking where your reasoning broke, and going again.</strong></p>
          <p>The problem is that doing it properly is a hassle. Past papers are scattered across PDFs. Worked solutions are inconsistent or missing. There&apos;s no easy way to drill one weak topic, no way to see which areas are actually costing you marks, and no patient tutor on hand at 11pm when a step won&apos;t click.</p>
          <p>So we built PracticePapers.io to remove every one of those obstacles — and leave only the part that works: <strong>deliberate, targeted practice with honest feedback.</strong></p>
        </motion.div>
      </section>

      {/* BELIEF (dark, textured) */}
      <section className="section section-dark">
        <motion.div className="about-belief" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }}>
          <span className="page-hero-eyebrow" style={{ color: '#71717A' }}>What we believe</span>
          <p className="about-belief-q">You don&apos;t need <span>more notes.</span> You need more real practice — and an honest mirror showing you exactly where you&apos;re going wrong.</p>
        </motion.div>
      </section>

      {/* WHAT WE'RE BUILDING — showcase */}
      <section className="section">
        <div className="dive-block">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
            <span className="dive-eyebrow">What we&apos;re building</span>
            <h2 className="dive-title">A practice system, not another content library.</h2>
            <p className="dive-body">PracticePapers isn&apos;t a pile of PDFs or a wall of videos. It&apos;s a loop: pick what to practise, attempt it cold, check against proper worked solutions, and let the app track where you keep slipping — so every session is pointed at the marks you&apos;re actually losing. That&apos;s the whole product, and we&apos;re obsessive about keeping it that focused.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
            <BrowserFrame url="practicepapers.io/build" glow="radial-gradient(circle, rgba(79,70,229,0.15) 0%, transparent 70%)">
              <div style={{ width: '100%', maxWidth: 340, zIndex: 2 }}>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#71717A', marginBottom: 14 }}>Build your paper · pick your topics</div>
                {[
                  { t: 'Integration', c: 38, on: true },
                  { t: 'Trigonometry', c: 41, on: true },
                  { t: 'Vectors', c: 22, on: true },
                  { t: 'Complex Numbers', c: 19, on: false },
                ].map((r) => (
                  <div key={r.t} className={`about-build-row${r.on ? ' on' : ''}`}>
                    <span className="about-build-check">{r.on && <svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
                    <span className="about-build-label">{r.t}</span>
                    <span className="about-build-meta">{r.c} questions</span>
                  </div>
                ))}
                <div style={{ marginTop: 14, background: '#18181B', color: '#fff', borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13, fontWeight: 600, maxWidth: 340 }}>
                  <span>Generate paper</span>
                  <span style={{ fontSize: 11, color: '#A1A1AA', fontWeight: 500 }}>3 topics · ~24 questions</span>
                </div>
              </div>
            </BrowserFrame>
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section section-tinted">
        <div className="section-inner">
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 56 }}>How we build</h2>
          <motion.div className="about-values" variants={containerVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
            {VALUES.map((v) => (
              <motion.div key={v.num} className="about-value-card" variants={itemVariant}>
                <div className="about-value-num">{v.num}</div>
                <div className={`icon-tile ${v.tile}`}>{v.icon}</div>
                <div className="about-value-title">{v.title}</div>
                <p className="about-value-body">{v.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <h2 className="cta-band-title">Be part of how it gets built.</h2>
          <p className="cta-band-sub">PracticePapers.io is in beta and free for HSC students right now. Join in, and your feedback shapes what we build next.</p>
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
