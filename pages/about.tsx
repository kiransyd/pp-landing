"use client";

import React from 'react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  SiteNav, SiteFooter, Seo, SITE_URL, SITE_CSS, breadcrumbLd,
  containerVariant, itemVariant, PaperSheet,
} from '@/components/site-chrome';
import { SceneScreen, TOUR_CSS } from '@/components/product-tour';
import { SignupLink } from '@/components/signup-link';

const VALUES = [
  {
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3 7h7l-5.5 4 2 7L12 17l-6.5 5 2-7L2 9h7z" /></svg>),
    title: 'Room to try',
    body: 'You choose when to see a hint, when to check the solution and when to give the clock a go.',
  },
  {
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></svg>),
    title: 'Small wins count',
    body: 'Getting the first line of a proof down on your own matters. We make it easy to try a similar question while it’s fresh.',
  },
  {
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>),
    title: 'Built with students',
    body: 'We read every piece of beta feedback. Tell us where an explanation lost you or which topic you wish you could practise more.',
  },
];

const PAGE_CSS = `
  .about-night-band { position: relative; max-width: 1360px; margin: -24px auto 0; padding: 0 24px; height: clamp(260px, 42vw, 580px); }
  .about-night-frame { position: relative; height: 100%; border-radius: 32px; overflow: hidden; }
  .about-night-band img { width: 100%; height: 100%; object-fit: cover; object-position: 60% 50%; display: block; }
  .about-night-band::after { content: ''; position: absolute; inset: 0 24px; border-radius: 32px; pointer-events: none;
    background: linear-gradient(180deg, #07070B 0%, rgba(7,7,11,0) 22%, rgba(7,7,11,0) 70%, rgba(7,7,11,0.6) 100%);
    box-shadow: inset 0 0 0 1px rgba(199, 210, 254, 0.08); }
  .night:has(.about-night-band) + .paper-sheet > section:first-child { padding-top: 140px; }
  @media (max-width: 900px) { .about-night-band { padding: 0 12px; } .about-night-band::after, .about-night-frame { border-radius: 20px; } .about-night-band::after { inset: 0 12px; } }
  .about-build .tour-device { max-width: 640px; margin-left: auto; }
`;

function AboutNightBand() {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  return (
    <div ref={ref} className="about-night-band">
      <div className="about-night-frame">
      <motion.img
        src="/about-night-desk.jpg"
        alt="A student's desk at night, lit by a single lamp, with stacks of maths past papers beside a laptop"
        style={{ scale: reduce ? 1 : scale, y: reduce ? 0 : y }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
      />
      </div>
    </div>
  );
}

export default function AboutPage() {
  const aboutLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About PracticePapers.io',
    url: `${SITE_URL}/about/`,
    description: 'Why we built PracticePapers.io, a focused HSC Mathematics practice platform for NSW students.',
  };

  return (
    <>
      <Seo
        title="About | PracticePapers.io: Why We Built It"
        description="The story behind PracticePapers.io, a focused HSC Mathematics practice platform built on one belief: students don't need more notes, they need more real practice with honest feedback."
        path="/about"
        keywords="about PracticePapers, HSC maths platform, why practice papers, NSW HSC maths"
        jsonLd={[aboutLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])]}
        css={SITE_CSS + TOUR_CSS + PAGE_CSS}
      />

      <div className="night">
        <SiteNav />

        {/* HERO */}
        <header className="page-hero">
          <div className="page-hero-glow" />
          <motion.div className="page-hero-inner" variants={containerVariant} initial={false} animate="visible">
            <motion.h1 variants={itemVariant} className="page-hero-title">We built the tool we wish we&apos;d had.</motion.h1>
            <motion.p variants={itemVariant} className="page-hero-sub">For the student who nods along in class, gets home, opens the same question and has no idea what to write. We know that feeling.</motion.p>
          </motion.div>
        </header>

        {/* 11pm, the desk lamp still on */}
        <AboutNightBand />
      </div>

      {/* THE STORY — on paper, made for reading */}
      <PaperSheet>
        <section className="section">
          <motion.div className="about-prose" initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
            <p className="about-lead">There’s a moment after you get a maths paper back when everyone asks the same question. “What did you get?”</p>
            <p>You might be proud of your mark until you hear someone else’s. You might be trying to work out how to tell your parents. Or you might have finally got the last part of a proof right and wish someone would ask about that.</p>
            <p><strong>We wanted to make room for a different conversation.</strong> Where did you get stuck? What clicked this time? Can you do the next one on your own?</p>
            <p>That’s why you can ask Isaac to go over a single line again, make a worksheet of questions you want another go at, and see your own progress over time.</p>
          </motion.div>
        </section>
      </PaperSheet>

      <div className="night">
        {/* BELIEF */}
        <section className="section section-dark">
          <motion.div className="about-belief" initial={false} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <p className="about-belief-q">“I used to leave that one blank.” <em>That’s progress too.</em></p>
          </motion.div>
        </section>

        {/* WHAT WE'RE BUILDING — the real paper builder */}
        <section className="section about-build">
          <div className="dive-block">
            <motion.div initial={false} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
              <h2 className="dive-title">Make a paper just for you.</h2>
              <p className="dive-body">Maybe you’re happy with calculus but probability still throws you. Choose a handful of questions from that topic and print them for the train ride home. Check your working when you’re ready.</p>
            </motion.div>
            <motion.div initial={false} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6 }}>
              <SceneScreen index={4} />
            </motion.div>
          </div>
        </section>
      </div>

      {/* VALUES — on paper */}
      <PaperSheet>
        <section className="section">
          <div className="section-inner">
            <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 72 }}>How we build</h2>
            <motion.div className="about-values" variants={containerVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
              {VALUES.map((v) => (
                <motion.div key={v.title} className="about-value-card" variants={itemVariant}>
                  <div className="about-value-icon">{v.icon}</div>
                  <div className="about-value-title">{v.title}</div>
                  <p className="about-value-body">{v.body}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </PaperSheet>

      <div className="night">
        {/* CTA */}
        <section className="cta-band">
          <div className="cta-band-inner">
            <h2 className="cta-band-title">Be part of how it gets built.</h2>
            <p className="cta-band-sub">PracticePapers.io is in beta and free for HSC students right now. Join in, and your feedback shapes what we build next.</p>
            <SignupLink location="about_cta" className="btn-white">Join the beta, it&apos;s free</SignupLink>
            <p className="cta-band-micro">No credit card. No catch.</p>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
