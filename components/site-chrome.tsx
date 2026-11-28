"use client";

import React, { useEffect, useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion, useScroll, useTransform, useInView, useMotionValue, animate, type Variants } from 'motion/react';

export const SITE_URL = 'https://practicepapers.io';
export const SITE_NAME = 'PracticePapers.io';
export const CURRENT_YEAR = new Date().getFullYear();

/* ------------------------------------------------------------------ */
/*  SHARED MOTION VARIANTS (match the home page's reveal feel)         */
/* ------------------------------------------------------------------ */

export const containerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

export const itemVariant: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(5px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: 'spring', bounce: 0, duration: 0.8 } },
};

/* ------------------------------------------------------------------ */
/*  COUNT-UP (animated stat, identical to the home page)              */
/* ------------------------------------------------------------------ */

export function CountUp({ to, suffix = '', prefix = '' }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionVal, to, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = prefix + Math.round(v) + suffix;
      },
    });
    return controls.stop;
  }, [inView, motionVal, to, suffix, prefix]);
  return <span ref={ref}>{prefix}0{suffix}</span>;
}

/* ------------------------------------------------------------------ */
/*  BROWSER FRAME (glassmorphic product-shot chrome, like home)       */
/* ------------------------------------------------------------------ */

export function BrowserFrame({ url, children, glow, style }: { url: string; children: React.ReactNode; glow?: string; style?: React.CSSProperties }) {
  return (
    <div className="screenshot-wrap" style={style}>
      <div className="screenshot-placeholder">
        <div className="screenshot-inner-chrome">
          <div className="browser-dots">
            <div className="browser-dot dot-red" />
            <div className="browser-dot dot-yellow" />
            <div className="browser-dot dot-green" />
          </div>
          <div className="browser-url">{url}</div>
        </div>
        <div className="screenshot-body-content">
          {glow && <div className="glow-blob" style={{ width: 240, height: 240, background: glow, top: '-40px', right: '-40px' }} />}
          {children}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SEO HEAD                                                           */
/* ------------------------------------------------------------------ */

type JsonLd = Record<string, unknown>;

interface SeoProps {
  title: string;
  description: string;
  /** Path beginning with "/" — used to build the canonical + og:url. */
  path: string;
  image?: string;
  /** Defaults to "website". Use "article" for blog-style pages. */
  type?: string;
  keywords?: string;
  /** One or more JSON-LD objects injected as <script type="application/ld+json">. */
  jsonLd?: JsonLd | JsonLd[];
  /** Page-level CSS injected into <head> as a <style> tag. */
  css?: string;
  noIndex?: boolean;
}

export function Seo({
  title,
  description,
  path,
  image = '/og-pp.png',
  type = 'website',
  keywords,
  jsonLd,
  css,
  noIndex = false,
}: SeoProps) {
  const canonical = `${SITE_URL}${path === '/' ? '' : path}`;
  const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_AU" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />

      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

      {css && <style dangerouslySetInnerHTML={{ __html: css }} />}

      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </Head>
  );
}

/* ------------------------------------------------------------------ */
/*  NAV                                                                */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
];

export const COURSE_LINKS = [
  { href: '/hsc-maths-standard-2', label: 'Standard 2' },
  { href: '/hsc-maths-advanced', label: 'Advanced' },
  { href: '/hsc-maths-extension-1', label: 'Extension 1' },
  { href: '/hsc-maths-extension-2', label: 'Extension 2' },
  { href: '/hsc-maths-past-papers', label: 'Past Papers' },
];

export const BLOG_URL = 'https://blog.practicepapers.io';

export function SiteNav() {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const { scrollYProgress } = useScroll();
  const borderColor = useTransform(scrollYProgress, [0, 0.05], ['rgba(9,9,11,0)', 'rgba(9,9,11,0.08)']);
  const boxShadow = useTransform(scrollYProgress, [0, 0.05], ['0 0 0 rgba(9,9,11,0)', '0 1px 0 rgba(9,9,11,0.04)']);

  return (
    <motion.nav className="nav" id="main-nav" style={{ borderBottomColor: borderColor, boxShadow }}>
      <div className="nav-inner">
        <Link href="/" className="nav-logo">PracticePapers.io</Link>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
          ))}
          <li className="nav-courses">
            <span className="nav-courses-label">Courses ▾</span>
            <ul className="nav-courses-menu">
              {COURSE_LINKS.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </li>
          <li><Link href={BLOG_URL} target="_blank" rel="noopener noreferrer">Blog</Link></li>
          <motion.li whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/beta" className="btn-nav">Join the beta</Link>
          </motion.li>
        </ul>
        <button className="nav-hamburger" aria-label="Open menu" onClick={() => setMobileNavOpen((o) => !o)}>
          <span style={{ transform: mobileNavOpen ? 'translateY(7px) rotate(45deg)' : undefined }} />
          <span style={{ opacity: mobileNavOpen ? 0 : 1 }} />
          <span style={{ transform: mobileNavOpen ? 'translateY(-7px) rotate(-45deg)' : undefined }} />
        </button>
      </div>
      <nav className={`nav-mobile${mobileNavOpen ? ' open' : ''}`}>
        {NAV_LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setMobileNavOpen(false)}>{l.label}</Link>
        ))}
        {COURSE_LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setMobileNavOpen(false)}>{l.label}</Link>
        ))}
        <Link href={BLOG_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMobileNavOpen(false)}>Blog</Link>
        <Link href="/beta" className="btn-nav" onClick={() => setMobileNavOpen(false)}>Join the beta</Link>
      </nav>
    </motion.nav>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link href="/" className="footer-logo">PracticePapers.io</Link>
        <ul className="footer-links">
          <li><Link href="/features">Features</Link></li>
          <li><Link href="/pricing">Pricing</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/#faq">FAQ</Link></li>
          <li><Link href="/beta">Join beta</Link></li>
          <li><Link href={BLOG_URL} target="_blank" rel="noopener noreferrer">Blog</Link></li>
          <li><Link href="/privacy">Privacy</Link></li>
          <li><Link href="/terms">Terms</Link></li>
        </ul>
        <span className="footer-copy">© {CURRENT_YEAR} PracticePapers.io</span>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  SHARED JSON-LD HELPERS                                             */
/* ------------------------------------------------------------------ */

export function breadcrumbLd(items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path === '/' ? '' : it.path}`,
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  SHARED DESIGN-SYSTEM CSS (used by sub-pages)                       */
/* ------------------------------------------------------------------ */

export const SITE_CSS = `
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
  .nav { position: sticky; top: 0; z-index: 100; background: #F8F7F5; border-bottom: 1px solid transparent; transition: border-color 0.2s ease, box-shadow 0.2s ease; padding: 0 40px; }
  .nav-inner { max-width: 1200px; margin: 0 auto; height: 64px; display: flex; align-items: center; justify-content: space-between; }
  .nav-logo { font-size: 18px; font-weight: 700; color: #09090B; text-decoration: none; letter-spacing: -0.03em; }
  .nav-links { display: flex; align-items: center; gap: 32px; list-style: none; }
  .nav-links a { font-size: 14px; color: #52525B; text-decoration: none; transition: color 0.15s; }
  .nav-links a:hover { color: #09090B; }
  .nav-links a.btn-nav, .nav-links a.btn-nav:hover { color: #ffffff; }
  .btn-nav { background: #4F46E5; color: #ffffff; font-size: 13px; font-weight: 600; padding: 8px 20px; border-radius: 8px; text-decoration: none; transition: background 0.15s; white-space: nowrap; }
  .btn-nav:hover { background: #4338CA; }
  .nav-courses { position: relative; }
  .nav-courses-label { font-size: 14px; color: #52525B; cursor: pointer; user-select: none; }
  .nav-courses:hover .nav-courses-label { color: #09090B; }
  .nav-courses-menu { position: absolute; top: 100%; left: 50%; transform: translateX(-50%) translateY(8px); background: #fff; border: 1px solid #E4E4E7; border-radius: 12px; box-shadow: 0 16px 40px -12px rgba(9,9,11,0.18); list-style: none; padding: 8px; margin: 0; min-width: 160px; opacity: 0; visibility: hidden; transition: opacity 0.15s, transform 0.15s; }
  .nav-courses:hover .nav-courses-menu { opacity: 1; visibility: visible; transform: translateX(-50%) translateY(4px); }
  .nav-courses-menu a { display: block; padding: 8px 12px; border-radius: 8px; font-size: 14px; color: #3F3F46; }
  .nav-courses-menu a:hover { background: #F4F4F5; color: #09090B; }
  .nav-hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; cursor: pointer; padding: 4px; }
  .nav-hamburger span { display: block; width: 22px; height: 2px; background: #09090B; border-radius: 2px; transition: transform 0.2s, opacity 0.2s; }
  .nav-mobile { display: none; flex-direction: column; gap: 0; background: #F8F7F5; border-top: 1px solid rgba(0,0,0,0.06); padding: 16px 20px 24px; }
  .nav-mobile.open { display: flex; }
  .nav-mobile a { font-size: 16px; color: #18181B; text-decoration: none; padding: 12px 0; border-bottom: 1px solid rgba(0,0,0,0.05); font-weight: 500; }
  .nav-mobile a:last-child { border-bottom: none; }
  .nav-mobile .btn-nav { margin-top: 12px; text-align: center; display: block; font-size: 15px; padding: 12px 20px; }

  /* TYPE HELPERS */
  .eyebrow { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: #71717A; margin-bottom: 20px; display: block; }
  .section-label { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; color: #71717A; margin-bottom: 24px; display: block; }
  .section-headline { font-size: clamp(28px, 3.5vw, 44px); font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; color: #09090B; margin-bottom: 24px; }

  /* BUTTONS */
  .btn-primary { background: #18181B; color: #fff; font-size: 15px; font-weight: 500; padding: 14px 28px; border-radius: 8px; text-decoration: none; transition: opacity 0.15s; display: inline-block; }
  .btn-primary:hover { opacity: 0.85; }
  .btn-link { font-size: 15px; color: #52525B; text-decoration: none; transition: color 0.15s; }
  .btn-link:hover { color: #09090B; }
  .btn-outline { display: block; width: 100%; text-align: center; border: 1.5px solid #18181B; color: #18181B; font-size: 14px; font-weight: 500; padding: 12px 24px; border-radius: 8px; text-decoration: none; transition: background 0.15s, color 0.15s; }
  .btn-outline:hover { background: #18181B; color: #fff; }
  .btn-dark { display: block; width: 100%; text-align: center; background: #18181B; color: #fff; font-size: 14px; font-weight: 500; padding: 12px 24px; border-radius: 8px; text-decoration: none; transition: opacity 0.15s; }
  .btn-dark:hover { opacity: 0.85; }
  .btn-white { display: inline-block; background: #fff; color: #09090B; font-size: 15px; font-weight: 600; padding: 16px 36px; border-radius: 8px; text-decoration: none; transition: opacity 0.15s; }
  .btn-white:hover { opacity: 0.9; }

  /* SUB-PAGE HERO */
  .page-hero { padding: 120px 40px 80px; background: #F8F7F5; position: relative; overflow: hidden; }
  .page-hero-inner { max-width: 880px; margin: 0 auto; text-align: center; position: relative; z-index: 1; }
  .page-hero-eyebrow { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: #71717A; margin-bottom: 20px; display: block; }
  .page-hero-title { font-size: clamp(36px, 5vw, 60px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.06; color: #09090B; margin-bottom: 24px; }
  .page-hero-sub { font-size: 18px; color: #52525B; line-height: 1.7; max-width: 640px; margin: 0 auto 36px; }
  .page-hero-glow { position: absolute; top: -10%; left: 50%; transform: translateX(-50%); width: 800px; height: 500px; background: radial-gradient(circle at 50% 40%, rgba(79,70,229,0.10) 0%, rgba(139,92,246,0.06) 40%, rgba(250,249,246,0) 70%); filter: blur(40px); z-index: 0; pointer-events: none; }

  /* GENERIC SECTION */
  .section { padding: 120px 40px; position: relative; }
  .section-inner { max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }
  .section-tinted { background: #FDFCF8; border-top: 1px solid rgba(0,0,0,0.06); }
  .section-dark { background: #18181B; color: #fff; position: relative; overflow: hidden; }
  .section-dark::before {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background:
      radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.20) 0%, transparent 60%),
      url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  }
  .section-dark .section-inner, .section-dark > * { position: relative; z-index: 1; }

  /* GLOW + GRAIN HELPERS */
  .glow-blob { position: absolute; border-radius: 50%; filter: blur(36px); z-index: 0; pointer-events: none; }

  /* BROWSER FRAME (glassmorphic product shot) */
  .showcase { position: relative; max-width: 900px; margin: 0 auto; }
  .screenshot-wrap { position: relative; }
  .screenshot-placeholder { background: rgba(255,255,255,0.6); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid rgba(255,255,255,0.5); border-radius: 16px; overflow: hidden; box-shadow: 0 30px 60px -15px rgba(0,0,0,0.10), 0 10px 30px -10px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8); }
  .screenshot-inner-chrome { background: rgba(255,255,255,0.5); padding: 12px 16px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid rgba(0,0,0,0.04); }
  .browser-dots { display: flex; gap: 6px; flex-shrink: 0; }
  .browser-dot { width: 11px; height: 11px; border-radius: 50%; }
  .dot-red { background: #FF5F57; } .dot-yellow { background: #FEBC2E; } .dot-green { background: #28C840; }
  .browser-url { background: rgba(255,255,255,0.7); border-radius: 6px; padding: 5px 12px; font-size: 11px; color: #71717A; flex: 1; border: 1px solid rgba(0,0,0,0.05); box-shadow: inset 0 1px 2px rgba(0,0,0,0.02); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .screenshot-body-content { padding: 36px 32px; min-height: 360px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: rgba(255,255,255,0.2); position: relative; }

  /* COLOURED ICON TILES (depth, like home's how-it-works) */
  .icon-tile { width: 52px; height: 52px; border-radius: 15px; display: flex; align-items: center; justify-content: center; margin-bottom: 22px; box-shadow: inset 0 2px 4px rgba(255,255,255,0.7), 0 6px 16px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.04); }
  .tile-indigo { background: #EEF2FF; color: #4F46E5; }
  .tile-sky { background: #E0F2FE; color: #0284C7; }
  .tile-amber { background: #FFF7ED; color: #EA580C; }
  .tile-emerald { background: #ECFDF5; color: #059669; }
  .tile-rose { background: #FFF1F2; color: #E11D48; }
  .tile-violet { background: #F5F3FF; color: #7C3AED; }

  /* BENTO DASHBOARD */
  .bento-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; max-width: 400px; z-index: 2; }
  .bento-card { background: rgba(255,255,255,0.85); border-radius: 12px; padding: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.03), inset 0 1px 0 rgba(255,255,255,1); border: 1px solid rgba(0,0,0,0.03); display: flex; flex-direction: column; justify-content: center; position: relative; overflow: hidden; }
  .bento-card.large { grid-column: span 2; padding: 24px; background: linear-gradient(135deg, rgba(238,242,255,0.9) 0%, rgba(255,255,255,0.9) 100%); border-color: rgba(79,70,229,0.1); }
  .bento-title { font-size: 11px; font-weight: 600; color: #52525B; margin-bottom: 2px; }
  .bento-value { font-size: 24px; font-weight: 700; color: #09090B; letter-spacing: -0.02em; }
  .bento-sub { font-size: 10px; color: #A1A1AA; margin-top: 4px; }

  /* STAT BAND (dark) */
  .stat-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .stat-num { font-size: clamp(34px, 4vw, 52px); font-weight: 700; letter-spacing: -0.04em; color: #fff; line-height: 1; margin-bottom: 10px; }
  .stat-num span { color: #A78BFA; }
  .stat-label { font-size: 14px; color: #A1A1AA; line-height: 1.5; }

  /* FOOTER */
  .footer { background: #F8F7F5; border-top: 1px solid rgba(0,0,0,0.08); padding: 40px; }
  .footer-inner { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; }
  .footer-logo { font-size: 14px; font-weight: 600; color: #09090B; text-decoration: none; letter-spacing: -0.02em; }
  .footer-links { display: flex; gap: 28px; list-style: none; flex-wrap: wrap; }
  .footer-links a { font-size: 13px; color: #71717A; text-decoration: none; transition: color 0.15s; }
  .footer-links a:hover { color: #09090B; }
  .footer-copy { font-size: 12px; color: #A1A1AA; }

  /* FAQ */
  .faq-section { padding: 140px 40px; background: #F8F7F5; border-top: 1px solid rgba(0,0,0,0.06); }
  .faq-inner { max-width: 820px; margin: 0 auto; }
  .faq-headline { font-size: clamp(28px, 3.5vw, 44px); font-weight: 700; letter-spacing: -0.03em; color: #09090B; margin-bottom: 16px; text-align: center; }
  .faq-sub { font-size: 16px; color: #71717A; text-align: center; margin-bottom: 56px; }
  .faq-list { display: flex; flex-direction: column; gap: 0; }
  .faq-item { border-top: 1px solid rgba(0,0,0,0.08); }
  .faq-item:last-child { border-bottom: 1px solid rgba(0,0,0,0.08); }
  .faq-q { width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 26px 8px; display: flex; align-items: center; justify-content: space-between; gap: 24px; font-size: 18px; font-weight: 600; color: #09090B; letter-spacing: -0.01em; font-family: inherit; }
  .faq-q:hover { color: #4F46E5; }
  .faq-icon { flex-shrink: 0; width: 20px; height: 20px; color: #A1A1AA; transition: transform 0.25s ease; }
  .faq-item.open .faq-icon { transform: rotate(45deg); color: #4F46E5; }
  .faq-a { overflow: hidden; }
  .faq-a-inner { padding: 0 8px 28px; font-size: 16px; color: #52525B; line-height: 1.75; max-width: 680px; }
  .faq-a-inner a { color: #4F46E5; text-decoration: underline; text-underline-offset: 2px; }

  /* FEATURE GRID (sub-pages) */
  .feat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .feat-card { position: relative; background: #fff; border: 1px solid rgba(0,0,0,0.07); border-radius: 18px; padding: 30px; transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s; box-shadow: 0 1px 2px rgba(0,0,0,0.02); overflow: hidden; }
  .feat-card::after { content: ''; position: absolute; inset: 0 0 auto 0; height: 3px; background: linear-gradient(90deg, #4F46E5, #7C3AED); opacity: 0; transition: opacity 0.25s; }
  .feat-card:hover { border-color: rgba(79,70,229,0.25); box-shadow: 0 20px 44px -18px rgba(79,70,229,0.22); }
  .feat-card:hover::after { opacity: 1; }
  .feat-card-icon { width: 48px; height: 48px; border-radius: 13px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px; box-shadow: inset 0 2px 4px rgba(255,255,255,0.7), 0 6px 16px rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.04); }
  .feat-card-title { font-size: 18px; font-weight: 700; letter-spacing: -0.02em; color: #09090B; margin-bottom: 10px; }
  .feat-card-body { font-size: 15px; color: #52525B; line-height: 1.7; }

  /* DEEP-DIVE ALTERNATING BLOCKS (sub-pages) */
  .dive-block { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: center; margin-bottom: 140px; }
  .dive-block:last-child { margin-bottom: 0; }
  .dive-block.reverse { direction: rtl; }
  .dive-block.reverse > * { direction: ltr; }
  .dive-eyebrow { font-size: 11px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; color: #4F46E5; margin-bottom: 14px; display: block; }
  .dive-title { font-size: clamp(24px, 3vw, 36px); font-weight: 700; letter-spacing: -0.03em; line-height: 1.15; color: #09090B; margin-bottom: 18px; }
  .dive-body { font-size: 16px; color: #52525B; line-height: 1.75; }
  .dive-mini { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 360px; z-index: 2; }
  .dive-mini-row { display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,0.85); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.8); border-radius: 10px; padding: 12px 14px; box-shadow: 0 4px 12px rgba(0,0,0,0.03); }
  .dive-mini-dot { width: 28px; height: 28px; border-radius: 8px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .dive-mini-dot i { width: 11px; height: 11px; border-radius: 3px; display: block; }
  .dive-mini-main { flex: 1; min-width: 0; }
  .dive-mini-top { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px; }
  .dive-mini-label { font-size: 12px; font-weight: 600; color: #18181B; }
  .dive-mini-meta { font-size: 11px; font-weight: 600; }
  .dive-mini-bar { height: 6px; border-radius: 3px; background: rgba(0,0,0,0.05); overflow: hidden; }
  .dive-mini-fill { height: 100%; border-radius: 3px; }
  .dive-chat { display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 360px; z-index: 2; }
  .dive-chat-user { align-self: flex-end; background: #18181B; color: #fff; font-size: 13px; line-height: 1.5; padding: 10px 14px; border-radius: 12px 12px 4px 12px; max-width: 85%; }
  .dive-chat-bot { align-self: flex-start; background: #F4F4F5; color: #18181B; font-size: 13px; line-height: 1.6; padding: 12px 14px; border-radius: 12px 12px 12px 4px; max-width: 92%; }

  /* CTA BAND */
  .cta-band { padding: 120px 40px; background: #18181B; text-align: center; position: relative; overflow: hidden; }
  .cta-band-inner { max-width: 640px; margin: 0 auto; position: relative; z-index: 1; }
  .cta-band-title { font-size: clamp(28px, 4vw, 46px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.1; color: #fff; margin-bottom: 24px; }
  .cta-band-sub { font-size: 17px; color: #A1A1AA; line-height: 1.7; margin-bottom: 40px; }
  .cta-band-micro { font-size: 12px; color: #52525B; margin-top: 16px; }

  /* PRICING (shared) */
  .pricing-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; text-align: left; }
  .pricing-card { background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 16px; padding: 36px; }
  .pricing-card.recommended { border: 1.5px solid #18181B; box-shadow: 0 8px 32px -8px rgba(0,0,0,0.12); }
  .pricing-recommended-badge { display: inline-block; font-size: 10px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; background: #18181B; color: #fff; padding: 3px 9px; border-radius: 4px; margin-bottom: 20px; }
  .pricing-plan-name { font-size: 14px; font-weight: 600; color: #09090B; margin-bottom: 4px; }
  .pricing-price { font-size: 42px; font-weight: 700; letter-spacing: -0.04em; color: #09090B; margin-bottom: 4px; }
  .pricing-price span { font-size: 16px; font-weight: 400; color: #71717A; letter-spacing: 0; }
  .pricing-descriptor { font-size: 13px; color: #71717A; margin-bottom: 28px; line-height: 1.5; }
  .pricing-divider { border: none; border-top: 1px solid rgba(0,0,0,0.07); margin-bottom: 24px; }
  .pricing-features { list-style: none; margin-bottom: 32px; }
  .pricing-features li { display: flex; align-items: flex-start; gap: 10px; font-size: 14px; color: #3F3F46; margin-bottom: 12px; line-height: 1.5; }
  .pricing-features li svg { flex-shrink: 0; margin-top: 2px; }

  /* MOBILE */
  @media (max-width: 768px) {
    .nav { padding: 0 20px; }
    .nav-links { display: none; }
    .nav-hamburger { display: flex; }
    .page-hero { padding: 80px 20px 60px; }
    .section { padding: 80px 20px; }
    .faq-section { padding: 80px 20px; }
    .feat-grid { grid-template-columns: 1fr; }
    .dive-block { grid-template-columns: 1fr; gap: 36px; margin-bottom: 80px; }
    .dive-block.reverse { direction: ltr; }
    .screenshot-body-content { padding: 28px 20px; min-height: 300px; }
    .bento-grid, .dive-mini, .dive-chat { max-width: 100%; }
    .stat-row { grid-template-columns: 1fr 1fr; gap: 32px 20px; }
    .cta-band { padding: 80px 20px; }
    .btn-white { width: 100%; text-align: center; }
    .pricing-cards { grid-template-columns: 1fr; }
    .footer { padding: 32px 20px; }
    .footer-inner { flex-direction: column; align-items: flex-start; gap: 16px; }
    .footer-links { gap: 16px; }
  }

  /* REDUCED MOTION */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; scroll-behavior: auto !important; }
  }
`;
