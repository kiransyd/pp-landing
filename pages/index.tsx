"use client";

import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, useScroll, useTransform, Variants, AnimatePresence } from 'motion/react';
import { Globe, ArrowRight, Instagram, Twitter, ChevronDown, Menu, X } from 'lucide-react';
import { SiteFooter, SITE_URL, breadcrumbLd, COURSE_LINKS, BLOG_URL } from '@/components/site-chrome';
import { ProductTour, TOUR_CSS } from '@/components/product-tour';


const containerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(5px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', bounce: 0, duration: 0.8 }
  },
};

const YEAR = new Date().getFullYear();

// FAQ content — also serialised into FAQPage structured data for SEO
const FAQ_ITEMS: { q: string; a: string; aHtml?: React.ReactNode }[] = [
  {
    q: 'Past papers are free on the NESA website — why pay for this?',
    a: 'Raw PDFs are free, but they leave you doing all the work: hunting for questions on a specific topic, finding reliable worked solutions, and keeping track of what you keep getting wrong. PracticePapers organises every question by topic and course level, gives you complete worked solutions written for HSC marking, lets you build custom papers from your weak spots, and tracks your performance automatically. You are paying for the structure and the feedback loop — not the questions.',
    aHtml: (
      <>Raw PDFs are free, but they leave you doing all the work: hunting for questions on a specific topic, finding reliable worked solutions, and keeping track of what you keep getting wrong. PracticePapers organises every question by topic and course level, gives you complete worked solutions written for HSC marking, lets you <a href="#features">build custom papers</a> from your weak spots, and tracks your performance automatically. You are paying for the structure and the feedback loop — not the questions.</>
    ),
  },
  {
    q: 'Which courses and year levels does it cover?',
    a: 'PracticePapers covers all four NSW HSC Mathematics courses: Standard, Advanced, Extension 1, and Extension 2. It suits both Year 11 (Preliminary) and Year 12 (HSC) students, since the question bank spans the full scope of each course.',
  },
  {
    q: 'Is the content aligned to the NSW HSC syllabus?',
    a: 'Yes. Questions are organised around the current NESA Mathematics syllabus topics — from Functions and Calculus through to Proof, Vectors, and Complex Numbers — so what you practise maps directly to what is examined.',
  },
  {
    q: 'Where do the questions come from?',
    a: 'The bank is made up of past-paper-style HSC questions across all course levels, formatted exactly like the real exam, each with a complete step-by-step worked solution. You can practise a full paper or drill a single topic across many papers at once.',
  },
  {
    q: 'Does Isaac, the AI tutor, just give my child the answers?',
    a: 'No. Isaac is built to explain, not to hand over answers. He breaks down why a method works, what the marker is looking for, and where students commonly lose marks — and he will re-explain a step as many times as needed, in plain language. The goal is understanding that holds up under exam conditions, not a shortcut.',
  },
  {
    q: 'Can I use it on my phone?',
    a: 'Yes. PracticePapers runs in your browser on any device — phone, tablet, or laptop — with nothing to install. Most students practise on their phone between classes and review on a bigger screen at home.',
  },
  {
    q: 'How much does it cost, and is there a free trial?',
    a: 'During the beta, PracticePapers is completely free with no credit card required. After launch, plans start at $12/month for Essential and $22/month for Smart (which adds the Isaac AI tutor). Beta students lock in founding-member pricing.',
  },
  {
    q: 'How do I cancel?',
    a: 'There is nothing to cancel during the free beta. Once paid plans launch, you will be able to cancel any time from your account settings — no phone calls, no retention hoops.',
  },
];

function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`faq-item${isOpen ? ' open' : ''}`}>
            <h3 style={{ margin: 0 }}>
              <button
                className="faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.q}
                <svg className="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  className="faq-a"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="faq-a-inner">{item.aHtml ?? item.a}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CINEMATIC HERO — full-screen looping video, liquid glass UI        */
/* ------------------------------------------------------------------ */

const HERO_VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4';

function CinematicHero() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);
  const [email, setEmail] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  // 500ms rAF-based fade. Each new fade cancels any running frame and
  // resumes from the video's current opacity rather than snapping.
  const fadeVideoTo = (target: number, duration = 500) => {
    const video = videoRef.current;
    if (!video) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    const from = parseFloat(video.style.opacity || '0');
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      video.style.opacity = String(from + (target - from) * p);
      rafRef.current = p < 1 ? requestAnimationFrame(step) : null;
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Fade out when 0.55s remain; fadingOutRef stops repeated timeUpdate
  // events from re-triggering the fade.
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    if (video.duration - video.currentTime <= 0.55 && !fadingOutRef.current) {
      fadingOutRef.current = true;
      fadeVideoTo(0);
    }
  };

  // Manual seamless loop: snap to 0 opacity, reset, play, fade back in.
  const handleEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    video.style.opacity = '0';
    setTimeout(() => {
      video.currentTime = 0;
      video.play();
      fadingOutRef.current = false;
      fadeVideoTo(1);
    }, 100);
  };

  const handleBetaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(email ? `/beta?email=${encodeURIComponent(email)}` : '/beta');
  };

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden rounded-b-[48px] bg-black">
      {/* Static poster frame behind the video — the video element fades in from
          opacity 0, so this keeps the frame visible while the 20MB video loads */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/hero-poster.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full translate-y-[17%] object-cover"
      />

      {/* Background video — shifted down 17% so the top of the frame is cropped */}
      <video
        ref={videoRef}
        src={HERO_VIDEO_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/hero-poster.jpg"
        style={{ opacity: 0 }}
        onLoadedData={() => fadeVideoTo(1)}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        className="absolute inset-0 h-full w-full translate-y-[17%] object-cover"
      />

      {/* Bottom vignette — settles the video into black before the page begins */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-b from-transparent to-black" />

      {/* Nav */}
      <nav className="relative z-20 py-6 pl-6 pr-6">
        <div className="liquid-glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-6 py-3" style={{ overflow: 'visible' }}>
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-white">
              <Globe size={24} />
              PracticePapers.io
            </Link>
            <div className="hidden items-center gap-8 md:flex">
              <Link href="/features" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Features</Link>
              <Link href="/pricing" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Pricing</Link>
              <div className="group relative">
                <button type="button" aria-haspopup="true" className="flex items-center gap-1 text-sm font-medium text-white/80 transition-colors hover:text-white group-focus-within:text-white group-hover:text-white">
                  Courses <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                </button>
                {/* pt-3 bridges the gap so the menu stays open while the pointer moves down */}
                <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="min-w-[180px] rounded-2xl border border-white/10 bg-[#0c0c12] p-2 shadow-2xl">
                    {COURSE_LINKS.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-3 py-2 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-white">{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <Link href="/about" className="text-sm font-medium text-white/80 transition-colors hover:text-white">About</Link>
              <Link href={BLOG_URL} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white/80 transition-colors hover:text-white">Blog</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#how-it-works" className="hidden text-sm text-white lg:block">How it works</Link>
            <Link href="/beta" className="liquid-glass hidden rounded-full px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5 sm:block">Join the beta</Link>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className="text-white md:hidden"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mx-auto mt-3 max-w-5xl rounded-3xl border border-white/10 bg-black/80 p-4 backdrop-blur-xl md:hidden">
            {[{ href: '/features', label: 'Features' }, { href: '/pricing', label: 'Pricing' }, { href: '/about', label: 'About' }].map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-3 py-3 text-base text-white/90 hover:bg-white/10">{l.label}</Link>
            ))}
            <p className="px-3 pb-1 pt-4 text-xs font-medium uppercase tracking-[0.2em] text-white/40">Courses</p>
            {COURSE_LINKS.map((c) => (
              <Link key={c.href} href={c.href} onClick={() => setMenuOpen(false)} className="block rounded-xl px-3 py-3 text-base text-white/90 hover:bg-white/10">{c.label}</Link>
            ))}
            <Link href={BLOG_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)} className="mt-2 block rounded-xl px-3 py-3 text-base text-white/90 hover:bg-white/10">Blog</Link>
            <Link href="/beta" onClick={() => setMenuOpen(false)} className="mt-3 block rounded-full bg-[#4F46E5] px-6 py-3 text-center text-base font-medium text-white">Join the beta</Link>
          </div>
        )}
      </nav>

      {/* Hero content */}
      <div className="relative z-10 flex flex-1 -translate-y-[8%] flex-col items-center justify-center px-6 py-12 text-center">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-white/60">
          HSC Mathematics · NSW · {YEAR}
        </p>
        <h1
          className="mb-8 max-w-4xl text-balance text-4xl leading-[1.1] tracking-tight text-white md:text-5xl lg:text-6xl"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          <em>Band 6</em> maths students don&apos;t study more.
          <span className="block">They practise differently.</span>
        </h1>
        <div className="w-full max-w-xl space-y-4">
          <form onSubmit={handleBetaSubmit} className="liquid-glass flex items-center gap-3 rounded-full py-2 pl-6 pr-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              aria-label="Email address"
              className="w-full flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/40"
            />
            <button type="submit" aria-label="Join the beta" className="rounded-full bg-[#4F46E5] p-3 text-white transition-colors hover:bg-[#4338CA]">
              <ArrowRight size={20} />
            </button>
          </form>
          <p className="text-balance px-4 text-sm leading-relaxed text-white">
            Real HSC-style maths questions, full worked solutions, and a tracker that shows exactly
            where you&apos;re losing marks. Free during the beta — no credit card required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="text-xs uppercase tracking-wider text-white/50">Covers</span>
            {['Standard', 'Advanced', 'Extension 1', 'Extension 2'].map((course) => (
              <span key={course} className="liquid-glass rounded-full px-3 py-1 text-xs font-medium text-white/90">
                {course}
              </span>
            ))}
          </div>
          <div className="flex justify-center pt-2">
            <Link href="/about" className="liquid-glass rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5">
              Why we built this
            </Link>
          </div>
        </div>
      </div>

      {/* Social icons */}
      <div className="relative z-10 flex justify-center gap-4 pb-12">
        <a
          href="https://www.instagram.com/practicepapers.io"
          target="_blank"
          rel="noreferrer"
          aria-label="PracticePapers on Instagram"
          className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"
        >
          <Instagram size={20} />
        </a>
        <a
          href="https://x.com/practicepapers"
          target="_blank"
          rel="noreferrer"
          aria-label="PracticePapers on X"
          className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"
        >
          <Twitter size={20} />
        </a>
        <Link
          href="/features"
          aria-label="Explore PracticePapers features"
          className="liquid-glass rounded-full p-4 text-white/80 transition-all hover:bg-white/5 hover:text-white"
        >
          <Globe size={20} />
        </Link>
      </div>
    </section>
  );
}

// A paper "sheet" that rises and flattens over the night as it scrolls in.
function PaperChapter({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [96, 48]);
  return (
    <motion.div ref={ref} className="chapter-paper" style={{ scale, borderRadius: radius }}>
      {children}
    </motion.div>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();

  // Parallax for pain section image
  const painImageY = useTransform(scrollYProgress, [0.05, 0.25], [30, -30]);

  return (
    <>
      <Head>
        <title>PracticePapers.io: HSC Maths Practice That Actually Works</title>
        <meta name="description" content="Real HSC-style questions, worked solutions, and a tool that learns where you're going wrong. Join the beta free." />
        <link rel="canonical" href="https://practicepapers.io/" />
        <meta property="og:title" content="PracticePapers.io: HSC Maths Practice That Actually Works" />
        <meta property="og:description" content="Band 6 maths students don't study more. They practise differently. Join the beta free." />
        <meta property="og:url" content="https://practicepapers.io/" />
        <meta property="og:image" content="/og-pp.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="PracticePapers.io: HSC Maths Practice That Actually Works" />
        <meta name="twitter:description" content="Band 6 maths students don't study more. They practise differently. Join the beta free." />
        <meta name="twitter:image" content="/og-pp.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "PracticePapers.io",
          "url": "https://practicepapers.io",
          "description": "HSC Maths practice platform with worked solutions and AI-powered weak-area tracking.",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://practicepapers.io/beta?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "PracticePapers.io",
          "url": "https://practicepapers.io",
          "logo": "https://practicepapers.io/og-pp.png",
          "sameAs": [
            "https://blog.practicepapers.io"
          ]
        }) }} />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: FAQ_ITEMS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: 'PracticePapers.io',
              description:
                'HSC Mathematics practice platform: real HSC-style questions, worked solutions, custom papers, weak-area tracking, and the Isaac AI maths tutor.',
              brand: { '@type': 'Brand', name: 'PracticePapers.io' },
              offers: [
                {
                  '@type': 'Offer',
                  name: 'Essential',
                  price: '12.00',
                  priceCurrency: 'AUD',
                  url: `${SITE_URL}/pricing`,
                  availability: 'https://schema.org/InStock',
                },
                {
                  '@type': 'Offer',
                  name: 'Smart',
                  price: '22.00',
                  priceCurrency: 'AUD',
                  url: `${SITE_URL}/pricing`,
                  availability: 'https://schema.org/InStock',
                },
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: 'Home', path: '/' }])) }}
        />
        <style dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Outfit:wght@400;500;600;700&display=swap');

          /* Everything below lives in the base layer so Tailwind utilities
             (a later cascade layer) can override it — otherwise this unlayered
             reset beats every Tailwind margin/padding class on the page. */
          @layer base {

          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

          html { scroll-behavior: smooth; }

          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: #F8F7F5;
            color: #09090B;
            font-size: 16px;
            line-height: 1.65;
            -webkit-font-smoothing: antialiased;
          }

          /* NAV */
          .nav {
            position: sticky;
            top: 0;
            z-index: 100;
            background: #F8F7F5;
            border-bottom: 1px solid transparent;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
            padding: 0 40px;
          }
          .nav.scrolled {
            border-bottom-color: rgba(9,9,11,0.08);
            box-shadow: 0 1px 0 rgba(9,9,11,0.04);
          }
          .nav-inner {
            max-width: 1200px;
            margin: 0 auto;
            height: 64px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .nav-logo {
            font-size: 18px;
            font-weight: 700;
            color: #09090B;
            text-decoration: none;
            letter-spacing: -0.03em;
          }
          .nav-links {
            display: flex;
            align-items: center;
            gap: 32px;
            list-style: none;
          }
          .nav-links a {
            font-size: 14px;
            color: #52525B;
            text-decoration: none;
            transition: color 0.15s;
          }
          .nav-links a:hover { color: #09090B; }
          .nav-links a.btn-nav,
          .nav-links a.btn-nav:hover { color: #ffffff; }
          .btn-nav {
            background: #4F46E5;
            color: #ffffff;
            font-size: 13px;
            font-weight: 600;
            padding: 8px 20px;
            border-radius: 8px;
            text-decoration: none;
            transition: background 0.15s;
            white-space: nowrap;
          }
          .btn-nav:hover { background: #4338CA; }
          .nav-courses { position: relative; }
          .nav-courses-label {
            font-size: 14px;
            color: #52525B;
            cursor: pointer;
            user-select: none;
          }
          .nav-courses:hover .nav-courses-label { color: #09090B; }
          .nav-courses-menu {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%) translateY(8px);
            background: #fff;
            border: 1px solid #E4E4E7;
            border-radius: 12px;
            box-shadow: 0 16px 40px -12px rgba(9,9,11,0.18);
            list-style: none;
            padding: 8px;
            margin: 0;
            min-width: 160px;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.15s, transform 0.15s;
          }
          .nav-courses:hover .nav-courses-menu {
            opacity: 1;
            visibility: visible;
            transform: translateX(-50%) translateY(4px);
          }
          .nav-courses-menu li { margin: 0; }
          .nav-courses-menu a {
            display: block;
            padding: 8px 12px;
            border-radius: 8px;
            font-size: 14px;
            color: #3F3F46;
            text-decoration: none;
          }
          .nav-courses-menu a:hover { background: #F4F4F5; color: #09090B; }
          .nav-hamburger {
            display: none;
            flex-direction: column;
            gap: 5px;
            background: none;
            border: none;
            cursor: pointer;
            padding: 4px;
          }
          .nav-hamburger span {
            display: block;
            width: 22px;
            height: 2px;
            background: #09090B;
            border-radius: 2px;
            transition: transform 0.2s, opacity 0.2s;
          }
          .nav-mobile {
            display: none;
            flex-direction: column;
            gap: 0;
            background: #F8F7F5;
            border-top: 1px solid rgba(0,0,0,0.06);
            padding: 16px 20px 24px;
          }
          .nav-mobile.open { display: flex; }
          .nav-mobile a {
            font-size: 16px;
            color: #18181B;
            text-decoration: none;
            padding: 12px 0;
            border-bottom: 1px solid rgba(0,0,0,0.05);
            font-weight: 500;
          }
          .nav-mobile a:last-child { border-bottom: none; }
          .nav-mobile .btn-nav {
            margin-top: 12px;
            text-align: center;
            display: block;
            font-size: 15px;
            padding: 12px 20px;
          }

          /* EYEBROW */
          .eyebrow {
            font-size: 11px;
            font-weight: 500;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #71717A;
            margin-bottom: 20px;
            display: block;
          }

          /* HERO */
          .hero {
            min-height: calc(100vh - 64px);
            display: flex;
            align-items: center;
            padding: 80px 40px;
            background: #F8F7F5;
            position: relative;
            overflow: hidden;
          }
          .hero::before {
            content: '';
            position: absolute;
            inset: 0;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
            pointer-events: none;
            opacity: 0.6;
          }
          .hero-inner {
            max-width: 1200px;
            margin: 0 auto;
            width: 100%;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 80px;
            align-items: center;
            position: relative;
            z-index: 1;
          }
          .hero-headline {
            font-size: clamp(38px, 5vw, 64px);
            font-weight: 700;
            letter-spacing: -0.04em;
            line-height: 1.05;
            color: #09090B;
            margin-bottom: 24px;
          }
          .hero-sub {
            font-size: 17px;
            color: #52525B;
            line-height: 1.7;
            max-width: 480px;
            margin-bottom: 40px;
          }
          .hero-ctas {
            display: flex;
            align-items: center;
            gap: 24px;
            margin-bottom: 24px;
            flex-wrap: wrap;
          }
          .btn-primary {
            background: #18181B;
            color: #fff;
            font-size: 15px;
            font-weight: 500;
            padding: 14px 28px;
            border-radius: 8px;
            text-decoration: none;
            transition: opacity 0.15s;
            display: inline-block;
          }
          .btn-primary:hover { opacity: 0.85; }
          .btn-link {
            font-size: 15px;
            color: #52525B;
            text-decoration: none;
            transition: color 0.15s;
          }
          .btn-link:hover { color: #09090B; }
          .hero-proof {
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
          }
          .hero-proof-label {
            font-size: 11px;
            color: #A1A1AA;
            letter-spacing: 0.01em;
            margin-right: 2px;
          }
          .course-badge {
            font-size: 11px;
            font-weight: 500;
            color: #52525B;
            background: rgba(0,0,0,0.05);
            border: 1px solid rgba(0,0,0,0.08);
            padding: 3px 10px;
            border-radius: 20px;
            white-space: nowrap;
          }
          .hero-reassurance {
            font-size: 12px;
            color: #A1A1AA;
            margin-top: 10px;
          }

          /* NOTEBOOK MOCKUP RE-DESIGN */
          .hero-glow {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 120%;
            height: 120%;
            background: radial-gradient(circle at 50% 50%, rgba(79, 70, 229, 0.12) 0%, rgba(139, 92, 246, 0.07) 40%, rgba(250, 249, 246, 0) 70%);
            filter: blur(40px);
            z-index: 0;
            animation: pulseGlow 8s ease-in-out infinite alternate;
          }
          @keyframes pulseGlow {
            0% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
            100% { transform: translate(-50%, -50%) scale(1.05); opacity: 1; }
          }
          .notebook-mockup {
            background: #fdfcf8;
            border-radius: 4px 16px 16px 4px;
            box-shadow: 
              -5px 0 10px rgba(0,0,0,0.02),
              0 24px 60px -12px rgba(0,0,0,0.15),
              inset 4px 0 12px rgba(0,0,0,0.03);
            transform: rotate(-1.5deg);
            overflow: hidden;
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 440px;
            margin: 0 auto;
            aspect-ratio: 4.5/5;
            border-left: 3px solid rgba(0,0,0,0.1);
            border-top: 1px solid rgba(0,0,0,0.05);
            border-right: 1px solid rgba(0,0,0,0.05);
            border-bottom: 1px solid rgba(0,0,0,0.05);
          }
          .notebook-page {
            width: 100%;
            height: 100%;
            background-image: repeating-linear-gradient(transparent, transparent 31px, rgba(59, 130, 246, 0.15) 31px, rgba(59, 130, 246, 0.15) 32px);
            background-size: 100% 32px;
            background-position: 0 44px; /* offset the first line */
            position: relative;
          }
          .notebook-margin {
            position: absolute;
            left: 56px;
            top: 0;
            bottom: 0;
            width: 2px;
            background-color: rgba(220, 38, 38, 0.35);
          }
          .notebook-top-margin {
            position: absolute;
            left: 0;
            right: 0;
            top: 44px;
            height: 2px;
            background-color: rgba(59, 130, 246, 0.15);
          }
          .notebook-content {
            padding: 56px 30px 40px 72px;
            font-family: 'Kalam', cursive;
            font-size: 20px;
            line-height: 32px; 
            color: #1E3A8A; /* dark blue pen */
          }
          .handwritten-line {
            min-height: 32px;
            display: flex;
            align-items: center;
          }
          .mock-cards {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
          .mock-card {
            background: #fff;
            border-radius: 8px;
            padding: 14px;
            border: 1px solid rgba(0,0,0,0.07);
          }
          .mock-card-pill {
            display: inline-block;
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            padding: 2px 7px;
            border-radius: 3px;
            margin-bottom: 6px;
          }
          .pill-indigo { background: #EEF2FF; color: #4F46E5; }
          .pill-sky { background: #E0F2FE; color: #0284C7; }
          .pill-amber { background: #FFF8E1; color: #D97706; }
          .pill-emerald { background: #ECFDF5; color: #059669; }
          .mock-card-title {
            font-size: 11px;
            font-weight: 600;
            color: #09090B;
            margin-bottom: 2px;
          }
          .mock-card-meta {
            font-size: 10px;
            color: #A1A1AA;
          }
          .mock-card-bar {
            margin-top: 8px;
            height: 3px;
            background: #E4E4E7;
            border-radius: 2px;
            overflow: hidden;
          }
          .mock-card-fill {
            height: 100%;
            border-radius: 2px;
          }

          /* ============================================================
             MIDNIGHT SYSTEM — one dark world carried down from the hero.
             Ink surfaces, indigo-tinted hairlines, Instrument Serif
             headings, Inter body, indigo as the only accent.
             ============================================================ */
          :root {
            color-scheme: dark;
            --pp-ink-0: #07070B;
            --pp-ink-1: #0E0E15;
            --pp-ink-2: #15151F;
            --pp-ink-3: #1C1C29;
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

          html:root { background: var(--pp-ink-0); scrollbar-color: #2A2A3B var(--pp-ink-0); }
          /* html body outranks globals.css's body rule in the same layer */
          html body { background: var(--pp-ink-0); color: var(--pp-text); }
          ::selection { background: rgba(99, 102, 241, 0.45); color: #fff; }
          :focus-visible { outline: 2px solid #818CF8; outline-offset: 3px; border-radius: 8px; }

          /* SECTIONS */
          section { position: relative; }

          .section-inner {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 40px;
          }

          /* Shared heading voice */
          .section-headline, .solution-headline, .feature-copy-headline,
          .social-headline, .pricing-headline, .close-headline,
          .how-headline, .faq-headline,
          .agitate-col-headline, .feature-card-title, .how-step-title {
            font-family: var(--pp-serif);
            font-weight: 400;
            letter-spacing: -0.01em;
            color: var(--pp-text);
            text-wrap: balance;
          }
          .section-headline, .solution-headline, .social-headline,
          .pricing-headline, .how-headline, .faq-headline {
            font-size: clamp(36px, 4.2vw, 56px);
            line-height: 1.04;
          }

          /* Buttons — the hero's two shapes, nothing else */
          .btn-dark, .btn-white {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: var(--pp-accent);
            color: #fff;
            font-size: 15px;
            font-weight: 500;
            padding: 14px 30px;
            border-radius: 999px;
            text-decoration: none;
            box-shadow: 0 12px 32px -12px rgba(79, 70, 229, 0.8);
            transition: background 0.2s ease, box-shadow 0.2s ease;
          }
          .btn-dark { display: flex; width: 100%; }
          .btn-dark:hover, .btn-white:hover { background: var(--pp-accent-hover); box-shadow: 0 16px 40px -12px rgba(93, 85, 240, 0.9); }
          .btn-outline {
            display: flex;
            width: 100%;
            align-items: center;
            justify-content: center;
            background: rgba(129, 140, 248, 0.06);
            color: var(--pp-text);
            font-size: 15px;
            font-weight: 500;
            padding: 14px 30px;
            border-radius: 999px;
            border: 1px solid var(--pp-line-strong);
            text-decoration: none;
            transition: background 0.2s ease, border-color 0.2s ease;
          }
          .btn-outline:hover { background: rgba(129, 140, 248, 0.12); border-color: rgba(199, 210, 254, 0.3); }

          /* PAIN */
          .pain-section { padding: 160px 40px 140px; }
          .pain-inner {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1.05fr 1fr;
            gap: 80px;
            align-items: center;
          }
          .pain-content { text-align: left; }
          .pain-image-wrapper {
            position: relative;
            width: 100%;
            aspect-ratio: 4/5;
            border-radius: 24px;
            overflow: hidden;
            border: 1px solid var(--pp-line);
            box-shadow: 0 40px 90px -30px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.02);
          }
          .pain-image-wrapper::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(7, 7, 11, 0) 55%, rgba(7, 7, 11, 0.55) 100%);
            pointer-events: none;
          }
          .pain-image-wrapper img { width: 100%; height: 100%; object-fit: cover; }
          .section-headline { margin-bottom: 40px; }
          .pain-content .section-headline { font-size: clamp(34px, 3.5vw, 50px); }
          .pain-body p {
            font-size: 17px;
            color: var(--pp-text-2);
            line-height: 1.75;
            margin-bottom: 20px;
            max-width: 62ch;
          }
          .pain-body p:last-child { margin-bottom: 0; }
          .pain-body strong { color: var(--pp-text); font-weight: 500; }

          /* AGITATE */
          .agitate-section { padding: 40px 40px 160px; }
          .agitate-grid {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 48px;
          }
          .agitate-grid > div { border-top: 1px solid var(--pp-line-strong); padding-top: 32px; }
          .agitate-col-headline {
            font-size: 30px;
            line-height: 1.1;
            margin-bottom: 16px;
          }
          .agitate-col-body { font-size: 15px; color: var(--pp-text-2); line-height: 1.75; }

          /* SOLUTION */
          .solution-section {
            padding: 160px 40px;
            overflow: hidden;
            border-top: 1px solid var(--pp-line);
          }
          .solution-section::before {
            content: '';
            position: absolute;
            top: -280px;
            left: 50%;
            width: 1100px;
            height: 640px;
            transform: translateX(-50%);
            background: radial-gradient(ellipse at center, rgba(79, 70, 229, 0.22) 0%, rgba(79, 70, 229, 0.06) 45%, transparent 70%);
            pointer-events: none;
            z-index: 0;
          }
          .solution-inner { position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; }
          .solution-headline { margin-bottom: 28px; max-width: 14ch; }
          .solution-body {
            font-size: 18px;
            color: var(--pp-text-2);
            line-height: 1.75;
            max-width: 64ch;
            margin-bottom: 88px;
          }
          .feature-cards { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 48px; }
          .feature-card { border-top: 1px solid var(--pp-line-strong); padding-top: 32px; }
          .feature-card-icon { width: 32px; height: 32px; margin-bottom: 24px; color: var(--pp-accent-text); }
          .feature-card-title { font-size: 28px; line-height: 1.1; margin-bottom: 12px; }
          .feature-card-body { font-size: 15px; color: var(--pp-text-2); line-height: 1.75; }

          /* HOW IT WORKS */
          .how-section { padding: 160px 40px; border-top: 1px solid var(--pp-line); overflow: hidden; }
          .how-inner { max-width: 1200px; margin: 0 auto; position: relative; }
          .how-headline { margin-bottom: 80px; }
          .how-steps-container { position: relative; }
          .how-connector {
            position: absolute;
            top: 24px;
            left: 48px;
            right: calc(33.33% - 16px);
            height: 1px;
            background: linear-gradient(90deg, rgba(129, 140, 248, 0.6), rgba(129, 140, 248, 0.15));
            z-index: 0;
          }
          .how-steps { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 48px; position: relative; z-index: 1; }
          .how-step-card { position: relative; }
          .how-step-number {
            width: 48px;
            height: 48px;
            border-radius: 999px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: var(--pp-serif);
            font-size: 24px;
            color: var(--pp-text);
            background: var(--pp-ink-0);
            border: 1px solid rgba(129, 140, 248, 0.55);
            box-shadow: 0 0 0 6px var(--pp-ink-0), 0 10px 30px -8px rgba(79, 70, 229, 0.6);
            margin-bottom: 32px;
          }
          .how-step-title { font-size: 30px; line-height: 1.1; margin-bottom: 14px; }
          .how-step-body { font-size: 15px; color: var(--pp-text-2); line-height: 1.75; max-width: 34ch; }

          /* FEATURE DEEP DIVE */
          .features-section { padding: 160px 40px; border-top: 1px solid var(--pp-line); }
          .feature-block {
            max-width: 1200px;
            margin: 0 auto 160px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 96px;
            align-items: center;
          }
          .feature-block:last-child { margin-bottom: 0; }
          .feature-block.reverse { direction: rtl; }
          .feature-block.reverse > * { direction: ltr; }
          .feature-copy-headline { font-size: clamp(30px, 3vw, 42px); line-height: 1.08; margin-bottom: 20px; }
          .feature-copy-body { font-size: 16px; color: var(--pp-text-2); line-height: 1.8; max-width: 60ch; }

          /* PRODUCT SCREENS — dark glass, lit from above */
          .screenshot-wrap { position: relative; }
          .screenshot-placeholder {
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.015) 100%);
            border: 1px solid var(--pp-line);
            border-radius: 22px;
            overflow: hidden;
            box-shadow: 0 50px 100px -40px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.06);
          }
          .screenshot-inner-chrome {
            padding: 14px 18px;
            display: flex;
            align-items: center;
            gap: 14px;
            border-bottom: 1px solid var(--pp-line);
            background: rgba(255, 255, 255, 0.02);
          }
          .browser-dots { display: flex; gap: 6px; }
          .browser-dot { width: 10px; height: 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.14); }
          .browser-url {
            flex: 1;
            font-size: 11px;
            color: var(--pp-text-3);
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid var(--pp-line);
            border-radius: 999px;
            padding: 5px 14px;
          }
          .screenshot-body-content {
            padding: 40px 32px;
            min-height: 420px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
          }
          .screen-glow {
            position: absolute;
            width: 260px;
            height: 260px;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(79, 70, 229, 0.28) 0%, transparent 70%);
            filter: blur(24px);
            pointer-events: none;
            z-index: 0;
          }

          /* Topic browser bento */
          .bento-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; max-width: 360px; z-index: 2; }
          .bento-card {
            background: var(--pp-ink-2);
            border: 1px solid var(--pp-line);
            border-radius: 14px;
            padding: 16px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            position: relative;
            overflow: hidden;
          }
          .bento-card.large {
            grid-column: span 2;
            padding: 22px 24px;
            background: linear-gradient(135deg, rgba(79, 70, 229, 0.22) 0%, var(--pp-ink-2) 70%);
            border-color: rgba(129, 140, 248, 0.25);
          }
          .bento-title { font-size: 11px; font-weight: 600; color: var(--pp-text-2); margin-bottom: 4px; }
          .bento-value { font-size: 26px; font-weight: 600; color: var(--pp-text); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
          .bento-sub { font-size: 10px; color: var(--pp-text-3); margin-top: 4px; }

          /* Weak areas rows */
          .weak-row {
            background: var(--pp-ink-2);
            border: 1px solid var(--pp-line);
            border-radius: 12px;
            padding: 12px 16px;
            display: flex;
            align-items: center;
            gap: 12px;
          }
          .weak-topic { font-size: 12px; font-weight: 600; color: var(--pp-text); }
          .weak-level { font-size: 10px; font-weight: 600; color: var(--pp-text-2); background: rgba(255, 255, 255, 0.06); border: 1px solid var(--pp-line); padding: 2px 6px; border-radius: 6px; }
          .weak-track { flex: 1; height: 6px; background: rgba(255, 255, 255, 0.06); border-radius: 3px; overflow: hidden; }

          /* Worked solution demo */
          .demo-card {
            background: var(--pp-ink-2);
            border: 1px solid var(--pp-line);
            border-radius: 14px;
            padding: 20px;
            box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.8);
            position: relative;
          }
          .demo-chip { font-size: 11px; font-weight: 600; color: var(--pp-text); background: rgba(255, 255, 255, 0.07); padding: 4px 8px; border-radius: 6px; }
          .demo-marks { font-size: 11px; color: var(--pp-text-3); font-weight: 500; }
          .demo-question { font-size: 12.5px; color: var(--pp-text); line-height: 1.6; margin: 12px 0 16px; font-weight: 500; }
          .demo-math { font-family: var(--pp-serif); font-style: italic; font-size: 15px; }
          .demo-solution {
            background: var(--pp-ink-2);
            border: 1px solid rgba(52, 211, 153, 0.28);
            border-radius: 14px;
            padding: 20px;
            position: relative;
            margin-top: 12px;
          }
          .demo-step { font-size: 11px; font-weight: 700; color: #34D399; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }
          .demo-working {
            font-family: var(--pp-serif);
            font-style: italic;
            font-size: 15px;
            color: var(--pp-text);
            line-height: 1.6;
            background: rgba(255, 255, 255, 0.04);
            padding: 12px;
            border-radius: 8px;
            border: 1px solid var(--pp-line);
            text-align: center;
          }

          /* Isaac chat panel */
          .isaac-panel {
            width: 100%;
            max-width: 420px;
            background: var(--pp-ink-1);
            border-radius: 22px;
            border: 1px solid var(--pp-line);
            overflow: hidden;
            position: relative;
            z-index: 1;
          }
          .isaac-header {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px 20px;
            border-bottom: 1px solid var(--pp-line);
            background: rgba(255, 255, 255, 0.02);
          }
          .isaac-header-name { font-size: 13px; font-weight: 600; color: var(--pp-text); }
          .isaac-header-status { font-size: 11px; color: var(--pp-text-3); }
          .isaac-body { padding: 20px; display: flex; flex-direction: column; gap: 12px; min-height: 340px; }
          .isaac-user-msg {
            align-self: flex-end;
            background: var(--pp-accent);
            color: #fff;
            font-size: 13px;
            line-height: 1.6;
            padding: 10px 14px;
            border-radius: 14px 14px 4px 14px;
            max-width: 85%;
          }
          .isaac-bot-msg {
            align-self: flex-start;
            background: var(--pp-ink-3);
            color: var(--pp-text);
            font-size: 13px;
            line-height: 1.65;
            padding: 12px 14px;
            border-radius: 14px 14px 14px 4px;
            max-width: 90%;
            border: 1px solid var(--pp-line);
          }
          .isaac-bot-msg strong { font-weight: 600; }
          .language-pills-wrap { padding: 0 20px 18px; }
          .language-pills-label { font-size: 11px; color: var(--pp-text-3); margin-bottom: 8px; }
          .language-pills { display: flex; flex-wrap: wrap; gap: 6px; }
          .language-pill {
            font-size: 11px;
            color: var(--pp-text-2);
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid var(--pp-line);
            padding: 3px 10px;
            border-radius: 999px;
            white-space: nowrap;
          }

          /* Build your own paper */
          .byop-card {
            width: 100%;
            max-width: 360px;
            background: var(--pp-ink-1);
            border: 1px solid var(--pp-line);
            border-radius: 18px;
            padding: 20px;
            box-shadow: 0 30px 60px -24px rgba(0, 0, 0, 0.9);
            z-index: 2;
          }
          .byop-head { font-size: 12px; font-weight: 600; color: var(--pp-text-2); margin-bottom: 14px; }
          .byop-row {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 11px 12px;
            border-radius: 12px;
            border: 1px solid var(--pp-line);
            margin-bottom: 8px;
            background: var(--pp-ink-2);
          }
          .byop-row.checked { border-color: rgba(129, 140, 248, 0.45); background: linear-gradient(135deg, rgba(79, 70, 229, 0.2), var(--pp-ink-2)); }
          .byop-check {
            width: 18px; height: 18px; border-radius: 6px; flex-shrink: 0;
            border: 1.5px solid rgba(255, 255, 255, 0.22);
            display: flex; align-items: center; justify-content: center; color: #fff;
          }
          .byop-row.checked .byop-check { background: var(--pp-accent); border-color: var(--pp-accent); }
          .byop-topic { flex: 1; font-size: 13px; font-weight: 600; color: var(--pp-text); }
          .byop-count { font-size: 11px; color: var(--pp-text-3); font-weight: 500; font-variant-numeric: tabular-nums; }
          .byop-bar {
            margin-top: 14px;
            background: var(--pp-accent);
            color: #fff;
            border-radius: 999px;
            padding: 12px 18px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 13px;
            font-weight: 600;
          }
          .byop-bar-meta { font-size: 11px; color: rgba(255, 255, 255, 0.75); font-weight: 500; }

          /* SOCIAL PROOF */
          .social-section { padding: 160px 40px; border-top: 1px solid var(--pp-line); }
          .social-inner { max-width: 1200px; margin: 0 auto; }
          .social-headline { margin-bottom: 64px; max-width: 18ch; }
          .social-content { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 48px; align-items: stretch; }
          .social-image-wrapper {
            position: relative;
            min-height: 520px;
            border-radius: 24px;
            overflow: hidden;
            border: 1px solid var(--pp-line);
          }
          .social-image-wrapper img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: saturate(0.85) brightness(0.8); }
          .social-image-wrapper::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(7, 7, 11, 0.05) 30%, rgba(7, 7, 11, 0.7) 100%), linear-gradient(135deg, rgba(79, 70, 229, 0.18), transparent 60%);
          }
          .testimonials-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
          .testimonial-card {
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.015));
            border: 1px solid var(--pp-line);
            border-radius: 20px;
            padding: 28px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 24px;
          }
          .testimonial-text { font-family: var(--pp-serif); font-size: 21px; line-height: 1.3; color: var(--pp-text); }
          .testimonial-author { font-size: 13px; color: var(--pp-text-3); }
          .testimonial-author strong { color: var(--pp-text-2); font-weight: 500; }

          /* PRICING */
          .pricing-section { padding: 160px 40px; border-top: 1px solid var(--pp-line); overflow: hidden; }
          .pricing-section::before {
            content: '';
            position: absolute;
            bottom: -320px;
            left: 50%;
            width: 1000px;
            height: 700px;
            transform: translateX(-50%);
            background: radial-gradient(ellipse at center, rgba(79, 70, 229, 0.2) 0%, transparent 65%);
            pointer-events: none;
          }
          .pricing-inner { max-width: 880px; margin: 0 auto; text-align: center; position: relative; z-index: 1; }
          .pricing-headline { margin-bottom: 64px; }
          .pricing-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; text-align: left; margin-bottom: 32px; }
          .pricing-card {
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.015));
            border: 1px solid var(--pp-line);
            border-radius: 24px;
            padding: 36px;
            display: flex;
            flex-direction: column;
          }
          .pricing-card.recommended {
            border-color: rgba(129, 140, 248, 0.5);
            background: linear-gradient(180deg, rgba(79, 70, 229, 0.16), rgba(255, 255, 255, 0.02));
            box-shadow: 0 40px 90px -40px rgba(79, 70, 229, 0.7);
          }
          .pricing-card > div:last-child { margin-top: auto; }
          .pricing-recommended-badge {
            align-self: flex-start;
            font-size: 11px;
            font-weight: 600;
            background: rgba(129, 140, 248, 0.16);
            color: var(--pp-accent-text);
            border: 1px solid rgba(129, 140, 248, 0.35);
            padding: 4px 12px;
            border-radius: 999px;
            margin-bottom: 20px;
          }
          .pricing-plan-name { font-size: 15px; font-weight: 600; color: var(--pp-text); margin-bottom: 8px; }
          .pricing-price {
            font-family: var(--pp-serif);
            font-size: 60px;
            line-height: 1;
            color: var(--pp-text);
            margin-bottom: 10px;
            font-variant-numeric: lining-nums;
          }
          .pricing-price span { font-family: 'Inter', sans-serif; font-size: 15px; color: var(--pp-text-3); }
          .pricing-descriptor { font-size: 14px; color: var(--pp-text-2); margin-bottom: 28px; line-height: 1.5; }
          .pricing-divider { border: none; border-top: 1px solid var(--pp-line); margin-bottom: 24px; }
          .pricing-features { list-style: none; margin-bottom: 32px; }
          .pricing-features li {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            font-size: 14px;
            color: var(--pp-text-2);
            margin-bottom: 12px;
            line-height: 1.5;
          }
          .pricing-features li svg { flex-shrink: 0; margin-top: 2px; color: var(--pp-accent-text); }
          .pricing-fine-print { font-size: 13px; color: var(--pp-text-3); max-width: 480px; margin: 0 auto; line-height: 1.6; }

          /* EMOTIONAL CLOSE */
          .close-section { padding: 180px 40px; text-align: center; overflow: hidden; border-top: 1px solid var(--pp-line); }
          .close-inner { position: relative; z-index: 2; max-width: 720px; margin: 0 auto; }
          .close-headline { font-size: clamp(40px, 5vw, 68px); line-height: 1.02; margin-bottom: 28px; }
          .close-body { font-size: 18px; color: var(--pp-text-2); line-height: 1.75; margin: 0 auto 44px; max-width: 54ch; }
          .close-micro { font-size: 13px; color: var(--pp-text-3); margin-top: 16px; }

          /* FAQ */
          .faq-section { padding: 160px 40px; border-top: 1px solid var(--pp-line); }
          .faq-inner { max-width: 820px; margin: 0 auto; }
          .faq-headline { margin-bottom: 16px; text-align: center; }
          .faq-sub { font-size: 16px; color: var(--pp-text-2); text-align: center; margin-bottom: 56px; }
          .faq-list { display: flex; flex-direction: column; }
          .faq-item { border-top: 1px solid var(--pp-line); }
          .faq-item:last-child { border-bottom: 1px solid var(--pp-line); }
          .faq-q {
            width: 100%;
            text-align: left;
            background: none;
            border: none;
            cursor: pointer;
            padding: 26px 8px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
            font-size: 18px;
            font-weight: 500;
            color: var(--pp-text);
            font-family: inherit;
            line-height: 1.4;
            transition: color 0.15s;
          }
          .faq-q:hover { color: var(--pp-accent-text); }
          .faq-icon { flex-shrink: 0; width: 20px; height: 20px; color: var(--pp-text-3); transition: transform 0.25s ease, color 0.25s ease; }
          .faq-item.open .faq-icon { transform: rotate(45deg); color: var(--pp-accent-text); }
          .faq-a { overflow: hidden; }
          .faq-a-inner { padding: 0 8px 28px; font-size: 16px; color: var(--pp-text-2); line-height: 1.75; max-width: 68ch; }
          .faq-a-inner a, .faq-foot a { color: var(--pp-accent-text); text-decoration: underline; text-underline-offset: 3px; text-decoration-color: rgba(165, 180, 252, 0.4); }
          .faq-foot { text-align: center; margin-top: 56px; font-size: 15px; color: var(--pp-text-2); }
          .faq-foot a { font-weight: 500; }

          /* FOOTER (home only — sub-pages keep SITE_CSS) */
          .footer { background: var(--pp-ink-0); border-top: 1px solid var(--pp-line); padding: 48px 40px; }
          .footer-inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; }
          .footer-logo { font-size: 15px; font-weight: 600; color: var(--pp-text); text-decoration: none; letter-spacing: -0.02em; }
          .footer-links { display: flex; gap: 28px; list-style: none; flex-wrap: wrap; }
          .footer-links a { font-size: 13px; color: var(--pp-text-3); text-decoration: none; transition: color 0.15s; }
          .footer-links a:hover { color: var(--pp-text); }
          .footer-copy { font-size: 12px; color: var(--pp-text-3); }

          /* REDUCED MOTION */
          @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
              animation-duration: 0.001ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.001ms !important;
              scroll-behavior: auto !important;
            }
          }

          /* MOBILE */
          @media (max-width: 900px) {
            .pain-section { padding: 96px 20px 80px; }
            .pain-inner { grid-template-columns: 1fr; gap: 48px; }
            .pain-image-wrapper { aspect-ratio: 4/3; }

            .agitate-section { padding: 16px 20px 96px; }
            .agitate-grid { grid-template-columns: 1fr; gap: 40px; }

            .solution-section, .how-section, .features-section,
            .social-section, .pricing-section, .faq-section { padding: 96px 20px; }
            .feature-cards { grid-template-columns: 1fr; gap: 40px; }
            .solution-body { margin-bottom: 56px; }

            .how-headline { margin-bottom: 56px; }
            .how-steps { grid-template-columns: 1fr; gap: 48px; }
            .how-connector { top: 24px; bottom: 24px; left: 24px; right: auto; width: 1px; height: auto; background: linear-gradient(180deg, rgba(129, 140, 248, 0.6), rgba(129, 140, 248, 0.1)); }
            .how-step-card { padding-left: 80px; }
            .how-step-number { position: absolute; left: 0; top: -6px; margin-bottom: 0; }

            .feature-block { grid-template-columns: 1fr; gap: 40px; margin-bottom: 96px; }
            .feature-block.reverse { direction: ltr; }
            .screenshot-body-content { padding: 32px 20px; min-height: 340px; }

            .social-content { grid-template-columns: 1fr; }
            .social-image-wrapper { min-height: 300px; }
            .testimonials-grid { grid-template-columns: 1fr; }

            .pricing-cards { grid-template-columns: 1fr; }
            .pricing-card { padding: 28px; }

            .close-section { padding: 120px 20px; }
            .btn-white { width: 100%; }

            .faq-q { font-size: 16px; padding: 22px 4px; }

            .isaac-panel { max-width: 100%; }
            .isaac-body { min-height: 280px; }

            .footer { padding: 32px 20px; }
            .footer-inner { flex-direction: column; align-items: flex-start; gap: 16px; }
            .footer-links { gap: 16px; }
          }


          /* ============================================================
             PAPER CHAPTERS — warm exam-paper sheets that rise over the
             night. Same type and accent; ink instead of light.
             ============================================================ */
          .chapter-paper {
            --pp-paper: #F3F0E8;
            --pp-paper-2: #FBF9F4;
            --pp-ink: #0B0B12;
            --pp-ink-2: #3E3E4C;
            --pp-ink-3: #66667A;
            --pp-rule: rgba(11, 11, 18, 0.10);
            --pp-rule-strong: rgba(11, 11, 18, 0.16);
            position: relative;
            z-index: 2;
            background: var(--pp-paper);
            color: var(--pp-ink);
            border-radius: 48px;
            overflow: hidden;
            transform-origin: 50% 0%;
            box-shadow: 0 -40px 120px -40px rgba(79, 70, 229, 0.35);
          }
          /* faint ruled lines + grain: it is, after all, paper */
          .chapter-paper::before {
            content: '';
            position: absolute;
            inset: 0;
            background-image:
              repeating-linear-gradient(180deg, transparent 0, transparent 39px, rgba(67, 56, 202, 0.045) 39px, rgba(67, 56, 202, 0.045) 40px),
              url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
            pointer-events: none;
            z-index: 0;
          }
          .chapter-paper > section { position: relative; z-index: 1; border-top: none; }
          .chapter-paper > section + section { border-top: 1px solid var(--pp-rule); }
          .chapter-paper ::selection { background: rgba(79, 70, 229, 0.22); color: var(--pp-ink); }

          .chapter-paper .solution-headline, .chapter-paper .how-headline,
          .chapter-paper .social-headline, .chapter-paper .pricing-headline,
          .chapter-paper .feature-card-title, .chapter-paper .how-step-title,
          .chapter-paper .testimonial-text, .chapter-paper .pricing-plan-name,
          .chapter-paper .pricing-price { color: var(--pp-ink); }
          .chapter-paper .solution-body, .chapter-paper .feature-card-body,
          .chapter-paper .how-step-body, .chapter-paper .pricing-descriptor,
          .chapter-paper .pricing-features li { color: var(--pp-ink-2); }
          .chapter-paper .testimonial-author, .chapter-paper .pricing-fine-print,
          .chapter-paper .pricing-price span { color: var(--pp-ink-3); }
          .chapter-paper .testimonial-author strong { color: var(--pp-ink); }

          .chapter-paper .solution-section::before { display: none; }
          .chapter-paper .feature-card { border-top-color: var(--pp-ink); }
          .chapter-paper .feature-card-icon { color: #4338CA; }

          .chapter-paper .how-connector { background: linear-gradient(90deg, #4338CA, rgba(67, 56, 202, 0.15)); }
          .chapter-paper .how-step-number {
            color: #fff;
            background: var(--pp-ink);
            border-color: var(--pp-ink);
            box-shadow: 0 0 0 6px var(--pp-paper), 0 12px 24px -10px rgba(11, 11, 18, 0.5);
          }

          .chapter-paper .social-image-wrapper { border-color: var(--pp-rule); box-shadow: 0 40px 80px -40px rgba(11, 11, 18, 0.45); }
          .chapter-paper .social-image-wrapper img { filter: none; }
          .chapter-paper .social-image-wrapper::after { background: linear-gradient(180deg, transparent 55%, rgba(11, 11, 18, 0.35) 100%); }
          .chapter-paper .testimonial-card {
            background: var(--pp-paper-2);
            border-color: var(--pp-rule);
            box-shadow: 0 1px 0 rgba(255, 255, 255, 0.8) inset, 0 18px 40px -28px rgba(11, 11, 18, 0.35);
          }

          .chapter-paper .pricing-section::before { display: none; }
          .chapter-paper .pricing-card {
            background: var(--pp-paper-2);
            border-color: var(--pp-rule-strong);
            box-shadow: 0 24px 50px -36px rgba(11, 11, 18, 0.4);
          }
          .chapter-paper .pricing-divider { border-top-color: var(--pp-rule); }
          .chapter-paper .pricing-features li svg { color: #4338CA; }
          .chapter-paper .btn-outline { background: transparent; color: var(--pp-ink); border-color: var(--pp-ink); }
          .chapter-paper .btn-outline:hover { background: var(--pp-ink); color: #fff; }
          /* the recommended plan is a piece of the night, set on paper */
          .chapter-paper .pricing-card.recommended {
            background: radial-gradient(120% 80% at 50% 0%, rgba(79, 70, 229, 0.45) 0%, rgba(79, 70, 229, 0) 60%), #0B0B14;
            border-color: rgba(129, 140, 248, 0.45);
            box-shadow: 0 50px 90px -40px rgba(49, 46, 129, 0.75);
          }
          .chapter-paper .pricing-card.recommended .pricing-plan-name,
          .chapter-paper .pricing-card.recommended .pricing-price { color: #F2F2F7; }
          .chapter-paper .pricing-card.recommended .pricing-descriptor,
          .chapter-paper .pricing-card.recommended .pricing-features li { color: #C4C4D4; }
          .chapter-paper .pricing-card.recommended .pricing-price span { color: #9A9AAE; }
          .chapter-paper .pricing-card.recommended .pricing-divider { border-top-color: rgba(199, 210, 254, 0.14); }
          .chapter-paper .pricing-card.recommended .pricing-features li svg { color: #A5B4FC; }

          .chapter-night { position: relative; z-index: 1; }
          .chapter-night + .chapter-paper, .chapter-paper + .chapter-night { margin-top: -48px; }
          .chapter-paper + .chapter-night > section:first-child { padding-top: 208px; border-top: none; }
          .chapter-night + .chapter-paper > section:first-child { padding-top: 160px; }

          @media (max-width: 900px) {
            .chapter-paper { border-radius: 28px; }
            .chapter-night + .chapter-paper, .chapter-paper + .chapter-night { margin-top: -28px; }
            .chapter-paper + .chapter-night > section:first-child { padding-top: 124px; }
            .chapter-night + .chapter-paper > section:first-child { padding-top: 96px; }
          }

          ${TOUR_CSS}
          .tour-section { padding: 120px 40px 80px; }
          @media (max-width: 900px) { .tour-section { padding: 96px 20px; } }

          /* LIQUID GLASS — tinted with the site's indigo accent */
          .liquid-glass {
            background: rgba(129, 140, 248, 0.07);
            background-blend-mode: luminosity;
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            border: none;
            box-shadow: inset 0 1px 1px rgba(199, 210, 254, 0.15);
            position: relative;
            overflow: hidden;
          }
          .liquid-glass::before {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: inherit;
            padding: 1.4px;
            background: linear-gradient(180deg, rgba(224,231,255,0.5) 0%, rgba(199,210,254,0.15) 20%, rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%, rgba(199,210,254,0.15) 80%, rgba(224,231,255,0.5) 100%);
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            pointer-events: none;
          }

          } /* end @layer base */
        `}} />
      </Head>

      {/* SECTION 1 — HERO (cinematic video, includes its own glass nav) */}
      <CinematicHero />


      <div className="chapter-night">
      {/* SECTION 2 — PAIN */}
      <section className="pain-section" id="pain">
        <motion.div
          className="pain-inner"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="pain-content">
            <motion.h2 variants={itemVariant} className="section-headline">You've put in the hours.<br />So why doesn't it feel like enough?</motion.h2>
            <motion.div variants={itemVariant} className="pain-body">
              <p><strong>Re-reading your notes feels productive. It isn't.</strong> The only thing that builds exam skill in maths is sitting with a real question, attempting it cold, checking where your reasoning broke down, and doing it again. That's it.</p>
              <p>You've been to every class. You've got the notes. You can follow a worked example line by line. But in the exam, when the integration question is set up slightly differently — or the Extension 1 proof goes in a direction you didn't expect — your mind goes blank.</p>
              <p><strong>That's not a you problem. That's a practice problem.</strong></p>
              <p>The students scoring in the top bands aren't smarter. They haven't found some secret shortcut. They've just done more real questions, under real conditions — and they know exactly which topics to target.</p>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariant} className="pain-image-wrapper" style={{ y: painImageY }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/student.jpeg" alt="HSC student studying late at night, exhausted over maths exam papers" />
          </motion.div>
        </motion.div>
      </section >

      {/* SECTION 3 — AGITATE */}
      < section className="agitate-section" >
        <motion.div
          className="agitate-grid"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={containerVariant}>
            <motion.h3 variants={itemVariant} className="agitate-col-headline">Re-reading your solutions isn't maths practice.</motion.h3>
            <motion.p variants={itemVariant} className="agitate-col-body">Following someone else's working feels like understanding. It isn't. You won't know if you can actually do a proof or a differentiation question until you close the notes and try.</motion.p>
          </motion.div>
          <motion.div variants={containerVariant}>
            <motion.h3 variants={itemVariant} className="agitate-col-headline">Random questions don't fix weak topics.</motion.h3>
            <motion.p variants={itemVariant} className="agitate-col-body">If Integration by substitution keeps costing you marks, doing a mix of random questions won't fix it. You need to drill that topic — across Advanced, Extension 1, and Extension 2 papers — until it's solid.</motion.p>
          </motion.div>
          <motion.div variants={containerVariant}>
            <motion.h3 variants={itemVariant} className="agitate-col-headline">You can't cram maths.</motion.h3>
            <motion.p variants={itemVariant} className="agitate-col-body">Complex Numbers, Proof by Induction, Volumes of Revolution — these topics take time to click. Students who improve don't do more the week before trials. They started earlier and practised more deliberately.</motion.p>
          </motion.div>
        </motion.div>
      </section>

      </div>

      <PaperChapter>
      {/* SECTION 4 — SOLUTION (paper) */}
      <section className="solution-section" id="how-it-works">
        <motion.div
          className="solution-inner"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariant}>
            <h2 className="solution-headline">Stop reviewing. Start doing.</h2>
            <p className="solution-body">
              PracticePapers.io is built around one idea: the best way to prepare for HSC Mathematics is to do HSC-quality questions — across Standard, Advanced, Extension 1, and Extension 2 — attempt them properly, check your answers against complete worked solutions, and track exactly which topics keep tripping you up. Not passive review. Not highlighting notes at midnight. Deliberate, targeted maths practice — with the feedback loop that actually makes it stick before your exam.
            </p>
          </motion.div>
          <motion.div className="feature-cards" variants={containerVariant}>
            <motion.div variants={itemVariant} className="feature-card">
              <svg className="feature-card-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="4" width="24" height="28" rx="3" />
                <line x1="11" y1="12" x2="25" y2="12" />
                <line x1="11" y1="17" x2="25" y2="17" />
                <line x1="11" y1="22" x2="19" y2="22" />
              </svg>
              <div className="feature-card-title">Real HSC-style papers</div>
              <p className="feature-card-body">Past-paper-quality questions across all levels — Standard, Advanced, Extension 1, Extension 2. Formatted exactly like the real exam.</p>
            </motion.div>
            <motion.div variants={itemVariant} className="feature-card">
              <svg className="feature-card-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="10" cy="10" r="3" />
                <circle cx="26" cy="10" r="3" />
                <circle cx="10" cy="26" r="3" />
                <circle cx="26" cy="26" r="3" />
                <line x1="13" y1="10" x2="23" y2="10" />
                <line x1="10" y1="13" x2="10" y2="23" />
                <line x1="13" y1="26" x2="23" y2="26" />
              </svg>
              <div className="feature-card-title">Worked solutions, step by step</div>
              <p className="feature-card-body">Every question has a complete worked solution. Not just the answer — the method, the reasoning, and how to structure your response for full marks.</p>
            </motion.div>
            <motion.div variants={itemVariant} className="feature-card">
              <svg className="feature-card-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="18" r="12" />
                <circle cx="18" cy="18" r="5" />
                <line x1="18" y1="4" x2="18" y2="8" />
                <line x1="18" y1="28" x2="18" y2="32" />
                <line x1="4" y1="18" x2="8" y2="18" />
                <line x1="28" y1="18" x2="32" y2="18" />
              </svg>
              <div className="feature-card-title">Practice by topic</div>
              <p className="feature-card-body">Choose a topic — Integration, Probability, Vectors — and drill questions from across all papers. Focused practice, not random noise.</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 4.5 — HOW IT WORKS */}
      <section className="how-section">
        <motion.div
          className="how-inner"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariant} className="how-headline">How it works</motion.h2>

          <div className="how-steps-container">
            <motion.div 
              className="how-connector"
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{ transformOrigin: "left" }}
            />
            
            <motion.div className="how-steps" variants={containerVariant}>
              {/* Step 1 */}
              <motion.div variants={itemVariant} className="how-step-card">
                <div className="how-step-number">1</div>
                <h3 className="how-step-title">Pick a topic or paper</h3>
                <p className="how-step-body">Choose a full practice paper or drill a specific topic — Integration, Vectors, Probability, whatever's costing you marks.</p>
              </motion.div>

              {/* Step 2 */}
              <motion.div variants={itemVariant} className="how-step-card">
                <div className="how-step-number">2</div>
                <h3 className="how-step-title">Attempt questions cold</h3>
                <p className="how-step-body">No peeking. Try each question properly, then mark yourself. Solutions stay hidden until you're ready.</p>
              </motion.div>

              {/* Step 3 */}
              <motion.div variants={itemVariant} className="how-step-card">
                <div className="how-step-number">3</div>
                <h3 className="how-step-title">Pinpoint your knowledge gaps</h3>
                <p className="how-step-body">Your results feed into a tracker that shows exactly which topics you keep dropping marks on — so your next session targets what matters.</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      </PaperChapter>

      <div className="chapter-night">
      {/* SECTION 5 — PRODUCT TOUR (real app, lit screen in the night) */}
      <section className="features-section tour-section" id="features">
        <ProductTour
          chapters={[
            {
              title: 'Every topic. Every paper. One place.',
              body: <p>Browse by course — Standard, Advanced, Extension 1, Extension 2 — then drill into any topic. Integration. Proof by Induction. Binomial Probability. Volumes of Revolution. Each topic shows exactly how many questions are in the bank across all past papers, so you always know what&apos;s left to practise.</p>,
            },
            {
              title: 'See the question first. Attempt it. Then check your work.',
              body: <p>Solutions are hidden until you ask. Because in HSC Maths, it&apos;s never just about the answer — it&apos;s about method marks, correct notation, and how you structure your working. Every solution shows you exactly how to set it out for full marks, not just what x equals.</p>,
            },
            {
              title: 'It knows where you keep going wrong.',
              body: <p>After you mark your answers, PracticePapers tracks your performance by topic — across every course level. If you&apos;re consistently dropping marks on Extension 1 Trigonometric Equations or Advanced Probability, that rises to the top. Your next session targets exactly what&apos;s costing you marks. Not a generic maths revision schedule — yours.</p>,
            },
            {
              title: "A maths tutor who's awake at 11pm the night before your exam.",
              body: (
                <>
                  <p>Stuck on a question? Tap &quot;Ask Isaac&quot; next to any solution step. He&apos;ll break it down — why the method works, what the marker looks for, where students typically slip up.</p>
                  <p style={{ marginTop: 16 }}>Isaac isn&apos;t a chatbot that gives you the answer. He explains the reasoning behind each step, flags common HSC traps, and tells you exactly how to set out your working for full marks.</p>
                  <p style={{ marginTop: 16 }}>And if English isn&apos;t your first language, Isaac explains in yours — Arabic, Chinese, Hindi, Vietnamese, and eight other languages.</p>
                </>
              ),
            },
            {
              title: 'Your weak spots. One focused paper.',
              body: <p>Tick the topics you want to drill — say Integration, Trigonometry, and Vectors — and PracticePapers generates a custom paper pulling questions from across every past paper. Instead of sitting a whole exam to practise three topics, you sit one paper built entirely around what&apos;s actually costing you marks. Use it the night before a trial to hammer exactly what you&apos;re shaky on.</p>,
            },
          ]}
        />
      </section>

      </div>

      <PaperChapter>
      {/* SECTION 6 — SOCIAL PROOF */}
      <section className="social-section">
        <motion.div
          className="social-inner"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariant} className="social-headline">From students who were exactly where you are</motion.h2>

          <div className="social-content">
            <motion.div variants={itemVariant} className="social-image-wrapper">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pp-students.jpg" alt="Students studying together in a classroom" />
            </motion.div>

            <motion.div variants={containerVariant} className="testimonials-grid">
              <motion.div variants={itemVariant} whileHover={{ y: -6, boxShadow: '0 12px 32px -8px rgba(0,0,0,0.08)' }} className="testimonial-card">
                <p className="testimonial-text">"genuinely the most useful thing I've found for ext 2. doing questions by topic before trials changed everything."</p>
                <div className="testimonial-author"><strong>Anika S.</strong> — Mathematics Extension 2</div>
              </motion.div>
              <motion.div variants={itemVariant} whileHover={{ y: -6, boxShadow: '0 12px 32px -8px rgba(0,0,0,0.08)' }} className="testimonial-card">
                <p className="testimonial-text">"I used to just re-read my notes for hours and wonder why I kept making the same mistakes. The weak areas feature literally showed me what I was doing. Kind of confronting but also exactly what I needed."</p>
                <div className="testimonial-author"><strong>James T.</strong> — Mathematics Advanced</div>
              </motion.div>
              <motion.div variants={itemVariant} whileHover={{ y: -6, boxShadow: '0 12px 32px -8px rgba(0,0,0,0.08)' }} className="testimonial-card">
                <p className="testimonial-text">"the solutions are actually good. like proper worked solutions not just 'x = 4'. i finally understand why the method works, not just what to write."</p>
                <div className="testimonial-author"><strong>Priya M.</strong> — Mathematics Extension 1</div>
              </motion.div>
              <motion.div variants={itemVariant} whileHover={{ y: -6, boxShadow: '0 12px 32px -8px rgba(0,0,0,0.08)' }} className="testimonial-card">
                <p className="testimonial-text">"i asked isaac to explain integration by parts in vietnamese for my mum so she'd stop asking what i'm even studying. he actually did it. properly."</p>
                <div className="testimonial-author"><strong>Sarah L.</strong> — Mathematics Advanced</div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 7 — PRICING */}
      <section className="pricing-section" id="pricing">
        <motion.div
          className="pricing-inner"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariant} className="pricing-headline">Simple pricing. No surprises.</motion.h2>
          <motion.div variants={containerVariant} className="pricing-cards">

            {/* Essential */}
            <motion.div variants={itemVariant} whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)" }} className="pricing-card">
              <div className="pricing-plan-name">Essential</div>
              <div className="pricing-price">$12 <span>/ month</span></div>
              <p className="pricing-descriptor">Everything you need to practise properly.</p>
              <hr className="pricing-divider" />
              <ul className="pricing-features">
                {[
                  'Unlimited access to all practice papers',
                  'Full worked solutions for every question',
                  'Practice by topic — all subjects',
                  'Weak areas tracking',
                  'Self-marking tools',
                ].map((f) => (
                  <li key={f}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7.5" stroke="currentColor" strokeWidth="1" />
                      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link href="/beta" className="btn-outline">Join the beta</Link>
              </motion.div>
            </motion.div>

            {/* Smart */}
            <motion.div variants={itemVariant} whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.15)" }} className="pricing-card recommended">
              <div className="pricing-recommended-badge">Recommended</div>
              <div className="pricing-plan-name">Smart</div>
              <div className="pricing-price">$22 <span>/ month</span></div>
              <p className="pricing-descriptor">For students chasing Band 6 — and who mean it.</p>
              <hr className="pricing-divider" />
              <ul className="pricing-features">
                {[
                  'Everything in Essential',
                  'AI-powered question explanations',
                  'Step-by-step AI tutor on any solution',
                ].map((f) => (
                  <li key={f}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="8" r="7.5" stroke="currentColor" strokeWidth="1" />
                      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link href="/beta" className="btn-dark">Join the beta</Link>
              </motion.div>
            </motion.div>

          </motion.div>
          <motion.p variants={itemVariant} className="pricing-fine-print">Pricing applies after the beta period. Beta access is free with no credit card required.</motion.p>
        </motion.div>
      </section>

      </PaperChapter>

      <div className="chapter-night">
      {/* SECTION 8 — EMOTIONAL CLOSE */}
      <section className="close-section">
        {/* Exam hall background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/examhall.jpeg"
          alt=""
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.32, filter: 'saturate(0.6)', zIndex: 0 }}
        />
        {/* Dark overlay so text stays readable */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(to bottom, #07070B 0%, rgba(7,7,11,0.55) 22%, rgba(7,7,11,0.6) 70%, #07070B 100%), linear-gradient(to top, rgba(49,46,129,0.25), transparent 60%)' }} />
        <motion.div
          style={{
            position: 'absolute', inset: 0, zIndex: 0,
            background: 'radial-gradient(ellipse at 50% 60%, rgba(99,102,241,0.15) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
          animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="close-inner"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={itemVariant} className="close-headline">Be one of the first students to use it.</motion.h2>
          <motion.p variants={itemVariant} className="close-body">We're opening PracticePapers.io to HSC students before the full launch. You'll get free access to every feature — and your feedback shapes what we build next.</motion.p>
          <motion.div variants={itemVariant}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'inline-block' }}>
              <Link href="/beta" className="btn-white">Join the beta — it's free</Link>
            </motion.div>
            <p className="close-micro">No credit card. No catch.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 8.5 — FAQ */}
      <section className="faq-section" id="faq">
        <motion.div
          className="faq-inner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="faq-headline">Questions, answered</h2>
          <p className="faq-sub">Everything students and parents ask before getting started.</p>
          <FaqAccordion />
          <p className="faq-foot">Still wondering something? <Link href="/beta">Join the beta</Link> — it&apos;s free, and you can try everything yourself.</p>
        </motion.div>
      </section>

      {/* SECTION 9 — FOOTER */}
      <SiteFooter />
      </div>

    </>
  );
}
