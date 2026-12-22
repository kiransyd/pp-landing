"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion } from 'motion/react';
import { Check, X, Minus, Target, BookOpenCheck, BarChart3, MessageCircle, ChevronDown } from 'lucide-react';
import { SiteNav, SiteFooter, Seo, SITE_CSS, PaperSheet, itemVariant, containerVariant } from '@/components/site-chrome';
import { SceneScreen, TOUR_CSS } from '@/components/product-tour';
import { FreeQuestion, PastPaperSample } from './free-practice';
import { SignupLink } from '@/components/signup-link';

export interface CourseTopic { glyph: string; title: string; body: string }
export interface CourseHelp { icon: 'target' | 'solutions' | 'tracking' | 'isaac'; title: string; body: string }
export interface CourseFaq { question: string; answer: string }

export interface CoursePageProps {
  /** <title> */
  metaTitle: string;
  metaDescription: string;
  path: string;
  jsonLd: Record<string, unknown>[];
  h1: React.ReactNode;
  sub: string;
  introHeading: string;
  intro: string;
  topicsHeading: string;
  topics: CourseTopic[];
  helpsHeading: string;
  helps: CourseHelp[];
  /** [feature, PracticePapers, Past papers (PDF), Tutoring]; cells may start with "yes", "no" or "partial", then ": note" */
  comparison: [string, string, string, string][];
  faqs: CourseFaq[];
  ctaHeading: string;
  ctaSub: string;
  /** Small pill above the h1, e.g. "Coming soon" */
  badge?: string;
  heroCtaLabel?: string;
  ctaButtonLabel?: string;
}

const COURSES = [
  { href: '/hsc-maths-standard-2', label: 'Standard 2' },
  { href: '/hsc-maths-advanced', label: 'Advanced' },
  { href: '/hsc-maths-extension-1', label: 'Extension 1' },
  { href: '/hsc-maths-extension-2', label: 'Extension 2' },
  { href: '/hsc-maths-past-papers', label: 'Past Papers' },
];

const studyLinks: Record<string, [string, string][]> = {
  '/hsc-maths-standard-2': [
    ['hsc-standard-2-past-papers', 'Standard 2 finance questions from the 2026 exam'],
    ['hsc-standard-2-critical-path', 'Try a critical path problem'],
  ],
  '/hsc-maths-advanced': [
    ['hsc-maths-advanced-past-papers', 'Advanced past papers and a calculus practice set'],
    ['hsc-advanced-tangent-line', 'Explore a tangent line'],
  ],
  '/hsc-maths-extension-1': [
    ['hsc-extension-1-past-papers', 'Extension 1 past papers by topic'],
    ['hsc-extension-1-binomial-probability', 'Try a binomial probability question'],
  ],
  '/hsc-maths-extension-2': [
    ['hsc-extension-2-past-papers', 'Extension 2 linked questions from the 2026 exam'],
    ['hsc-extension-2-complex-multiplication', 'Rotate a complex number'],
  ],
  '/hsc-maths-past-papers': [
    ['hsc-maths-past-papers', 'Find 2020–2026 questions by course and topic'],
    ['hsc-maths-syllabus-explained', 'Check the 2027 exam changes'],
  ],
};

const HELP_ICON = { target: Target, solutions: BookOpenCheck, tracking: BarChart3, isaac: MessageCircle };

function Cell({ value }: { value: string }) {
  const m = value.match(/^(yes|no|partial)(?::\s*(.*))?$/i);
  if (!m) return <span>{value}</span>;
  const kind = m[1].toLowerCase();
  const note = m[2];
  const Icon = kind === 'yes' ? Check : kind === 'no' ? X : Minus;
  const label = kind === 'yes' ? 'Yes' : kind === 'no' ? 'No' : 'Partly';
  return (
    <span className={`course-cell course-cell-${kind}`}>
      <Icon size={16} strokeWidth={2.5} aria-label={label} />
      {note && <span>{note}</span>}
    </span>
  );
}

export function CoursePage(p: CoursePageProps) {
  const { pathname } = useRouter();
  return (
    <>
      <Seo title={p.metaTitle} description={p.metaDescription} path={p.path} jsonLd={p.jsonLd} css={SITE_CSS + TOUR_CSS + COURSE_CSS} />

      <div className="night">
        <SiteNav />
        <header className="page-hero course-hero">
          <div className="page-hero-glow" />
          <motion.div className="page-hero-inner" variants={containerVariant} initial="hidden" animate="visible">
            {p.badge && <motion.span variants={itemVariant} className="hero-badge liquid-glass">{p.badge}</motion.span>}
            <motion.h1 variants={itemVariant} className="page-hero-title">{p.h1}</motion.h1>
            <motion.p variants={itemVariant} className="page-hero-sub">{p.sub}</motion.p>
            {p.path === '/hsc-maths-past-papers' && <PastPaperSample />}
            <motion.div variants={itemVariant} className="course-hero-ctas">
              {p.path !== '/hsc-maths-past-papers' && <a href="#free-question" className="course-btn-glass liquid-glass">Try a free question</a>}
              <SignupLink location="course_hero" className="btn-primary">{p.heroCtaLabel ?? 'Start practising free'}</SignupLink>
              <Link href="https://blog.practicepapers.io/hsc-maths-formula-sheet/" className="course-btn-glass liquid-glass">View formula sheet</Link>
            </motion.div>
            <motion.nav variants={itemVariant} className="course-tabs" aria-label="HSC Maths courses">
              {COURSES.map((c) => {
                const on = pathname === c.href || pathname === `${c.href}/`;
                return <Link key={c.href} href={c.href} className={on ? 'is-active' : undefined} aria-current={on ? 'page' : undefined}>{c.label}</Link>;
              })}
            </motion.nav>
          </motion.div>
        </header>
      </div>

      <PaperSheet>
        {p.path !== '/hsc-maths-past-papers' && <FreeQuestion key={p.path} path={p.path} />}
        <section className="section">
          <div className="section-inner">
            <div className="course-intro">
              <h2 className="section-headline">{p.introHeading}</h2>
              <div>
                <p className="course-intro-body">{p.intro}</p>
                {studyLinks[p.path] && <nav aria-label="Free study guides" className="course-study">
                  {studyLinks[p.path].map(([slug, label]) =>
                    <a key={slug} href={'https://blog.practicepapers.io/blog/' + slug + '/'}>{label} <span aria-hidden="true">↗</span></a>
                  )}
                </nav>}
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="section-inner">
            <h2 className="section-headline course-topics-headline">{p.topicsHeading}</h2>
            <motion.div className="course-topics" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.06 } } }}>
              {p.topics.map((t) => (
                <motion.div key={t.title} className="course-topic" variants={itemVariant}>
                  <span className="course-topic-glyph" aria-hidden>{t.glyph}</span>
                  <h3 className="course-topic-title">{t.title}</h3>
                  <p className="course-topic-body">{t.body}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </PaperSheet>

      <div className="night">
        <section className="section">
          <div className="section-inner course-helps-wrap">
            <div>
              <h2 className="section-headline">{p.helpsHeading}</h2>
              <div className="course-helps">
                {p.helps.map((h) => {
                  const Icon = HELP_ICON[h.icon];
                  return (
                    <div key={h.title} className="course-help">
                      <Icon size={20} className="course-help-icon" />
                      <div>
                        <h3 className="course-help-title">{h.title}</h3>
                        <p className="course-help-body">{h.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="course-helps-screen"><SceneScreen index={1} /></div>
          </div>
        </section>

        <section className="section course-compare-section">
          <div className="section-inner">
            <h2 className="section-headline">PracticePapers vs other HSC Maths resources</h2>
            <div className="course-table-wrap">
              <table className="course-table">
                <thead>
                  <tr><th>Feature</th><th className="is-us">PracticePapers</th><th>Past papers (PDF)</th><th>Tutoring</th></tr>
                </thead>
                <tbody>
                  {p.comparison.map(([f, a, b, c]) => (
                    <tr key={f}><td>{f}</td><td className="is-us"><Cell value={a} /></td><td><Cell value={b} /></td><td><Cell value={c} /></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      <PaperSheet>
        <section className="section">
          <div className="course-faq">
            <h2 className="section-headline" style={{ textAlign: 'center' }}>Frequently asked questions</h2>
            {p.faqs.map((f) => (
              <details key={f.question} className="course-faq-item">
                <summary>{f.question}<ChevronDown size={18} /></summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </PaperSheet>

      <div className="night">
        <section className="cta-band">
          <div className="cta-band-inner">
            <h2 className="cta-band-title">{p.ctaHeading}</h2>
            <p className="cta-band-sub">{p.ctaSub}</p>
            <SignupLink location="course_cta" className="btn-white">{p.ctaButtonLabel ?? "Join the beta, it's free"}</SignupLink>
          </div>
        </section>
        <SiteFooter />
      </div>
    </>
  );
}

const COURSE_CSS = `
  .course-hero .page-hero-title { font-size: clamp(40px, 5.4vw, 72px); }
  .course-hero-ctas { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .course-btn-glass { display: inline-flex; align-items: center; border-radius: 999px; padding: 14px 28px; font-size: 15px; font-weight: 500; color: #fff; text-decoration: none; transition: background 0.2s; }
  .course-btn-glass:hover { background: rgba(129, 140, 248, 0.16); }
  .course-tabs { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; margin-top: 56px; }
  .course-tabs a { font-size: 13px; font-weight: 500; color: var(--pp-text-2); text-decoration: none; padding: 8px 16px; border-radius: 999px; border: 1px solid var(--pp-line); transition: color 0.15s, border-color 0.15s, background 0.15s; }
  .course-tabs a:hover { color: #fff; border-color: var(--pp-line-strong); }
  .course-tabs a.is-active { color: #fff; background: rgba(129, 140, 248, 0.16); border-color: rgba(129, 140, 248, 0.45); }

  .course-intro { display: grid; grid-template-columns: 1fr 1.2fr; gap: 72px; align-items: start; }
  .course-intro .section-headline { margin-bottom: 0; }
  .course-study { display: grid; justify-items: start; gap: 12px; margin-top: 24px; }
  .course-study a { font-size: 16px; line-height: 1.5; font-weight: 500; color: #4338ca; text-decoration: underline; text-underline-offset: 4px; }
  .course-study a:hover { color: #312e81; }
  .course-intro-body { font-size: 19px; line-height: 1.8; color: var(--pp-ink-2); max-width: 62ch; }
  .course-topics-headline { margin-bottom: 64px; max-width: 18ch; }
  .course-topics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 56px 40px; }
  .course-topic { border-top: 1px solid var(--pp-ink); padding-top: 24px; }
  .course-topic-glyph { display: block; font-family: 'Latin Modern Math', 'STIX Two Math', 'Cambria Math', 'Times New Roman', serif; font-style: italic; font-size: 30px; line-height: 1; color: #4338CA; margin-bottom: 20px; min-height: 30px; }
  .course-topic-title { font-family: var(--pp-serif); font-weight: 400; font-size: 26px; line-height: 1.12; color: var(--pp-ink); margin-bottom: 10px; }
  .course-topic-body { font-size: 15px; line-height: 1.7; color: var(--pp-ink-2); }

  .course-helps-wrap { display: grid; grid-template-columns: 1fr 1.15fr; gap: 72px; align-items: center; }
  .course-helps { display: flex; flex-direction: column; gap: 28px; margin-top: 16px; }
  .course-help { display: flex; gap: 16px; align-items: flex-start; }
  .course-help-icon { color: var(--pp-accent-text); flex-shrink: 0; margin-top: 4px; }
  .course-help-title { font-size: 17px; font-weight: 600; color: var(--pp-text); margin-bottom: 4px; }
  .course-help-body { font-size: 15px; line-height: 1.7; color: var(--pp-text-2); max-width: 52ch; }

  .course-compare-section { padding-top: 40px; }
  .course-table-wrap { overflow-x: auto; margin-top: 16px; border-radius: 20px; border: 1px solid var(--pp-line); background: linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.01)); }
  .course-table { width: 100%; border-collapse: collapse; font-size: 15px; min-width: 620px; }
  .course-table th { text-align: left; font-size: 13px; font-weight: 600; color: var(--pp-text-3); padding: 18px 22px; border-bottom: 1px solid var(--pp-line); }
  .course-table td { padding: 16px 22px; color: var(--pp-text-2); border-bottom: 1px solid var(--pp-line); }
  .course-table tr:last-child td { border-bottom: 0; }
  .course-table td:first-child { color: var(--pp-text); font-weight: 500; }
  .course-table .is-us { background: rgba(79, 70, 229, 0.10); }
  .course-table th.is-us { color: var(--pp-accent-text); }
  .course-cell { display: inline-flex; align-items: center; gap: 8px; }
  .course-cell-yes svg { color: #34D399; }
  .course-cell-no svg { color: #F87171; }
  .course-cell-partial svg { color: #FBBF24; }

  .course-faq { max-width: 780px; margin: 0 auto; }
  .course-faq .section-headline { margin-bottom: 48px; }
  .course-faq-item { border-top: 1px solid var(--pp-rule); }
  .course-faq-item:last-child { border-bottom: 1px solid var(--pp-rule); }
  .course-faq-item summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 24px 4px; font-size: 18px; font-weight: 500; color: var(--pp-ink); }
  .course-faq-item summary::-webkit-details-marker { display: none; }
  .course-faq-item summary svg { flex-shrink: 0; color: var(--pp-ink-3); transition: transform 0.25s; }
  .course-faq-item[open] summary svg { transform: rotate(180deg); color: #4338CA; }
  .course-faq-item p { padding: 0 4px 26px; font-size: 16px; line-height: 1.75; color: var(--pp-ink-2); max-width: 68ch; }

  @media (max-width: 900px) {
    .course-intro, .course-helps-wrap { grid-template-columns: 1fr; gap: 32px; }
    .course-topics { grid-template-columns: 1fr; gap: 36px; }
    .course-tabs { margin-top: 40px; }
    .course-faq-item summary { font-size: 16px; }
  }
`;
