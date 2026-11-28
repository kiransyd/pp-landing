"use client";

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'motion/react';
import { Seo, containerVariant, itemVariant, CountUp } from '@/components/site-chrome';
import { NotebookMockup, AnimatedSolutionDemo, IsaacAnimatedPanel, TopicBrowserDemo, WeakAreasDemo, BuildYourOwnPaperDemo, SIGNATURE_CSS } from '@/components/signature-demos';

const DEMO_CSS = `
  .m-demo-block { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; margin-bottom: 84px; }
  .m-demo-block:last-child { margin-bottom: 0; }
  .m-demo-block.reverse { direction: rtl; }
  .m-demo-block.reverse > * { direction: ltr; }
  .m-demo-title { font-size: clamp(24px, 3vw, 34px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.15; margin: 12px 0 14px; }
  .m-demo-visual { display: flex; justify-content: center; }
  .m-hero-stage { display: flex; justify-content: center; position: relative; }

  /* THE SHIFT — dark solution reveal */
  .m-shift { background: #171717; color: #fff; }
  .m-shift-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .m-shift-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 28px; }
  .m-shift-ico { width: 44px; height: 44px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 18px; background: rgba(255,255,255,0.06); }
  .m-shift-card h3 { font-size: 17px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 9px; color: #fff; }
  .m-shift-card p { font-size: 14px; line-height: 1.65; color: rgba(255,255,255,0.62); }

  @media (max-width: 768px) {
    .m-demo-block { grid-template-columns: 1fr; gap: 32px; margin-bottom: 56px; }
    .m-demo-block.reverse { direction: ltr; }
    .m-shift-grid { grid-template-columns: 1fr; }
  }
`;

// Scroll-reveal helpers (mirror the main homepage's motion language)
const revealContainer = { initial: 'hidden', whileInView: 'visible', viewport: { once: true, margin: '-80px' }, variants: containerVariant } as const;
const revealOnce = (y = 24) => ({ initial: { opacity: 0, y }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-100px' }, transition: { duration: 0.6 } } as const);

/* ------------------------------------------------------------------ *
 *  /home2 — PracticePapers homepage rebuilt on the "Monetize"
 *  course-landing template (floating pill nav, notification cards,
 *  pain/dream grids, carousels, pricing, marquee testimonials).
 *  Self-contained styling, adapted to PracticePapers copy.
 * ------------------------------------------------------------------ */

const Stars = ({ n = 5 }: { n?: number }) => (
  <div className="m-stars" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: n }).map((_, i) => (
      <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="#f97316"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
    ))}
  </div>
);

const AVATAR_COLORS = ['#f97316', '#3b82f6', '#8b5cf6', '#10b981'];
const Avatars = ({ n = 4 }: { n?: number }) => (
  <div className="m-avatars">
    {Array.from({ length: n }).map((_, i) => (
      <span key={i} className="m-avatar" style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }} />
    ))}
  </div>
);

const NOTIFS = [
  { c: '#8b5cf6', name: 'Integration', sub: 'Solved correctly', time: '2m ago', amt: '+1 mark' },
  { c: '#10b981', name: 'Trigonometry', sub: 'Weak area improved', time: '5m ago', amt: '+12%' },
  { c: '#3b82f6', name: '2023 Advanced', sub: 'Paper completed', time: '10m ago', amt: '78%' },
  { c: '#f97316', name: 'Isaac', sub: 'Explained related rates', time: '30m ago', amt: 'Clear now' },
];

const PAIN = [
  { title: 'Fake studying feels productive', body: 'Highlighting and re-reading create the illusion of learning — until the exam asks you to actually do something.' },
  { title: 'The pre-trial panic', body: 'Every assessment feels like a reset button: cramming the night before with no idea what to actually focus on.' },
  { title: 'Practising blind', body: 'You grind question after question with no idea which topics are quietly costing you the most marks.' },
];

const DREAM = [
  { title: 'Know exactly what to practise', body: 'Your weakest topics rise to the top automatically — so every session is pointed at the marks you keep losing.' },
  { title: 'Understand the method, not the answer', body: 'Complete worked solutions show the reasoning, notation, and how to set out your working for full marks.' },
  { title: 'Walk in calm and ready', body: 'Practise enough real questions under real conditions and exam day stops feeling like a gamble.' },
];

const TESTIMONIALS = [
  { name: 'Anika S.', quote: 'Genuinely the most useful thing I&apos;ve found for Ext 2. Doing questions by topic before trials changed everything.', tag: 'MATHEMATICS EXTENSION 2', c: '#8b5cf6' },
  { name: 'James T.', quote: 'I used to re-read my notes for hours and wonder why I kept making the same mistakes. The weak areas feature showed me exactly what I was doing.', tag: 'MATHEMATICS ADVANCED', c: '#3b82f6' },
  { name: 'Priya M.', quote: 'The solutions are actually good — proper worked solutions, not just &quot;x = 4&quot;. I finally understand why the method works.', tag: 'MATHEMATICS EXTENSION 1', c: '#f97316' },
  { name: 'Sarah L.', quote: 'I asked Isaac to explain integration by parts in Vietnamese for my mum so she&apos;d stop asking what I&apos;m studying. He actually did it. Properly.', tag: 'MATHEMATICS ADVANCED', c: '#10b981' },
];

const SPAM = [
  { t: 'how many past papers have you done??', rot: -4, top: '4%', left: '2%' },
  { t: 'the test was so easy lol did you even study', rot: 3, top: '0%', left: '58%' },
  { t: 'wait you haven&apos;t started yet?', rot: -2, top: '64%', left: '64%' },
];

const FREEDOM = [
  { kind: 'zz', title: 'Practice that tracks itself', body: 'Every question you attempt quietly updates your weak areas — no spreadsheets, no guesswork.' },
  { kind: 'money', title: 'A tutor on call at 11pm', body: 'Stuck on a step? Ask Isaac. He explains it your way, as many times as you need — in 12+ languages.' },
  { kind: 'where', title: 'Practise wherever, whenever', body: 'On the bus, between classes, after dinner — it runs in your browser on any device, nothing to install.' },
];

const sIcon = (paths: React.ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths}</svg>
);
const SHIFT_CARDS = [
  { color: '#a5b4fc', title: 'Real HSC-style papers', body: 'Past-paper-quality questions across all levels — Standard, Advanced, Extension 1, Extension 2. Formatted exactly like the real exam.', icon: sIcon(<><rect x="5" y="3" width="14" height="18" rx="2" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="9" y1="12" x2="15" y2="12" /><line x1="9" y1="16" x2="13" y2="16" /></>) },
  { color: '#6ee7b7', title: 'Worked solutions, step by step', body: 'Every question has a complete worked solution. Not just the answer — the method, the reasoning, and how to structure your response for full marks.', icon: sIcon(<><circle cx="7" cy="6" r="2.4" /><circle cx="17" cy="6" r="2.4" /><circle cx="12" cy="18" r="2.4" /><path d="M7 8.4v3a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3" /><path d="M12 13.4v2.2" /></>) },
  { color: '#7dd3fc', title: 'Practice by topic', body: 'Choose a topic — Integration, Probability, Vectors — and drill questions from across all papers. Focused practice, not random noise.', icon: sIcon(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.3" /></>) },
  { color: '#c4b5fd', title: 'Build your own paper', body: 'Tick the topics you want — say Calculus, Trigonometry and Vectors — and generate a custom paper drawn from across every past paper. Your weak spots, in one sitting.', icon: sIcon(<><path d="M4 7h16" /><path d="M4 12h10" /><path d="M4 17h7" /><path d="M17 14v6" /><path d="M14 17h6" /></>) },
  { color: '#fcd34d', title: 'Isaac, your AI maths tutor', body: 'Stuck on a step? Tap "Ask Isaac" next to any solution and get it explained your way — as many times as you need. A patient tutor that never makes you feel slow.', icon: sIcon(<><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M9 10h.01" /><path d="M15 10h.01" /></>) },
  { color: '#fca5a5', title: 'Weak areas, tracked automatically', body: 'Mark your answers as you go and PracticePapers learns your weakest topics, then puts them first. Your revision plan builds itself.', icon: sIcon(<><line x1="6" y1="20" x2="6" y2="13" /><line x1="12" y1="20" x2="12" y2="5" /><line x1="18" y1="20" x2="18" y2="10" /><polyline points="4 14 12 4 18 10 22 6" /></>) },
];

const PRICING = {
  essential: {
    name: 'ESSENTIAL', price: '$12', per: '/ month', desc: 'Everything you need to practise properly, at your own pace.',
    features: ['Unlimited access to all practice papers', 'Full worked solutions for every question', 'Practice by topic — every course', 'Build your own custom papers', 'Automatic weak-area tracking & self-marking'],
    cta: 'Join the beta →',
  },
  smart: {
    name: 'SMART', price: '$22', per: '/ month', desc: 'For students chasing Band 6 — with Isaac in their corner.',
    features: ['Everything in Essential, plus:', 'Isaac — unlimited AI maths tutor', 'Step-by-step explanations in 12+ languages', 'Personalised dashboard with score trends', 'Smarter weak-area recommendations'],
    cta: 'Join the beta →',
  },
};

const WINS = [
  {
    name: 'Anika', role: 'Mathematics Extension 2', side: 'right' as const, bg: 'linear-gradient(135deg, #c9a882, #d4b896)',
    quote: 'Before this I was doing random questions and hoping for the best. Practising by topic before trials changed everything — I could finally see what was actually costing me marks and fix it. For the first time I walked into a trial knowing I&apos;d done the work that mattered.',
    stats: [{ big: '40+', small: 'Papers practised before trials' }, { big: 'Ext 2', small: 'Hardest course, finally clicking' }],
  },
  {
    name: 'James', role: 'Mathematics Advanced', side: 'left' as const, bg: 'linear-gradient(135deg, #d0e8f0, #a8cfe0)',
    quote: 'I genuinely thought re-reading my notes was studying. The weak areas tracker was confronting — but it showed me the three topics I kept dropping marks on, and I drilled them until they were solid. Best decision I made all year.',
    stats: [{ big: '3', small: 'Weak topics turned into strengths' }, { big: 'Daily', small: 'Practice that finally stuck' }],
  },
];

const BLOG = [
  { tag: 'STUDY STRATEGY', title: 'Why past papers beat re-reading your notes', excerpt: 'The uncomfortable truth about why highlighting feels productive but doesn&apos;t build exam skill — and what to do instead.', bg: 'linear-gradient(135deg, #2a2a2a, #1a1a1a)', dark: true },
  { tag: 'EXAM PREP', title: 'How to find the topics costing you marks', excerpt: 'A simple way to stop studying blind and target the exact areas dragging your marks down before trials.', bg: 'linear-gradient(135deg, #e8e0d4, #d8cdbb)', dark: false },
];

const FAQS = [
  { q: 'Past papers are free on the NESA website — why pay for this?', a: 'Raw PDFs are free, but they leave you doing all the work: hunting for questions on a topic, finding reliable solutions, and tracking what you keep getting wrong. PracticePapers organises every question by topic and course level, gives you complete worked solutions, lets you build custom papers, and tracks your weak areas automatically.' },
  { q: 'Which courses and year levels does it cover?', a: 'All four NSW HSC Mathematics courses — Standard, Advanced, Extension 1 and Extension 2 — for both Year 11 and Year 12.' },
  { q: 'Is the content aligned to the NSW HSC syllabus?', a: 'Yes. Questions are organised around the current NESA Mathematics syllabus topics, so what you practise maps directly to what is examined.' },
  { q: 'Does Isaac, the AI tutor, just give my child the answers?', a: 'No. Isaac is built to explain, not hand over answers — why a method works, what the marker wants, and where students slip up. He re-explains as many times as needed.' },
  { q: 'Can I use it on my phone?', a: 'Yes. PracticePapers runs in your browser on any device with nothing to install. Most students practise on their phone and review on a bigger screen.' },
  { q: 'How much does it cost, and is there a free trial?', a: 'During the beta it is completely free with no credit card required. After launch, plans start at $12/month for Essential and $22/month for Smart. Beta students lock in founding-member pricing.' },
  { q: 'What if maths isn&apos;t my strongest subject?', a: 'That is exactly who it is built for. The weak-area tracker meets you where you are and Isaac explains things as many ways as it takes — without ever making you feel slow.' },
  { q: 'How do I cancel?', a: 'There is nothing to cancel during the free beta. Once paid plans launch you can cancel any time from your account — no phone calls, no retention hoops.' },
];

const MARQUEE_A = [
  { name: 'Emily', quote: 'Finally a way to practise that doesn&apos;t feel like a guess.', tag: 'ADVANCED', c: '#f97316' },
  { name: 'Georgia', quote: 'The worked solutions are worth it alone.', tag: 'EXTENSION 1', c: '#3b82f6' },
  { name: 'Jasmine', quote: 'My weak topics literally rose to the top. Confronting but useful.', tag: 'STANDARD', c: '#8b5cf6' },
  { name: 'Julie', quote: 'Isaac explained a proof four times and never got annoyed.', tag: 'EXTENSION 2', c: '#10b981' },
];
const MARQUEE_B = [
  { name: 'Eden', quote: 'I stopped re-reading notes and my marks actually moved.', tag: 'ADVANCED', c: '#3b82f6' },
  { name: 'Marcus', quote: 'Building a custom paper for my weak spots is a cheat code.', tag: 'EXTENSION 1', c: '#f97316' },
  { name: 'Hana', quote: 'Did a full topic before my trial and aced that section.', tag: 'STANDARD', c: '#10b981' },
  { name: 'Tom', quote: 'It just shows you what to do next. No overthinking.', tag: 'ADVANCED', c: '#8b5cf6' },
];

const MONETIZE_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  .m-root {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #f5f5f5; color: #171717; font-size: 16px; line-height: 1.6; -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }
  .m-root a { color: inherit; text-decoration: none; }
  .m-wrap { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
  .m-label { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; font-weight: 600; }
  .m-label.violet { color: #7c3aed; }
  .m-label.gray { color: #777; }
  .m-pill-badge { display: inline-flex; align-items: center; gap: 6px; background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 100px; padding: 7px 16px; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
  .m-pill-badge.violet { color: #7c3aed; }
  .m-pill-badge.amber { color: #b45309; background: #fef3c7; border-color: #fde68a; }
  .m-h1 { font-size: clamp(40px, 6vw, 62px); font-weight: 800; line-height: 1.02; letter-spacing: -0.03em; }
  .m-h2 { font-size: clamp(32px, 4.5vw, 54px); font-weight: 800; line-height: 1.05; letter-spacing: -0.03em; }
  .m-h3 { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
  .m-muted { color: #555; }
  .m-section { padding: 90px 0; }

  /* BUTTONS */
  .m-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border-radius: 12px; padding: 14px 24px; font-size: 15px; font-weight: 600; cursor: pointer; border: 1px solid transparent; transition: transform .15s, background .15s, opacity .15s; }
  .m-btn-dark { background: #171717; color: #fff; }
  .m-btn-dark:hover { transform: translateY(-2px); }
  .m-btn-light { background: #fff; color: #171717; border-color: rgba(0,0,0,0.12); }
  .m-btn-light:hover { transform: translateY(-2px); }
  .m-btn-full { width: 100%; }

  /* NAV */
  .m-nav { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 200; width: calc(100% - 32px); max-width: 900px; }
  .m-nav-inner { display: flex; align-items: center; justify-content: space-between; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 100px; padding: 10px 14px 10px 16px; box-shadow: 0 6px 24px rgba(0,0,0,0.06); transition: background .2s, backdrop-filter .2s; }
  .m-nav.scrolled .m-nav-inner { background: rgba(255,255,255,0.7); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
  .m-logo { width: 30px; height: 30px; border-radius: 8px; background: #171717; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .m-logo span { width: 12px; height: 12px; border-radius: 4px; background: #fff; }
  .m-nav-links { display: flex; gap: 26px; }
  .m-nav-links a { font-size: 14px; font-weight: 500; color: #444; transition: color .15s; }
  .m-nav-links a:hover { color: #111; }
  .m-nav-login { font-size: 14px; font-weight: 600; padding: 9px 18px; border: 1px solid rgba(0,0,0,0.14); border-radius: 100px; }
  .m-nav-burger { display: none; }

  /* HERO */
  .m-hero { padding: 150px 0 70px; position: relative; }
  .m-hero-grid { position: relative; }
  .m-hero-copy { max-width: 720px; margin: 0 auto; text-align: center; position: relative; z-index: 2; }
  .m-hero-sub { font-size: 18px; color: #555; max-width: 540px; margin: 22px auto 30px; }
  .m-hero-ctas { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
  .m-social { display: flex; align-items: center; justify-content: center; gap: 28px; margin-top: 34px; flex-wrap: wrap; }
  .m-social-item { display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 600; color: #444; }
  .m-stars { display: inline-flex; gap: 2px; }
  .m-avatars { display: inline-flex; }
  .m-avatar { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #f5f5f5; margin-left: -8px; }
  .m-avatar:first-child { margin-left: 0; }

  /* NOTIFICATIONS (hero side strip) */
  .m-notif-strip { position: absolute; top: 130px; right: max(24px, calc(50% - 590px)); width: 250px; height: 320px; overflow: hidden; z-index: 1; -webkit-mask-image: linear-gradient(180deg, transparent, #000 18%, #000 82%, transparent); mask-image: linear-gradient(180deg, transparent, #000 18%, #000 82%, transparent); }
  .m-notif-track { display: flex; flex-direction: column; gap: 12px; animation: m-scroll-up 14s linear infinite; }
  @keyframes m-scroll-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
  .m-notif { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid rgba(0,0,0,0.05); border-radius: 16px; padding: 14px; box-shadow: 0 8px 24px rgba(0,0,0,0.07); }
  .m-notif-ico { width: 38px; height: 38px; border-radius: 10px; flex-shrink: 0; }
  .m-notif-name { font-size: 13px; font-weight: 700; }
  .m-notif-sub { font-size: 11px; color: #888; }
  .m-notif-amt { margin-left: auto; font-size: 13px; font-weight: 700; color: #16a34a; white-space: nowrap; }
  .m-notif-time { font-size: 10px; color: #aaa; }

  /* VIDEO SHOWCASE */
  .m-video { position: relative; margin-top: 56px; border-radius: 24px; overflow: hidden; min-height: 480px; background: radial-gradient(120% 120% at 50% 0%, #313036 0%, #1a1a1a 60%, #111 100%); display: flex; align-items: center; justify-content: center; box-shadow: 0 40px 80px -30px rgba(0,0,0,0.4); }
  .m-video-grid { position: absolute; inset: 0; background-image: repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 40px); }
  .m-play { width: 78px; height: 78px; border-radius: 50%; background: rgba(255,255,255,0.95); display: flex; align-items: center; justify-content: center; position: relative; z-index: 1; box-shadow: 0 10px 40px rgba(0,0,0,0.3); }
  .m-video-cap { position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%); z-index: 2; }

  /* EMAIL CAPTURE */
  .m-capture { text-align: center; }
  .m-capture .m-h2 { margin: 16px 0 12px; }
  .m-form { display: flex; max-width: 420px; margin: 26px auto 0; background: #fff; border: 1px solid rgba(0,0,0,0.1); border-radius: 100px; padding: 6px; }
  .m-form input { flex: 1; border: none; outline: none; background: transparent; padding: 10px 18px; font-size: 15px; font-family: inherit; }
  .m-form button { border-radius: 100px; padding: 12px 26px; }

  /* TWO-COL HEADER + CARD GRIDS */
  .m-split { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: end; margin-bottom: 36px; }
  .m-split p { font-size: 17px; color: #555; }
  .m-cards-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .m-cards-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }

  .m-darkcard { position: relative; min-height: 290px; border-radius: 20px; padding: 26px; color: #fff; display: flex; flex-direction: column; justify-content: flex-end; overflow: hidden; background: linear-gradient(135deg, #2a2a2a, #1a1a1a); }
  .m-darkcard::before { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.6)); }
  .m-darkcard > * { position: relative; z-index: 1; }
  .m-darkcard h3 { font-size: 20px; font-weight: 700; margin-bottom: 8px; }
  .m-darkcard p { font-size: 14px; color: rgba(255,255,255,0.8); }

  .m-litecard { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 20px; padding: 28px; min-height: 250px; display: flex; flex-direction: column; box-shadow: 0 2px 10px rgba(0,0,0,0.03); transition: transform .2s, box-shadow .2s; }
  .m-litecard:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -18px rgba(0,0,0,0.14); }
  .m-litecard h3 { margin-bottom: 8px; }
  .m-litecard p { font-size: 15px; color: #555; }
  .m-card-ico { width: 46px; height: 46px; border-radius: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: auto; }

  /* CAROUSEL */
  .m-carousel { display: flex; gap: 18px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 6px 2px 12px; scrollbar-width: none; }
  .m-carousel::-webkit-scrollbar { display: none; }
  .m-carousel > * { scroll-snap-align: start; flex: 0 0 auto; }
  .m-testi { width: 340px; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 20px; padding: 26px; text-align: center; }
  .m-testi-q { font-size: 15px; line-height: 1.6; margin: 14px 0 18px; color: #333; }
  .m-testi-who { display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 14px; }
  .m-testi-av { width: 34px; height: 34px; border-radius: 50%; }
  .m-testi-name { font-size: 14px; font-weight: 700; }
  .m-tag { display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: 0.06em; color: #555; background: #f1f1f1; border-radius: 100px; padding: 5px 12px; }
  .m-module { width: 420px; max-width: 80vw; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 20px; padding: 28px; }
  .m-module-foot { display: flex; gap: 22px; align-items: center; margin-top: 22px; padding-top: 18px; border-top: 1px solid rgba(0,0,0,0.06); font-size: 12px; font-weight: 600; color: #555; }
  .m-module-foot > div { display: flex; align-items: center; gap: 8px; }
  .m-arrows { display: flex; gap: 10px; justify-content: center; margin-top: 22px; }
  .m-arrow { width: 42px; height: 42px; border-radius: 50%; background: #171717; color: #fff; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: opacity .15s, transform .15s; }
  .m-arrow:hover { transform: scale(1.06); }

  /* SPAM BUBBLES */
  .m-spam-wrap { position: relative; max-width: 760px; margin: 0 auto; min-height: 150px; }
  .m-spam { position: absolute; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 16px 16px 16px 4px; padding: 12px 16px; font-size: 13px; font-weight: 500; color: #444; box-shadow: 0 10px 30px rgba(0,0,0,0.08); max-width: 230px; }

  /* BIG-TEXT CARD */
  .m-bigcard { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 20px; padding: 32px; display: flex; align-items: center; min-height: 250px; }
  .m-bigcard .big { font-size: 30px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; }
  .m-deco-zz { font-size: 80px; font-weight: 800; color: #ececec; line-height: 0.8; margin-bottom: auto; letter-spacing: -0.04em; }
  .m-dollar { width: 50px; height: 50px; border-radius: 14px; background: #dcfce7; color: #16a34a; display: inline-flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 800; }

  /* PRICING */
  .m-pricing { background: linear-gradient(180deg, #f5f5f5, #e8e8e8); }
  .m-price-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; max-width: 880px; margin: 44px auto 0; }
  .m-price-card { border-radius: 24px; padding: 36px; border: 1px solid rgba(0,0,0,0.08); }
  .m-price-card.light { background: #fff; }
  .m-price-card.dark { background: #111; color: #fff; border-color: #111; }
  .m-price-tag { font-size: 10px; font-weight: 700; letter-spacing: 0.1em; color: #777; background: #f1f1f1; border-radius: 100px; padding: 5px 12px; display: inline-block; }
  .m-price-card.dark .m-price-tag { background: rgba(255,255,255,0.1); color: #bbb; }
  .m-price-amt { font-size: 52px; font-weight: 800; letter-spacing: -0.03em; margin: 18px 0 4px; }
  .m-price-amt span { font-size: 17px; font-weight: 500; color: #888; letter-spacing: 0; }
  .m-price-desc { font-size: 14px; color: #666; margin-bottom: 24px; }
  .m-price-card.dark .m-price-desc { color: #aaa; }
  .m-price-div { border: none; border-top: 1px solid rgba(0,0,0,0.1); margin: 0 0 20px; }
  .m-price-card.dark .m-price-div { border-color: rgba(255,255,255,0.12); }
  .m-price-feats { list-style: none; margin-bottom: 26px; }
  .m-price-feats li { display: flex; gap: 10px; align-items: flex-start; font-size: 14px; margin-bottom: 12px; }
  .m-price-feats svg { flex-shrink: 0; margin-top: 2px; }
  .m-price-note { font-size: 10px; font-weight: 700; letter-spacing: 0.1em; color: #999; margin: 16px 0 0; text-align: center; }

  /* INSTRUCTOR / MISSION */
  .m-mission { display: grid; grid-template-columns: 0.85fr 1fr; gap: 48px; align-items: center; }
  .m-mission-visual { position: relative; min-height: 460px; border-radius: 24px; background: radial-gradient(120% 120% at 30% 0%, #313036, #1a1a1a 65%, #111); overflow: hidden; }
  .m-mission-card { position: absolute; left: 24px; bottom: 24px; right: 24px; background: rgba(20,20,22,0.85); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 18px; color: #fff; }
  .m-mission-card .row { display: flex; align-items: center; gap: 10px; font-size: 13px; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.08); }
  .m-mission-card .row:last-child { border-bottom: none; }
  .m-mission p { font-size: 16px; color: #555; margin-bottom: 16px; }

  /* BLOG */
  .m-blog-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 32px; }
  .m-blog-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
  .m-blog-card { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 22px; overflow: hidden; transition: transform .2s, box-shadow .2s; cursor: pointer; }
  .m-blog-card:hover { transform: scale(1.012); box-shadow: 0 24px 50px -22px rgba(0,0,0,0.16); }
  .m-blog-img { height: 220px; }
  .m-blog-body { padding: 24px; }
  .m-blog-body h3 { font-size: 21px; font-weight: 700; letter-spacing: -0.02em; margin: 12px 0 8px; }
  .m-blog-body p { font-size: 14px; color: #666; }

  /* FAQ */
  .m-faq-list { max-width: 760px; margin: 40px auto 0; display: flex; flex-direction: column; gap: 12px; }
  .m-faq-item { background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 16px; overflow: hidden; }
  .m-faq-q { width: 100%; background: none; border: none; cursor: pointer; font-family: inherit; text-align: left; display: flex; align-items: center; justify-content: space-between; gap: 18px; padding: 20px 24px; font-size: 16px; font-weight: 600; color: #171717; }
  .m-faq-ico { flex-shrink: 0; width: 22px; height: 22px; transition: transform .25s; color: #999; }
  .m-faq-item.open .m-faq-ico { transform: rotate(45deg); color: #7c3aed; }
  .m-faq-a { overflow: hidden; }
  .m-faq-a-in { padding: 0 24px 22px; font-size: 15px; color: #555; line-height: 1.7; }

  /* MARQUEE */
  .m-marquee { overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
  .m-marquee-track { display: flex; gap: 16px; width: max-content; }
  .m-marquee-track.a { animation: m-marquee 38s linear infinite; }
  .m-marquee-track.b { animation: m-marquee 38s linear infinite reverse; }
  .m-marquee:hover .m-marquee-track { animation-play-state: paused; }
  @keyframes m-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .m-mini { width: 320px; flex: 0 0 auto; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 16px; padding: 20px; }
  .m-mini-q { font-size: 14px; color: #333; line-height: 1.55; margin: 10px 0 14px; }
  .m-mini-who { display: flex; align-items: center; gap: 10px; }

  /* FOOTER */
  .m-footer { padding: 80px 0 0; }
  .m-foot-top { display: flex; justify-content: space-between; gap: 40px; flex-wrap: wrap; padding-bottom: 60px; }
  .m-foot-cols { display: flex; gap: 64px; flex-wrap: wrap; }
  .m-foot-col { display: flex; flex-direction: column; gap: 12px; }
  .m-foot-col a { font-size: 14px; color: #555; transition: color .15s; }
  .m-foot-col a:hover { color: #111; }
  .m-foot-by { font-size: 14px; color: #555; text-align: right; }
  .m-foot-by .sub { font-size: 12px; color: #999; margin-top: 6px; }
  .m-stamp { font-size: clamp(64px, 17vw, 190px); font-weight: 800; letter-spacing: -0.05em; line-height: 0.9; color: #171717; padding-bottom: 30px; }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .m-notif-strip { display: none; }
    .m-mission { grid-template-columns: 1fr; }
  }
  @media (max-width: 768px) {
    .m-nav-links { display: none; }
    .m-section { padding: 64px 0; }
    .m-split { grid-template-columns: 1fr; gap: 12px; align-items: start; }
    .m-cards-2, .m-cards-3, .m-price-grid, .m-blog-grid { grid-template-columns: 1fr; }
    .m-win { grid-template-columns: 1fr !important; }
    .m-win-visual { min-height: 320px; order: -1; }
    .m-video { min-height: 300px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .m-notif-track, .m-marquee-track { animation: none !important; }
    *, *::before, *::after { transition-duration: 0.001ms !important; }
  }
`;

const PriceCheck = ({ dark }: { dark?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7.5" stroke={dark ? '#fff' : '#171717'} strokeWidth="1" opacity={dark ? 0.5 : 1} />
    <path d="M5 8l2 2 4-4" stroke={dark ? '#fff' : '#171717'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Carousel({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => ref.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });
  return (
    <div>
      <div className="m-carousel" ref={ref}>{children}</div>
      <div className="m-arrows">
        <button className="m-arrow" aria-label="Previous" onClick={() => scroll(-1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
        </button>
        <button className="m-arrow" aria-label="Next" onClick={() => scroll(1)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
        </button>
      </div>
    </div>
  );
}

export default function Home2() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goBeta = (e: React.FormEvent) => { e.preventDefault(); router.push('/beta'); };

  return (
    <div className="m-root">
      <Seo
        title="PracticePapers.io — HSC Maths Practice (Home v2)"
        description="Alternate homepage concept for PracticePapers.io."
        path="/home2"
        noIndex
        css={MONETIZE_CSS + SIGNATURE_CSS + DEMO_CSS}
      />

      {/* NAV */}
      <nav className={`m-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="m-nav-inner">
          <Link href="/" className="m-logo" aria-label="PracticePapers home"><span /></Link>
          <div className="m-nav-links">
            <a href="#pricing">Pricing</a>
            <a href="#mission">Why us</a>
            <a href="#blog">Guides</a>
            <a href="#faqs">FAQs</a>
            <Link href="/beta">Contact</Link>
          </div>
          <Link href="/beta" className="m-nav-login">Join the beta</Link>
        </div>
      </nav>

      {/* HERO */}
      <header className="m-hero">
        <div className="m-wrap m-hero-grid">
          <div className="m-notif-strip" aria-hidden="true">
            <div className="m-notif-track">
              {[...NOTIFS, ...NOTIFS].map((n, i) => (
                <div className="m-notif" key={i}>
                  <span className="m-notif-ico" style={{ background: n.c }} />
                  <div>
                    <div className="m-notif-name">{n.name}</div>
                    <div className="m-notif-sub">{n.sub}</div>
                    <div className="m-notif-time">{n.time}</div>
                  </div>
                  <span className="m-notif-amt">{n.amt}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div className="m-hero-copy" variants={containerVariant} initial="hidden" animate="visible">
            <motion.span variants={itemVariant} className="m-pill-badge violet">HSC Mathematics · NSW</motion.span>
            <motion.h1 variants={itemVariant} className="m-h1" style={{ marginTop: 22 }}>Band 6 students don&apos;t study more.<br />They practise differently.</motion.h1>
            <motion.p variants={itemVariant} className="m-hero-sub">Real HSC-style questions, complete worked solutions, and a tracker that shows exactly which topics are costing you marks — so every session counts.</motion.p>
            <motion.div variants={itemVariant} className="m-hero-ctas">
              <motion.a href="#pricing" className="m-btn m-btn-dark" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>Start practising free</motion.a>
              <motion.a href="#how" className="m-btn m-btn-light" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                See how it works
              </motion.a>
            </motion.div>
            <motion.div variants={itemVariant} className="m-social">
              <div className="m-social-item"><Stars /> Rated excellent</div>
              <div className="m-social-item"><Avatars /> Advanced · Ext 1 · Ext 2</div>
            </motion.div>
          </motion.div>
        </div>

        {/* SIGNATURE NOTEBOOK SHOWCASE */}
        <div className="m-wrap">
          <div className="m-hero-stage">
            <div style={{ position: 'relative' }}>
              <NotebookMockup />
              <div className="m-video-cap" style={{ bottom: -10 }}>
                <div className="m-notif" style={{ width: 250 }}>
                  <span className="m-notif-ico" style={{ background: '#10b981' }} />
                  <div>
                    <div className="m-notif-name">Self-marked</div>
                    <div className="m-notif-sub">Product rule · correct</div>
                    <div className="m-notif-time">just now</div>
                  </div>
                  <span className="m-notif-amt">+1 mark</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* PAIN POINTS */}
      <section className="m-section">
        <div className="m-wrap">
          <motion.div className="m-split" {...revealOnce()}>
            <div>
              <span className="m-label violet">Pain points</span>
              <h2 className="m-h2" style={{ marginTop: 12 }}>Still studying hard but not improving?</h2>
            </div>
            <p>Exhausted from long hours of re-reading notes and watching videos — only to freeze when the question looks even slightly different?</p>
          </motion.div>
          <motion.div className="m-cards-2" {...revealContainer}>
            {PAIN.map((c, i) => (
              <motion.div className="m-darkcard" key={i} variants={itemVariant} whileHover={{ y: -6 }}>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* IS THIS YOU (rat-race adaptation) */}
      <section className="m-section">
        <div className="m-wrap" style={{ textAlign: 'center' }}>
          <span className="m-label gray">Is this you?</span>
          <h2 className="m-h2" style={{ margin: '12px 0 14px' }}>Drowning in the study grind</h2>
          <p className="m-muted" style={{ maxWidth: 600, margin: '0 auto 36px' }}>Stuck comparing yourself in the group chat, hunting for past papers you can&apos;t find, never sure if you&apos;re actually improving?</p>

          <div className="m-spam-wrap">
            {SPAM.map((s, i) => (
              <motion.div
                className="m-spam" key={i}
                style={{ top: s.top, left: s.left }}
                initial={{ opacity: 0, scale: 0.85, rotate: s.rot }}
                whileInView={{ opacity: 1, scale: 1, rotate: s.rot }}
                viewport={{ once: true }}
                transition={{ type: 'spring', bounce: 0.4, duration: 0.6, delay: 0.15 + i * 0.15 }}
                dangerouslySetInnerHTML={{ __html: s.t }}
              />
            ))}
          </div>

          <motion.div className="m-cards-2" style={{ marginTop: 24, textAlign: 'left' }} {...revealContainer}>
            <motion.div className="m-litecard" variants={itemVariant} whileHover={{ y: -6 }}>
              <h3 className="m-h3">Can&apos;t find good papers?</h3>
              <p>Scattered PDFs, missing or dodgy solutions, and no way to focus on the one topic you&apos;re weak at.</p>
            </motion.div>
            <motion.div className="m-litecard" variants={itemVariant} whileHover={{ y: -6 }}>
              <h3 className="m-h3">Studying but not improving?</h3>
              <p>Hours of notes and videos, yet the same mistakes keep turning up in every assessment.</p>
            </motion.div>
            <motion.div className="m-bigcard" variants={itemVariant} whileHover={{ y: -6 }}>
              <div className="big">Always second-guessing your prep?</div>
              <span className="m-dollar" style={{ marginLeft: 'auto', background: '#fce7f3', color: '#ec4899' }}>?</span>
            </motion.div>
            <motion.div className="m-litecard" style={{ justifyContent: 'center' }} variants={itemVariant} whileHover={{ y: -6 }}>
              <h3 className="m-h3">Comparing yourself non-stop?</h3>
              <p>The group chat never helps. Someone&apos;s always &quot;done more papers&quot; and it just makes you spiral.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* DREAM / BENEFITS */}
      <section className="m-section">
        <div className="m-wrap">
          <motion.div className="m-split" {...revealOnce()}>
            <div>
              <span className="m-label violet">What it looks like</span>
              <h2 className="m-h2" style={{ marginTop: 12 }}>Instead, practise like the top band</h2>
            </div>
            <p>Turn every session into targeted practice that builds real exam skill — and shows you exactly where you stand.</p>
          </motion.div>
          <motion.div className="m-cards-3" {...revealContainer}>
            {DREAM.map((c, i) => (
              <motion.div className="m-litecard" key={i} variants={itemVariant} whileHover={{ y: -6 }}>
                <div className="m-card-ico" style={{ background: ['#EEF2FF', '#ECFDF5', '#FEF3C7'][i], color: ['#4F46E5', '#059669', '#b45309'][i] }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {i === 0 ? <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></> : i === 1 ? <><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></> : <><path d="M20 6L9 17l-5-5" /></>}
                  </svg>
                </div>
                <h3 className="m-h3">{c.title}</h3>
                <p>{c.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FOR ANYONE WHO WANTS FREEDOM */}
      <section className="m-section">
        <div className="m-wrap" style={{ textAlign: 'center' }}>
          <span className="m-label gray">Is this what you want?</span>
          <h2 className="m-h2" style={{ margin: '12px 0 14px' }}>Built for any HSC Maths student</h2>
          <p className="m-muted" style={{ maxWidth: 600, margin: '0 auto 36px' }}>Whatever your course or starting point, PracticePapers gives you a clear, calm way to turn practice into marks.</p>
          <motion.div className="m-cards-3" style={{ textAlign: 'left' }} {...revealContainer}>
            {FREEDOM.map((c, i) => (
              <motion.div className="m-litecard" key={i} variants={itemVariant} whileHover={{ y: -6 }}>
                {c.kind === 'zz' && <div className="m-deco-zz">✓✓</div>}
                {c.kind === 'money' && <span className="m-dollar" style={{ marginBottom: 'auto' }}>$</span>}
                {c.kind === 'where' && (
                  <div style={{ marginBottom: 'auto', display: 'flex', gap: 8, fontSize: 12, fontWeight: 700, color: '#777' }}>
                    <span style={{ background: '#f1f1f1', borderRadius: 8, padding: '6px 10px' }}>Before school · 7:40</span>
                    <span style={{ background: '#f1f1f1', borderRadius: 8, padding: '6px 10px' }}>After dinner · 8:15</span>
                  </div>
                )}
                <h3 className="m-h3" style={{ marginTop: 20 }}>{c.title}</h3>
                <p>{c.body}</p>
                {c.kind === 'where' && <div className="m-spam" style={{ position: 'static', marginTop: 16, maxWidth: '100%', borderRadius: 12 }}>Smashing a quick paper before the bus?</div>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* THE SHIFT — solution reveal (dark) */}
      <section className="m-section m-shift">
        <div className="m-wrap">
          <motion.div style={{ textAlign: 'center', marginBottom: 48 }} {...revealOnce()}>
            <span className="m-label" style={{ color: '#a78bfa' }}>The shift</span>
            <h2 className="m-h2" style={{ color: '#fff', marginTop: 14 }}>Practice that actually prepares you.</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 640, margin: '16px auto 0', fontSize: 17 }}>PracticePapers is built around one idea: do HSC-quality questions, check your answers against worked solutions, and track exactly where you keep going wrong. Not passive review — deliberate, targeted practice with the feedback loop that makes it stick.</p>
          </motion.div>
          <motion.div className="m-shift-grid" {...revealContainer}>
            {SHIFT_CARDS.map((c, i) => (
              <motion.div key={i} className="m-shift-card" variants={itemVariant} whileHover={{ y: -6 }}>
                <div className="m-shift-ico" style={{ color: c.color }}>{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURE DEEP DIVE — signature interactive demos */}
      <section className="m-section" id="how">
        <motion.div className="m-wrap" style={{ textAlign: 'center', marginBottom: 56 }} {...revealOnce()}>
          <span className="m-pill-badge violet">See it in action</span>
          <h2 className="m-h2" style={{ marginTop: 16 }}>One feedback loop, five ways it helps</h2>
          <p className="m-muted" style={{ maxWidth: 580, margin: '12px auto 0' }}>Pick what to practise, attempt it cold, check your work, and let the app point you at exactly what&apos;s next.</p>
        </motion.div>

        {/* 1 — Topic browser & custom paper builder */}
        <div className="m-wrap m-demo-block">
          <motion.div {...revealOnce()}>
            <span className="m-label violet">Practice by topic</span>
            <h3 className="m-demo-title">Every topic. Every paper. Built around you.</h3>
            <p className="m-muted">Browse by course, then drill into any topic — from Differentiation to Binomial Probability. Each shows how many questions are in the bank. Or tick a handful of topics and hit Generate: PracticePapers builds you a custom paper from across every past paper, so you sit one focused exam on exactly the areas you choose.</p>
          </motion.div>
          <div className="m-demo-visual"><BuildYourOwnPaperDemo /></div>
        </div>

        {/* 2 — Worked solutions */}
        <div className="m-wrap m-demo-block reverse">
          <div className="m-demo-visual"><AnimatedSolutionDemo /></div>
          <motion.div {...revealOnce()}>
            <span className="m-label violet">Worked solutions</span>
            <h3 className="m-demo-title">See the question first. Then check your work.</h3>
            <p className="m-muted">Solutions stay hidden until you ask. Because just reading the answer teaches you nothing — the moment of checking, comparing your reasoning to the worked solution, is where the actual learning happens.</p>
          </motion.div>
        </div>

        {/* 3 — Weak areas */}
        <div className="m-wrap m-demo-block">
          <motion.div {...revealOnce()}>
            <span className="m-label violet">Weak areas tracking</span>
            <h3 className="m-demo-title">It knows where you keep going wrong.</h3>
            <p className="m-muted">After you mark your answers, PracticePapers tracks your performance across every topic. Your weakest areas rise to the top — so your next session targets exactly where you need it most. Not a generic revision schedule. Yours.</p>
          </motion.div>
          <div className="m-demo-visual"><WeakAreasDemo /></div>
        </div>

        {/* 4 — Isaac */}
        <div className="m-wrap m-demo-block reverse">
          <div className="m-demo-visual"><IsaacAnimatedPanel /></div>
          <motion.div {...revealOnce()}>
            <span className="m-label violet">Meet Isaac</span>
            <h3 className="m-demo-title">A tutor that never runs out of patience.</h3>
            <p className="m-muted">Reading a worked solution and still not getting it? Tap &quot;Ask Isaac&quot; next to any step. He explains it a different way — and another — for as long as you need, without ever making you feel slow. Like a 99-ATAR friend on call at 11pm the night before a trial.</p>
          </motion.div>
        </div>

        {/* 5 — Dashboard */}
        <div className="m-wrap m-demo-block">
          <motion.div {...revealOnce()}>
            <span className="m-label violet">Your dashboard</span>
            <h3 className="m-demo-title">Open the app and see exactly where you stand.</h3>
            <p className="m-muted">Your average score and whether it&apos;s trending up. How many papers you&apos;ve finished. Your weakest topic, front and centre. No digging — the moment you log in, you know what to do next.</p>
          </motion.div>
          <div className="m-demo-visual"><TopicBrowserDemo /></div>
        </div>
      </section>

      {/* TESTIMONIALS CAROUSEL */}
      <section className="m-section">
        <motion.div className="m-wrap" style={{ textAlign: 'center', marginBottom: 28 }} {...revealOnce()}>
          <span className="m-pill-badge amber">Proof that it works</span>
          <h2 className="m-h2" style={{ marginTop: 16 }}>Real students turning practice into marks</h2>
        </motion.div>
        <div className="m-wrap">
          <Carousel>
            {TESTIMONIALS.map((t, i) => (
              <motion.div className="m-testi" key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.06 }} whileHover={{ y: -6 }}>
                <Stars />
                <p className="m-testi-q" dangerouslySetInnerHTML={{ __html: `&ldquo;${t.quote}&rdquo;` }} />
                <div className="m-testi-who">
                  <span className="m-testi-av" style={{ background: t.c }} />
                  <span className="m-testi-name">{t.name}</span>
                </div>
                <span className="m-tag">{t.tag}</span>
              </motion.div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* CUSTOMER WINS */}
      {WINS.map((w, wi) => (
        <section className="m-section" key={wi}>
          <div className="m-wrap">
            <div className="m-win" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', direction: w.side === 'left' ? 'rtl' : 'ltr' }}>
              <motion.div style={{ direction: 'ltr' }} initial={{ opacity: 0, x: w.side === 'left' ? 28 : -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
                <span className="m-pill-badge violet">Student win</span>
                <h2 className="m-h2" style={{ margin: '16px 0 4px' }}>{w.name}</h2>
                <div className="m-muted" style={{ fontWeight: 600, marginBottom: 18 }}>{w.role}</div>
                <p style={{ fontSize: 17, color: '#444', marginBottom: 26 }} dangerouslySetInnerHTML={{ __html: `&ldquo;${w.quote}&rdquo;` }} />
                <div style={{ display: 'flex', gap: 40 }}>
                  {w.stats.map((s, si) => {
                    const m = /^(\d+)(\D*)$/.exec(s.big);
                    return (
                      <div key={si}>
                        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }}>
                          {m ? <CountUp to={parseInt(m[1], 10)} suffix={m[2]} /> : s.big}
                        </div>
                        <div style={{ fontSize: 13, color: '#777' }} dangerouslySetInnerHTML={{ __html: s.small }} />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
              <motion.div className="m-win-visual" style={{ direction: 'ltr', minHeight: 440, borderRadius: 24, background: w.bg }} initial={{ opacity: 0, x: w.side === 'left' ? -28 : 28, scale: 0.97 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }} />
            </div>
          </div>
        </section>
      ))}

      {/* FREE PREVIEW / CAPTURE */}
      <section className="m-section">
        <motion.div className="m-wrap m-capture" {...revealOnce()}>
          <span className="m-pill-badge violet">Free during the beta</span>
          <h2 className="m-h2">Try a free practice paper</h2>
          <p className="m-muted" style={{ maxWidth: 520, margin: '0 auto' }}>Get a real sneak peek inside PracticePapers and see how quickly targeted practice starts paying off in marks.</p>
          <form className="m-form" onSubmit={goBeta}>
            <input type="email" placeholder="Your email" aria-label="Your email" />
            <motion.button type="submit" className="m-btn m-btn-dark" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>Submit</motion.button>
          </form>
        </motion.div>
      </section>

      {/* PRICING */}
      <section className="m-section m-pricing" id="pricing">
        <div className="m-wrap" style={{ textAlign: 'center' }}>
          <span className="m-pill-badge violet">Pricing plans</span>
          <h2 className="m-h2" style={{ marginTop: 16 }}>Practise once.<br />Build skill that lasts.</h2>
          <p className="m-muted" style={{ maxWidth: 520, margin: '14px auto 0' }}>Free for everyone during the beta. Simple, honest plans for when we launch — and beta students lock their price in for their whole HSC.</p>
          <motion.div className="m-price-grid" {...revealContainer}>
            <motion.div className="m-price-card light" style={{ textAlign: 'left' }} variants={itemVariant} whileHover={{ y: -8 }}>
              <span className="m-price-tag">{PRICING.essential.name}</span>
              <div className="m-price-amt">{PRICING.essential.price} <span>{PRICING.essential.per}</span></div>
              <p className="m-price-desc">{PRICING.essential.desc}</p>
              <hr className="m-price-div" />
              <ul className="m-price-feats">
                {PRICING.essential.features.map((f) => (<li key={f}><PriceCheck />{f}</li>))}
              </ul>
              <Link href="/beta" className="m-btn m-btn-dark m-btn-full">{PRICING.essential.cta}</Link>
              <p className="m-price-note">FREE DURING BETA</p>
            </motion.div>
            <motion.div className="m-price-card dark" style={{ textAlign: 'left' }} variants={itemVariant} whileHover={{ y: -8 }}>
              <span className="m-price-tag">{PRICING.smart.name}</span>
              <div className="m-price-amt">{PRICING.smart.price} <span>{PRICING.smart.per}</span></div>
              <p className="m-price-desc">{PRICING.smart.desc}</p>
              <hr className="m-price-div" />
              <ul className="m-price-feats">
                {PRICING.smart.features.map((f) => (<li key={f}><PriceCheck dark />{f}</li>))}
              </ul>
              <Link href="/beta" className="m-btn m-btn-light m-btn-full">{PRICING.smart.cta}</Link>
              <p className="m-price-note">FREE DURING BETA</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* MISSION / "INSTRUCTOR" */}
      <section className="m-section" id="mission">
        <div className="m-wrap">
          <div className="m-mission">
            <motion.div className="m-mission-visual" initial={{ opacity: 0, x: -28, scale: 0.97 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
              <div className="m-mission-card">
                <div className="row"><span className="m-notif-ico" style={{ width: 26, height: 26, borderRadius: 7, background: '#8b5cf6' }} /> Integration · 38 questions</div>
                <div className="row"><span className="m-notif-ico" style={{ width: 26, height: 26, borderRadius: 7, background: '#3b82f6' }} /> Worked solution · step by step</div>
                <div className="row"><span className="m-notif-ico" style={{ width: 26, height: 26, borderRadius: 7, background: '#10b981' }} /> Weak areas · updated</div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
              <span className="m-pill-badge violet">Why we built it</span>
              <h2 className="m-h2" style={{ margin: '16px 0 18px' }}>Built on one simple idea</h2>
              <p>Every year, thousands of NSW students work incredibly hard for the HSC — and pour that effort into studying that doesn&apos;t move the needle: re-reading notes, re-watching videos, colour-coding summaries.</p>
              <p>The students who actually perform aren&apos;t smarter. They&apos;ve just figured out that the only thing that builds exam skill is doing real questions, checking where your reasoning broke, and going again.</p>
              <p>PracticePapers removes every obstacle to doing that properly — and leaves only the part that works: deliberate, targeted practice with honest feedback.</p>
              <div className="m-social" style={{ justifyContent: 'flex-start', marginTop: 26 }}>
                <div className="m-social-item"><Stars /> Rated excellent</div>
                <div className="m-social-item"><Avatars /> 1,000+ students</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BLOG / GUIDES */}
      <section className="m-section" id="blog">
        <div className="m-wrap">
          <div className="m-blog-head">
            <div>
              <span className="m-label violet">Study guides</span>
              <h2 className="m-h2" style={{ marginTop: 12 }}>From notes to marks</h2>
            </div>
            <Link href="/beta" style={{ fontWeight: 600, color: '#7c3aed' }}>View all →</Link>
          </div>
          <motion.div className="m-blog-grid" {...revealContainer}>
            {BLOG.map((b, i) => (
              <motion.div variants={itemVariant} key={i}>
              <Link href="/beta" className="m-blog-card">
                <div className="m-blog-img" style={{ background: b.bg }} />
                <div className="m-blog-body">
                  <span className="m-tag" style={{ color: '#7c3aed', background: '#f3effe' }}>{b.tag}</span>
                  <h3>{b.title}</h3>
                  <p dangerouslySetInnerHTML={{ __html: b.excerpt }} />
                </div>
              </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="m-section" id="faqs">
        <div className="m-wrap" style={{ textAlign: 'center' }}>
          <motion.div {...revealOnce()}>
            <span className="m-pill-badge violet">FAQs</span>
            <h2 className="m-h2" style={{ margin: '16px 0 12px' }}>Your questions,<br />answered simply</h2>
            <p className="m-muted" style={{ maxWidth: 520, margin: '0 auto' }}>No fine print, no confusion — just honest answers for students and parents.</p>
          </motion.div>
          <div className="m-faq-list" style={{ textAlign: 'left' }}>
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div className={`m-faq-item${open ? ' open' : ''}`} key={i}>
                  <h3 style={{ margin: 0 }}>
                    <button className="m-faq-q" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)}>
                      <span dangerouslySetInnerHTML={{ __html: f.q }} />
                      <svg className="m-faq-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div className="m-faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}>
                        <div className="m-faq-a-in" dangerouslySetInnerHTML={{ __html: f.a }} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL TESTIMONIALS + CTA */}
      <section className="m-section">
        <motion.div className="m-wrap" style={{ textAlign: 'center', marginBottom: 40 }} {...revealOnce()}>
          <span className="m-pill-badge violet">Testimonials</span>
          <h2 className="m-h2" style={{ margin: '16px 0 24px' }}>Join students who stopped fake-studying</h2>
          <motion.a href="#pricing" className="m-btn m-btn-dark" style={{ fontSize: 16, padding: '16px 30px' }} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>Start practising free</motion.a>
        </motion.div>
        <div className="m-marquee" style={{ marginBottom: 16 }}>
          <div className="m-marquee-track a">
            {[...MARQUEE_A, ...MARQUEE_A].map((t, i) => (
              <div className="m-mini" key={i}>
                <Stars />
                <p className="m-mini-q" dangerouslySetInnerHTML={{ __html: `&ldquo;${t.quote}&rdquo;` }} />
                <div className="m-mini-who"><span className="m-testi-av" style={{ background: t.c }} /><span className="m-testi-name">{t.name}</span><span className="m-tag" style={{ marginLeft: 'auto' }}>{t.tag}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="m-marquee">
          <div className="m-marquee-track b">
            {[...MARQUEE_B, ...MARQUEE_B].map((t, i) => (
              <div className="m-mini" key={i}>
                <Stars />
                <p className="m-mini-q" dangerouslySetInnerHTML={{ __html: `&ldquo;${t.quote}&rdquo;` }} />
                <div className="m-mini-who"><span className="m-testi-av" style={{ background: t.c }} /><span className="m-testi-name">{t.name}</span><span className="m-tag" style={{ marginLeft: 'auto' }}>{t.tag}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="m-footer">
        <div className="m-wrap">
          <div className="m-foot-top">
            <div className="m-foot-cols">
              <div className="m-foot-col">
                <a href="#pricing">Pricing</a>
                <Link href="/about">About</Link>
                <Link href="/features">Features</Link>
                <Link href="/beta">Contact</Link>
              </div>
              <div className="m-foot-col">
                <a href="#faqs">FAQs</a>
                <Link href="/privacy">Terms</Link>
                <Link href="/beta">Join beta</Link>
              </div>
              <div className="m-foot-col">
                <a href="https://www.instagram.com/practicepapers.io" target="_blank" rel="noreferrer">Instagram</a>
                <Link href="/">Home</Link>
              </div>
            </div>
            <div className="m-foot-by">
              PracticePapers.io · HSC Maths practice
              <div className="sub">Built for Year 11 &amp; 12 students in NSW</div>
            </div>
          </div>
          <div className="m-stamp">PracticePapers</div>
        </div>
      </footer>
    </div>
  );
}
