"use client";

/* ------------------------------------------------------------------ */
/*  PRODUCT TOUR — a scroll-driven walk through the real app.          */
/*  Every screen is a faithful recreation of practice-papers-app:      */
/*  #F8F7F4 page, black pills, Outfit, hairline-ring cards, emerald    */
/*  only for exam actions, subject colours as small accents.           */
/* ------------------------------------------------------------------ */

import { useReducedMotion } from '@/lib/use-reduced-motion';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig, animate, useMotionValue, useInView } from 'motion/react';
import { Bookmark, Flame, TrendingUp, ChevronRight, Play, ArrowUp, Lightbulb, ChevronDown, Check, Search } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;
const W = 720;
const H = 500;
const CARD_SHADOW = '0 1px 2px rgba(24,24,27,0.04), 0 12px 32px -16px rgba(24,24,27,0.10)';
const CARD_SHADOW_HOVER = '0 2px 4px rgba(24,24,27,0.05), 0 24px 48px -20px rgba(24,24,27,0.22)';
const SUBJECT = {
  adv: { name: 'Advanced', color: '#008D6F', glyph: '∫' },
  ext1: { name: 'Extension 1', color: '#0D6ABE', glyph: '√' },
  ext2: { name: 'Extension 2', color: '#FC4E46', glyph: '∂' },
};
const MATH_FONT = "'Latin Modern Math', 'STIX Two Math', 'Cambria Math', 'Times New Roman', serif";

/* ---------------------------- helpers ----------------------------- */

/** Steps through cue times (ms) while active, then loops. Reduced motion jumps to the end. */
function useCues(active: boolean, cues: number[], loopAt: number) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (!active || reduce) { setStep(0); return; }
    setStep(0);
    const timers = cues.map((t, i) => setTimeout(() => setStep(i + 1), t));
    timers.push(setTimeout(() => setCycle((c) => c + 1), loopAt));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, cycle, reduce]);
  return { step: reduce ? cues.length : step, cycle, reduce };
}

function Ticker({ value, className, style }: { value: number; className?: string; style?: React.CSSProperties }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(value);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (reduce) {
      mv.set(value);
      if (ref.current) ref.current.textContent = String(value);
      return;
    }
    const c = animate(mv, value, { duration: 0.9, ease: EASE, onUpdate: (v) => { if (ref.current) ref.current.textContent = String(Math.round(v)); } });
    return c.stop;
  }, [value, mv, reduce]);
  return <span ref={ref} className={className} style={style}>{value}</span>;
}

function M({ children }: { children: React.ReactNode }) {
  return <span style={{ fontFamily: MATH_FONT, fontStyle: 'italic', fontSize: '1.08em' }}>{children}</span>;
}

function Cursor({ x, y, visible, pressed }: { x: number; y: number; visible: boolean; pressed: boolean }) {
  if (useReducedMotion()) return null;
  return (
    <motion.div
      className="pointer-events-none absolute left-0 top-0 z-50"
      initial={false}
      animate={{ x, y, opacity: visible ? 1 : 0, scale: pressed ? 0.82 : 1 }}
      transition={{ x: { type: 'spring', stiffness: 120, damping: 20 }, y: { type: 'spring', stiffness: 120, damping: 20 }, opacity: { duration: 0.2 }, scale: { duration: 0.12 } }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))' }}>
        <path d="M5.5 3.5L18 15l-6 .8-3.4 5.2L5.5 3.5Z" fill="#18181B" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <AnimatePresence>
        {pressed && (
          <motion.span
            className="absolute -left-3 -top-3 h-8 w-8 rounded-full border-2 border-zinc-900/40"
            initial={{ scale: 0.3, opacity: 1 }}
            animate={{ scale: 1.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function AppHeader({ active = 'Papers' }: { active?: string }) {
  return (
    <div className="flex h-10 items-center justify-between border-b border-zinc-200 bg-white/90 px-5">
      <div className="flex items-center gap-6">
        <span className="text-[15px] font-semibold tracking-tight text-zinc-900">PracticePapers</span>
        <div className="flex gap-4 text-[11px] font-medium">
          {['Papers', 'Practise by Topic', 'My Weak Areas'].map((n) => (
            <span key={n} className={n === active ? 'text-zinc-900' : 'text-zinc-500'}>{n}</span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-semibold text-white">A</span>
        <span className="text-[11px] font-medium text-zinc-700">Anika</span>
      </div>
    </div>
  );
}

export function IsaacFace({ mood, size = 32 }: { mood: 'happy' | 'thinking' | 'talking'; size?: number }) {
  const reduce = useReducedMotion();
  const [mouthOpen, setMouthOpen] = useState(false);
  useEffect(() => {
    if (reduce || mood !== 'talking') { setMouthOpen(false); return; }
    const i = setInterval(() => setMouthOpen((o) => !o), 180);
    return () => clearInterval(i);
  }, [mood, reduce]);
  const px = mood === 'thinking' ? -1 : 0;
  const py = mood === 'thinking' ? -0.8 : 0;
  return (
    <motion.svg width={size} height={size} viewBox="0 0 40 40" animate={{ rotate: mood === 'thinking' ? -6 : 0 }} transition={{ duration: 0.3 }}>
      <rect width="40" height="40" rx="12" fill="#FFDAA6" />
      <circle cx="14" cy="17" r="3.5" fill="#fff" />
      <circle cx="26" cy="17" r="3.5" fill="#fff" />
      <motion.circle r="2.4" fill="#2D2B3D" initial={{ cx: 14, cy: 17 }} animate={{ cx: 14 + px, cy: 17 + py }} />
      <motion.circle r="2.4" fill="#2D2B3D" initial={{ cx: 26, cy: 17 }} animate={{ cx: 26 + px, cy: 17 + py }} />
      <ellipse cx="12" cy="22" rx="3.5" ry="2" fill="#FFBCBC" opacity={mood === 'happy' ? 0.5 : 0.25} />
      <ellipse cx="28" cy="22" rx="3.5" ry="2" fill="#FFBCBC" opacity={mood === 'happy' ? 0.5 : 0.25} />
      {mood === 'thinking'
        ? <path d="M17 25 Q20 26 23 25" stroke="#C75A3A" strokeWidth="2" strokeLinecap="round" fill="none" />
        : mouthOpen
          ? <path d="M16 24 Q20 28.5 24 24 Z" fill="#E8735A" stroke="#C75A3A" strokeWidth="1.6" strokeLinejoin="round" />
          : <path d="M15 24 Q20 28 25 24" stroke="#C75A3A" strokeWidth="2" strokeLinecap="round" fill="none" />}
    </motion.svg>
  );
}

/* ------------------------ scene 1: dashboard ----------------------- */

function PaperCard({ s, status, score, time, cta, lift }: { s: typeof SUBJECT.adv; status: 'Completed' | 'In progress' | 'Not started'; score?: number; time?: string; cta: 'Review' | 'Continue' | 'Start paper'; lift?: boolean }) {
  const dot = status === 'Completed' ? '#008D6F' : status === 'In progress' ? '#EF9400' : '#B0B6BB';
  const scoreColor = score === undefined ? '#B0B6BB' : score >= 70 ? '#008D6F' : score >= 50 ? '#EF9400' : '#FC4E46';
  return (
    <motion.div
      className="overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-900/[0.06]"
      animate={{ y: lift ? -3 : 0, boxShadow: lift ? CARD_SHADOW_HOVER : CARD_SHADOW }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <div
        className="relative h-[84px] overflow-hidden"
        style={{
          background: `color-mix(in srgb, ${s.color} 9%, #FFFEFD)`,
          backgroundImage: `linear-gradient(${s.color}38 1px, transparent 1px), linear-gradient(90deg, ${s.color}38 1px, transparent 1px)`,
          backgroundSize: '14px 14px',
        }}
      >
        <span className="absolute -bottom-9 right-1 select-none leading-none" style={{ fontSize: 104, color: s.color, opacity: 0.16, fontFamily: MATH_FONT }}>{s.glyph}</span>
        <Bookmark size={12} className="absolute left-2.5 top-2.5 text-zinc-500" />
        <span className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-zinc-700">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot }} />{status}
        </span>
        <div className="absolute bottom-2 left-3">
          <p className="text-[8px] font-medium text-zinc-500">Paper · 2027</p>
          <p className="text-[16px] font-medium leading-tight text-zinc-900">{s.name}</p>
        </div>
      </div>
      <div className="p-3">
        <p className="truncate text-[10px] font-medium text-zinc-900">Original Practice Paper 0{s.name === 'Advanced' ? 1 : s.name === 'Extension 1' ? 3 : 2}</p>
        <p className="mt-0.5 text-[9px] text-zinc-500">HSC practice • Medium</p>
        <div className="mt-2 flex items-end justify-between">
          <div>
            <p className="text-[8px] text-zinc-500">{status === 'In progress' ? 'Score so far' : 'Final score'}</p>
            <p className="font-mono text-[15px] font-semibold tabular-nums" style={{ color: scoreColor }}>{score === undefined ? '—' : `${score}%`}</p>
          </div>
          <span className="font-mono text-[9px] tabular-nums text-zinc-500">{time ?? ''}</span>
        </div>
        <motion.div
          className={`mt-2 flex h-6 items-center justify-center gap-1 rounded-full text-[9px] font-medium ${cta === 'Review' ? 'bg-white text-zinc-900 ring-1 ring-zinc-200' : 'bg-zinc-900 text-white'}`}
          animate={{ scale: lift ? [1, 0.96, 1] : 1 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          {cta === 'Start paper' && <Play size={8} fill="currentColor" />}{cta}
        </motion.div>
      </div>
    </motion.div>
  );
}

export const recentScores = [55, 63, 60, 74, 78, 84];

function DashboardScene({ active }: { active: boolean }) {
  const { step } = useCues(active, [500, 2600, 3300], 6500);
  const [greeting, setGreeting] = useState('Good evening');
  const [date, setDate] = useState('');
  useEffect(() => {
    const now = new Date();
    const h = now.getHours();
    setGreeting(h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening');
    setDate(now.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  }, []);
  const go = step >= 1;
  return (
    <div className="relative h-full">
      <AppHeader />
      <div className="px-5 pt-4">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-medium text-zinc-500">HSC Mathematics · Year 12 · Advanced + Ext 1</p>
            <p className="mt-1 text-[22px] font-semibold leading-none tracking-[-0.03em] text-zinc-900">{greeting}, Anika</p>
          </div>
          <p className="text-[10px] text-zinc-500">{date}</p>
        </div>

        <div className="mt-3 grid grid-cols-4 divide-x divide-zinc-100 rounded-2xl bg-white ring-1 ring-zinc-900/[0.06]" style={{ boxShadow: CARD_SHADOW }}>
          <div className="p-3">
            <p className="text-[9px] font-medium text-zinc-500">Average score</p>
            <p className="mt-1 font-mono text-[26px] font-semibold leading-none tabular-nums text-zinc-900"><Ticker value={go ? 71 : 0} /><span className="text-[14px] text-zinc-400">%</span></p>
            <p className="mt-1.5 flex items-center gap-1 text-[9px] font-medium text-emerald-600"><TrendingUp size={10} />Last paper 84%</p>
          </div>
          <div className="p-3">
            <p className="text-[9px] font-medium text-zinc-500">Recent papers</p>
            <div className="mt-1.5 flex h-[34px] items-end gap-1">
              {recentScores.map((b, i) => (
                <motion.span key={i} className="h-full w-3 origin-bottom rounded-sm" style={{ background: i === recentScores.length - 1 ? '#18181B' : '#D4D4D8' }}
                  initial={false} animate={{ scaleY: go ? b / 100 : 0 }} transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }} />
              ))}
            </div>
            <p className="mt-1.5 text-[8px] text-zinc-500">Trending up over last 6 attempts</p>
          </div>
          <div className="p-3">
            <p className="text-[9px] font-medium text-zinc-500">Completed</p>
            <p className="mt-1 font-mono text-[15px] font-semibold tabular-nums text-zinc-900"><Ticker value={go ? 7 : 0} /> <span className="text-zinc-400">/ 20</span></p>
            <motion.span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-700"
              initial={false} animate={{ scale: go ? [0.6, 1.12, 1] : 0.6, opacity: go ? 1 : 0 }} transition={{ duration: 0.5, delay: 0.6 }}>
              <Flame size={9} />5-day completion streak
            </motion.span>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-zinc-100">
              <motion.div className="h-full origin-left rounded-full bg-zinc-900" initial={false} animate={{ scaleX: go ? 0.35 : 0 }} transition={{ duration: 0.8, ease: EASE }} />
            </div>
          </div>
          <div className="p-3">
            <p className="text-[9px] font-medium text-zinc-500">Focus area</p>
            <p className="mt-1 text-[12px] font-semibold leading-tight text-zinc-900">Trigonometric Functions</p>
            <p className="mt-1 text-[8px] text-zinc-500"><b className="text-zinc-900">38% accuracy</b> · your weakest topic</p>
            <p className="mt-1 flex items-center text-[9px] font-medium text-zinc-900">Practise it <ChevronRight size={10} /></p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex h-7 w-[220px] items-center gap-1.5 rounded-full bg-white px-3 text-[9px] text-zinc-400 ring-1 ring-zinc-200"><Search size={10} />Search by title or year…</div>
          <p className="text-[9px] text-zinc-500">20 papers · 7 completed · 1 in progress</p>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-3">
          {[
            <PaperCard key="a" s={SUBJECT.adv} status="Completed" score={84} time="2h 41m" cta="Review" />,
            <PaperCard key="b" s={SUBJECT.ext1} status="In progress" score={58} time="1h 12m" cta="Continue" lift={step >= 2} />,
            <PaperCard key="c" s={SUBJECT.ext2} status="Not started" cta="Start paper" />,
          ].map((c, i) => (
            <motion.div key={i} initial={false} animate={{ opacity: active ? 1 : 0, y: active ? 0 : 10 }} transition={{ duration: 0.4, delay: 0.1 + i * 0.06, ease: EASE }}>{c}</motion.div>
          ))}
        </div>
      </div>
      <Cursor x={step >= 2 ? 360 : 560} y={step >= 2 ? 438 : 470} visible={step >= 2} pressed={step === 3} />
    </div>
  );
}

/* -------------------- scene 2: question → solution ----------------- */

function ExamTimer({ running }: { running: boolean }) {
  const reduce = useReducedMotion();
  const [secs, setSecs] = useState(4328);
  useEffect(() => {
    if (!running || reduce) return;
    const i = setInterval(() => setSecs((s) => s - 1), 1000);
    return () => clearInterval(i);
  }, [running, reduce]);
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
  return <span className="font-mono text-[20px] font-semibold tabular-nums text-emerald-600">{h}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}</span>;
}

const SOLUTION_STEPS: { head: string; body: React.ReactNode }[] = [
  { head: 'Step 1: Find the point of contact', body: <>When <M>x</M> = 2, <M>y</M> = 8 − 4 + 1 = 5. The point of contact is (2, 5).</> },
  { head: 'Step 2: Differentiate', body: <><M>dy/dx</M> = 3<M>x</M>² − 2</> },
  { head: 'Step 3: Find the gradient at x = 2', body: <><M>m</M> = 3(2)² − 2 = 10</> },
  { head: 'Step 4: Point–gradient form', body: <><M>y</M> − 5 = 10(<M>x</M> − 2), so</> },
];

function SolutionScene({ active }: { active: boolean }) {
  const { step, reduce } = useCues(active, [1700, 2200, 2700, 3500, 4300, 5100, 5900], 10000);
  const onSolutions = step >= 2;
  const shown = Math.max(0, step - 2);
  return (
    <div className="relative h-full">
      <AppHeader />
      <div className="px-6 pt-3">
        <p className="text-[13px] font-semibold tracking-[-0.01em] text-zinc-900">HSC Mathematics Advanced — Original Practice Paper 01 (2027 HSC)</p>
        <div className="mt-2 flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-2">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-[8px] font-semibold uppercase tracking-wider text-zinc-500">Running</p>
              <ExamTimer running={active} />
            </div>
            <p className="text-[9px] leading-tight text-zinc-500">HSC Mathematics Advanced<br />3 hours · countdown</p>
          </div>
          <div className="flex gap-1.5">
            <span className="rounded-full px-3 py-1 text-[9px] font-medium text-zinc-700 ring-1 ring-zinc-200">Pause</span>
            <span className="rounded-full bg-emerald-600 px-3 py-1 text-[9px] font-medium text-white">Finish</span>
          </div>
        </div>

        <div className="mt-2.5 inline-flex rounded-full bg-zinc-100 p-0.5 text-[10px] font-medium">
          {['Questions', 'Solutions'].map((t) => {
            const on = (t === 'Solutions') === onSolutions;
            return (
              <span key={t} className="relative px-3.5 py-1">
                {on && <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-white shadow-sm" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                <span className={`relative ${on ? 'text-zinc-900' : 'text-zinc-500'}`}>{t}</span>
              </span>
            );
          })}
        </div>

        <div className="mt-2.5 rounded-xl bg-white p-4 ring-1 ring-zinc-900/[0.06]" style={{ boxShadow: CARD_SHADOW }}>
          <div className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-semibold text-white">11</span>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-semibold text-zinc-900">(d)</span>
                  <span className="rounded-full bg-amber-50 px-1.5 py-0.5 text-[8px] font-medium text-amber-700">● intermediate</span>
                  <span className="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[8px] text-zinc-600">Differentiation</span>
                </div>
                <span className="text-[9px] font-semibold text-zinc-500">3 marks</span>
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-zinc-900">
                Find the equation of the tangent to the curve <M>y</M> = <M>x</M>³ − 2<M>x</M> + 1 at the point where <M>x</M> = 2.
              </p>
            </div>
          </div>

          <AnimatePresence initial={false} mode="wait">
            {!onSolutions ? (
              <motion.div key="lines" className="mt-3 space-y-3 pl-9" exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {[0, 1, 2, 3].map((i) => <div key={i} className="border-b border-dashed border-zinc-200" />)}
                <div className="h-6" />
              </motion.div>
            ) : (
              <motion.div key="sol" className="mt-3 rounded-xl bg-[#FAFAF9] p-3 pl-4" initial={reduce ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.35, ease: EASE }}>
                {SOLUTION_STEPS.map((st, i) => (
                  <motion.div key={i} initial={false} animate={{ opacity: shown > i ? 1 : 0, y: shown > i ? 0 : 6, filter: shown > i ? 'blur(0px)' : 'blur(3px)' }} transition={{ duration: 0.45, ease: EASE }} className="mb-1">
                    <p className="text-[10px] font-semibold text-zinc-900">{st.head}</p>
                    <p className="text-[11.5px] leading-[1.6] text-zinc-700">{st.body}</p>
                  </motion.div>
                ))}
                <motion.div initial={false} animate={{ opacity: shown >= 5 ? 1 : 0, scale: shown >= 5 ? 1 : 0.94 }} transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                  className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-[13px] text-emerald-800 ring-1 ring-emerald-200">
                  <Check size={12} strokeWidth={3} /><span><M>y</M> = 10<M>x</M> − 15</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <Cursor x={step >= 1 ? 112 : 300} y={step >= 1 ? 170 : 300} visible={step >= 1 && step < 4} pressed={step === 2} />
    </div>
  );
}

/* ------------------- scene 3: marking → weak areas ----------------- */

const MARK_PILLS = [
  { label: 'Nailed it', dot: '#10B981', fill: 'bg-emerald-600' },
  { label: 'Nearly there', dot: '#F59E0B', fill: 'bg-amber-500' },
  { label: 'Missed it', dot: '#EF4444', fill: 'bg-red-500' },
  { label: 'Ran out of time', dot: '#71717A', fill: 'bg-zinc-600' },
];

function MarkingScene({ active }: { active: boolean }) {
  const { step, reduce } = useCues(active, [1300, 1800, 4300], 9500);
  const marked = step >= 2;
  const score = marked ? 74 : 72;
  const showWeak = step >= 3;
  const tone = score >= 70 ? '#F59E0B' : '#F97316';
  const weak = [
    { t: 'Trigonometric Functions', p: 38, c: '#C0533F', meta: '3 correct · 1 partial · 4 wrong · Advanced' },
    { t: 'Geometric Series', p: 50, c: '#C08229', meta: '5 correct · 2 partial · 3 wrong · Advanced' },
    { t: 'Inverse Trigonometric Functions', p: 44, c: '#C08229', meta: '4 correct · 3 partial · 2 wrong · Ext 1' },
    { t: 'Differentiation', p: 85, c: '#2F8F5B', meta: '11 correct · 1 partial · 1 wrong · Advanced' },
  ];
  return (
    <div className="relative h-full">
      <AppHeader active={showWeak ? 'My Weak Areas' : 'Papers'} />
      <AnimatePresence mode="wait" initial={false}>
        {!showWeak ? (
          <motion.div key="mark" className="px-6 pt-4" exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }} transition={{ duration: 0.35, ease: EASE }}>
            <div className="rounded-2xl bg-white p-4 ring-1 ring-zinc-900/[0.06]" style={{ boxShadow: CARD_SHADOW }}>
              <p className="text-[10px] font-medium text-zinc-500">Your results</p>
              <div className="mt-1 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[34px] font-semibold leading-none tabular-nums text-zinc-900"><Ticker value={score} /> <span className="text-[16px] text-zinc-400">/ 100</span></p>
                  <p className="mt-1.5 text-[10px] text-zinc-500">Estimated marks · {marked ? 5 : 6} answers left to mark</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[20px] font-semibold tabular-nums" style={{ color: tone }}><Ticker value={score} />%</p>
                  <AnimatePresence mode="wait">
                    <motion.p key={score} className="text-[10px] font-medium text-zinc-700" initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>
                      {score >= 70 ? 'Great effort, nearly there.' : 'Solid start. Keep practising.'}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
              <div className="relative mt-3 h-2 overflow-hidden rounded-full bg-zinc-100">
                <motion.div className="absolute inset-0 origin-left rounded-full bg-zinc-200" initial={false} animate={{ scaleX: marked ? 0.88 : 0.85 }} transition={{ duration: 0.5 }} />
                <motion.div className="absolute inset-0 origin-left rounded-full" initial={false} animate={{ scaleX: score / 100, backgroundColor: tone }} transition={{ duration: 0.5 }} />
              </div>
              <div className="mt-2 flex gap-3 text-[9px] text-zinc-600">
                <span><span className="text-emerald-500">●</span> <Ticker value={marked ? 9 : 8} /> Nailed it</span>
                <span><span className="text-amber-500">●</span> 3 Nearly there</span>
                <span><span className="text-red-500">●</span> 2 Missed it</span>
                <span><span className="text-zinc-500">●</span> 1 Ran out of time</span>
              </div>
            </div>

            <div className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-zinc-900/[0.06]" style={{ boxShadow: CARD_SHADOW }}>
              <p className="text-[10px] font-semibold text-zinc-900">Part (b) <span className="font-normal text-zinc-500">· 2 marks · <span className="text-emerald-600">●</span> high confidence</span></p>
              <div className="mt-2 rounded-xl bg-zinc-50 p-2.5 text-[11px] text-zinc-800">Two sides of a triangle are 4 cm and 7 cm, and their included angle is 60°. Find the exact area of the triangle.</div>
              <p className="mt-2 text-[11.5px] leading-[1.7] text-zinc-700">Using <M>A</M> = ½<M>ab</M> sin <M>C</M>, the area is 7√3 square centimetres.</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="mr-1 text-[10px] font-medium text-zinc-500">How did you go?</span>
                  {MARK_PILLS.map((p, i) => {
                    const on = marked && i === 0;
                    return (
                      <motion.span key={p.label} animate={{ scale: on ? [1, 0.94, 1.04, 1] : 1 }} transition={{ duration: 0.35 }}
                        className={`flex h-6 items-center gap-1 rounded-full px-2 text-[9px] font-medium transition-colors duration-200 ${on ? `${p.fill} text-white` : 'bg-white text-zinc-700 ring-1 ring-zinc-200'}`}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: on ? '#fff' : p.dot }} />{p.label}
                      </motion.span>
                    );
                  })}
                </div>
                <span className="flex h-6 items-center gap-1 rounded-full bg-amber-50 pl-0.5 pr-2 text-[9px] font-medium text-amber-900 ring-1 ring-amber-200">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white"><IsaacFace mood="happy" size={14} /></span>Ask Isaac
                </span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="weak" className="mx-auto max-w-[520px] px-6 pt-5" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            <p className="text-[10px] font-medium text-zinc-500">From your marking</p>
            <p className="mt-1 text-[22px] font-semibold leading-none tracking-[-0.03em] text-zinc-900">Anika&apos;s weak areas</p>
            <p className="mt-2 text-[11px] text-zinc-500">Your weaker topics come first. Pick one to practise it.</p>
            <div className="mt-4 divide-y divide-zinc-100 rounded-2xl bg-white px-4 ring-1 ring-zinc-900/[0.06]" style={{ boxShadow: CARD_SHADOW }}>
              {weak.map((w, i) => (
                <div key={w.t} className="py-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-zinc-900">{w.t}</span>
                    <span className="font-mono text-[12px] font-semibold tabular-nums" style={{ color: w.c }}><Ticker value={w.p} />%</span>
                  </div>
                  <div className="mt-1.5 h-px bg-zinc-100">
                    <motion.div className="h-px origin-left" style={{ background: w.c }} initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: w.p / 100 }} transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease: EASE }} />
                  </div>
                  <p className="mt-1.5 text-[9px] text-zinc-500">{w.meta}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Cursor x={step >= 1 ? 170 : 400} y={step >= 1 ? 432 : 470} visible={step >= 1 && step < 3} pressed={step === 2} />
    </div>
  );
}

/* --------------------------- scene 4: Isaac ------------------------- */

const ISAAC_REPLY: Array<{ t: string; f?: 'b' | 'm' | 'trap'; br?: boolean }> = [
  { t: 'Great question!', f: 'b' }, { t: 'You know two sides and the angle' }, { t: 'between', f: 'b' }, { t: 'them. That is exactly what ½ab sin C needs.' },
  { t: '1. a = 4, b = 7, C = 60°', br: true, f: 'm' },
  { t: '2. sin 60° = √3 ⁄ 2', br: true, f: 'm' },
  { t: '3. A = ½ × 4 × 7 × √3 ⁄ 2 = 7√3 cm²', br: true, f: 'm' },
  { t: 'Common HSC trap: using an angle that isn’t between the two sides.', br: true, f: 'trap' },
];

function IsaacScene({ active }: { active: boolean }) {
  const { step, cycle } = useCues(active, [1100, 1600, 2300, 2900, 4200], 12500);
  const [count, setCount] = useState(0);
  const open = step >= 2;
  const streaming = step >= 5;
  const reduce = useReducedMotion();
  useEffect(() => {
    setCount(0);
    if (!streaming || reduce) return;
    const i = setInterval(() => setCount((c) => (c >= ISAAC_REPLY.length ? c : c + 1)), 420);
    return () => clearInterval(i);
  }, [streaming, cycle, reduce]);
  const visible = reduce ? ISAAC_REPLY.length : count;
  const mood: 'happy' | 'thinking' | 'talking' = step === 4 ? 'thinking' : streaming && visible < ISAAC_REPLY.length ? 'talking' : 'happy';
  return (
    <div className="relative h-full">
      <AppHeader />
      <div className="px-6 pt-4">
        <p className="text-[12px] font-semibold text-zinc-900">Section II — Extended Response</p>
        <p className="text-[9px] text-zinc-500">6 questions · 90 marks · 165 minutes</p>
        <div className="mt-3 rounded-2xl bg-white p-4 ring-1 ring-zinc-900/[0.06]" style={{ boxShadow: CARD_SHADOW }}>
          <div className="flex items-start gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-semibold text-white">11</span>
            <div className="flex-1">
              <p className="text-[10px] font-semibold text-zinc-900">Part (b)(ii) <span className="font-normal text-zinc-500">· 3 marks</span></p>
              <div className="mt-1.5 rounded-xl bg-zinc-50 p-2.5 text-[11px] text-zinc-800">Find the exact area of the triangle.</div>
              <p className="mt-2 text-[11.5px] leading-[1.7] text-zinc-700">Using <M>A</M> = ½<M>ab</M> sin <M>C</M>, the area is 7√3 square centimetres.</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {MARK_PILLS.slice(0, 3).map((p) => (
                    <span key={p.label} className="flex h-6 items-center gap-1 rounded-full bg-white px-2 text-[9px] font-medium text-zinc-700 ring-1 ring-zinc-200"><span className="h-1.5 w-1.5 rounded-full" style={{ background: p.dot }} />{p.label}</span>
                  ))}
                </div>
                <motion.span animate={{ scale: step === 2 ? 0.95 : 1 }} className="flex h-7 items-center gap-1 rounded-full bg-amber-50 pl-0.5 pr-2.5 text-[10px] font-medium text-amber-900 ring-1 ring-amber-200">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white"><IsaacFace mood="happy" size={16} /></span>Ask Isaac
                </motion.span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-3 space-y-2 opacity-60">
          {[0, 1].map((i) => <div key={i} className="h-10 rounded-2xl bg-white ring-1 ring-zinc-900/[0.06]" />)}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute bottom-4 right-4 z-40 flex h-[380px] w-[300px] flex-col overflow-hidden rounded-2xl bg-[#FAFAF9] ring-1 ring-zinc-900/[0.08]"
            style={{ boxShadow: '0 30px 60px -20px rgba(24,24,27,0.45)' }}
            initial={reduce ? false : { opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          >
            <div className="flex items-center gap-2 border-b border-zinc-200/70 px-3 py-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50"><IsaacFace mood={mood} size={24} /></span>
              <div>
                <p className="text-[11px] font-semibold text-zinc-900">Isaac</p>
                {step === 4
                  ? <motion.p className="text-[9px] font-medium text-amber-600" animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1, repeat: Infinity }}>Thinking…</motion.p>
                  : <p className="text-[9px] text-zinc-500">Q11 Part (b)(ii)</p>}
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2 overflow-hidden p-3">
              <AnimatePresence>
                {step >= 3 && (
                  <motion.div className="self-end text-right" initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ type: 'spring', bounce: 0, duration: 0.45 }}>
                    <p className="mb-0.5 text-[7px] font-semibold uppercase tracking-wider text-zinc-400">Q11 Part (b)(ii)</p>
                    <p className="inline-block max-w-[220px] rounded-2xl rounded-br-md bg-zinc-900 px-3 py-2 text-left text-[10.5px] leading-snug text-white">Why do we use ½ab sin C here?</p>
                  </motion.div>
                )}
              </AnimatePresence>
              {step === 4 && (
                <div className="flex items-end gap-1.5">
                  <IsaacFace mood="thinking" size={18} />
                  <div className="flex gap-1 rounded-2xl rounded-bl-md bg-zinc-100 px-3 py-2.5">
                    {[0, 1, 2].map((i) => <motion.span key={i} className="h-1.5 w-1.5 rounded-full bg-zinc-400" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }} />)}
                  </div>
                </div>
              )}
              {streaming && (
                <div className="flex items-end gap-1.5">
                  <div className="shrink-0"><IsaacFace mood={mood} size={18} /></div>
                  <motion.div layout className="max-w-[232px] rounded-2xl rounded-bl-md bg-zinc-100 px-3 py-2 text-[10.5px] leading-[1.55] text-zinc-800">
                    {ISAAC_REPLY.slice(0, visible).map((tk, i) => (
                      <motion.span key={i} initial={reduce ? false : { opacity: 0, filter: 'blur(3px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 0.3 }}
                        className={tk.br ? 'mt-1 block' : ''}>
                        {tk.f === 'b' ? <b>{tk.t} </b>
                          : tk.f === 'm' ? <span style={{ fontFamily: MATH_FONT }}>{tk.t}</span>
                            : tk.f === 'trap' ? <span className="mt-1.5 block border-t border-zinc-200 pt-1.5 text-[10px] font-semibold text-amber-700">{tk.t}</span>
                              : <>{tk.t} </>}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              )}
            </div>
            <div className="flex items-center gap-1.5 border-t border-zinc-200/70 p-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl text-zinc-500 ring-1 ring-zinc-200"><Lightbulb size={12} /></span>
              <span className="flex h-7 flex-1 items-center rounded-xl bg-white px-2.5 text-[10px] text-zinc-400 ring-1 ring-zinc-200">Ask Isaac…</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-zinc-900 text-white"><ArrowUp size={12} /></span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Cursor x={step >= 1 ? 640 : 520} y={step >= 1 ? 222 : 400} visible={step >= 1 && step < 3} pressed={step === 2} />
    </div>
  );
}

/* ---------------------- scene 5: build a paper ---------------------- */

function Checkbox({ on }: { on: boolean }) {
  return (
    <motion.span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full" initial={false}
      animate={{ backgroundColor: on ? '#18181B' : '#FFFFFF', boxShadow: on ? 'inset 0 0 0 1.5px #18181B' : 'inset 0 0 0 1.5px #D4D4D8', scale: on ? [1, 0.85, 1.1, 1] : 1 }}
      transition={{ duration: 0.3 }}>
      {on && <Check size={9} strokeWidth={3.5} className="text-white" />}
    </motion.span>
  );
}

function BuilderScene({ active }: { active: boolean }) {
  const { step, reduce } = useCues(active, [900, 1500, 2100, 2800, 3500, 3900], 9500);
  const ticks = [step >= 2, step >= 3, step >= 4];
  const nSel = ticks.filter(Boolean).length;
  const generated = step >= 6;
  const groups = [
    { g: '∫', name: 'Calculus', count: 24, items: ['Differentiation', 'Applications of Differentiation'], idx: [0, 1] },
    { g: 'sin θ', name: 'Trigonometry', count: 18, items: ['Trigonometric Functions'], idx: [2] },
  ];
  const cursorAt: [number, number][] = [[480, 380], [168, 168], [168, 196], [168, 274], [168, 274], [604, 432], [604, 432]];
  const [cx, cy] = cursorAt[Math.min(step, 6)];
  return (
    <div className="relative h-full">
      <AppHeader active="Practise by Topic" />
      <AnimatePresence mode="wait" initial={false}>
        {!generated ? (
          <motion.div key="pick" className="mx-auto max-w-[480px] px-6 pt-4" exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }} transition={{ duration: 0.3, ease: EASE }}>
            <p className="flex items-center gap-1.5 text-[10px] font-medium text-zinc-500"><span className="h-1.5 w-1.5 rounded-full" style={{ background: SUBJECT.adv.color }} />Mathematics Advanced</p>
            <p className="mt-1 text-[20px] font-semibold leading-none tracking-[-0.03em] text-zinc-900">Choose your topics</p>
            <div className="mt-3 space-y-2">
              {groups.map((gr) => {
                const sel = gr.idx.filter((i) => ticks[i]).length;
                return (
                  <div key={gr.name} className="rounded-2xl bg-white p-3 ring-1 ring-zinc-900/[0.06]" style={{ boxShadow: CARD_SHADOW }}>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 min-w-7 items-center justify-center rounded-[10px] bg-zinc-100 px-1 text-[11px] text-zinc-700" style={{ fontFamily: MATH_FONT }}>{gr.g}</span>
                      <div className="flex-1">
                        <p className="text-[11px] font-semibold text-zinc-900">{gr.name}</p>
                        <p className="text-[9px] text-zinc-500">{gr.count} questions{sel ? ` · ${sel} selected` : ''}</p>
                      </div>
                      <ChevronDown size={12} className="text-zinc-400" />
                    </div>
                    <div className="mt-2 space-y-1 pl-1">
                      {gr.items.map((it, k) => (
                        <div key={it} className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5">
                          <Checkbox on={ticks[gr.idx[k]]} />
                          <span className="text-[11px] text-zinc-800">{it}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
              <div className="flex items-center gap-2.5 rounded-2xl bg-white p-3 opacity-70 ring-1 ring-zinc-900/[0.06]">
                <span className="flex h-7 w-7 items-center justify-center rounded-[10px] bg-zinc-100 text-[11px] text-zinc-700" style={{ fontFamily: MATH_FONT }}>eˣ</span>
                <p className="text-[11px] font-semibold text-zinc-900">Exponentials &amp; Logarithms</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="paper" className="mx-auto max-w-[520px] px-6 pt-4" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <p className="flex items-center gap-1.5 text-[10px] font-medium text-zinc-500"><span className="h-1.5 w-1.5 rounded-full" style={{ background: SUBJECT.adv.color }} />Advanced</p>
            <p className="mt-1 text-[20px] font-semibold leading-none tracking-[-0.03em] text-zinc-900">Practise by dot point</p>
            <div className="mt-2 flex items-center gap-1.5">
              {['Differentiation', 'Applications of Differentiation', 'Trigonometric Functions'].map((c) => <span key={c} className="rounded-full bg-zinc-100 px-2 py-0.5 text-[9px] text-zinc-700">{c}</span>)}
            </div>
            <p className="mt-1.5 text-[10px] text-zinc-500">12 questions · 38 marks</p>
            <div className="mt-3 space-y-2">
              {[
                ['1', 'Differentiate f(x) = 3x⁴ − 2x² + 5.', '2 marks'],
                ['2', 'Find the stationary points of y = x³ − 3x² and determine their nature.', '4 marks'],
                ['3', 'Solve 2 sin x = 1 for 0 ≤ x ≤ 2π.', '3 marks'],
                ['4', 'Find the equation of the tangent to y = x³ − 2x + 1 at x = 2.', '3 marks'],
              ].map(([n, q, m], i) => (
                <motion.div key={n} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-zinc-900/[0.06]" style={{ boxShadow: CARD_SHADOW }}
                  initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 + i * 0.08, ease: EASE }}>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-semibold text-white">{n}</span>
                  <p className="flex-1 truncate text-[11px] text-zinc-800" style={{ fontFamily: i % 2 ? undefined : undefined }}>{q}</p>
                  <span className="rounded-full px-1.5 py-0.5 text-[8px] text-zinc-600 ring-1 ring-zinc-200">{m}</span>
                  <span className="rounded-full bg-white px-2 py-1 text-[9px] font-medium text-zinc-900 ring-1 ring-zinc-200">Show solution</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {nSel > 0 && !generated && (
          <motion.div className="absolute inset-x-0 bottom-0 z-30 flex justify-center pb-4 pt-10" style={{ background: 'linear-gradient(to top, #F8F7F4 40%, rgba(248,247,244,0))' }}
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}>
            <div className="flex items-center gap-4 rounded-full bg-zinc-900 py-1.5 pl-4 pr-1.5 text-white shadow-2xl">
              <span className="text-[10px]"><b><Ticker value={nSel} /> topic{nSel > 1 ? 's' : ''}</b> · about <Ticker value={nSel * 4} /> questions</span>
              <span className="text-[10px] text-zinc-400">Clear</span>
              <motion.span animate={{ scale: step === 5 ? 0.94 : 1 }} className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-zinc-900">Practise</motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Cursor x={cx} y={cy} visible={step >= 1 && !generated} pressed={step === 2 || step === 3 || step === 4 || step === 5} />
    </div>
  );
}

/* --------------------------- device + tour -------------------------- */

const SCENES = [
  { url: 'practicepapers.io', Comp: DashboardScene },
  { url: 'practicepapers.io/papers/advanced-01', Comp: SolutionScene },
  { url: 'practicepapers.io/papers/advanced-01#solutions', Comp: MarkingScene },
  { url: 'practicepapers.io/papers/advanced-01#solutions', Comp: IsaacScene },
  { url: 'practicepapers.io/topics', Comp: BuilderScene },
];

function useFit(ref: React.RefObject<HTMLDivElement | null>) {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return scale;
}

// Mount only the selected final frame. Keeping this a separate tree also
// cancels in-flight springs and layout animations on a preference change.
function StillScene({ index }: { index: number }) {
  const { Comp } = SCENES[index];
  return (
    <MotionConfig isStatic>
      <Comp active />
    </MotionConfig>
  );
}

function Device({ index }: { index: number }) {
  const reduce = useReducedMotion();
  const fitRef = useRef<HTMLDivElement>(null);
  const scale = useFit(fitRef);
  const { url, Comp } = SCENES[index];
  const inView = useInView(fitRef, { amount: 0.3 });
  return (
    <div className="tour-device">
      <div className="tour-glow" aria-hidden />
      <div className="tour-frame">
        <div className="tour-chrome">
          <span className="tour-dots"><i /><i /><i /></span>
          {reduce ? <span className="tour-url">{url}</span> : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={url} className="tour-url" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>{url}</motion.span>
            </AnimatePresence>
          )}
        </div>
        <div ref={fitRef} className="relative w-full overflow-hidden bg-[#F8F7F4]" style={{ aspectRatio: W / H, fontFamily: "'Outfit', 'Inter', sans-serif", letterSpacing: '0.01em' }}>
          <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
            {reduce
              ? <StillScene key={index} index={index} />
              : <motion.div key={index} className="absolute inset-0" initial={{ opacity: 0.75 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, ease: EASE }}>
                  <Comp active={inView} />
                </motion.div>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SceneScreen({ index }: { index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const fitRef = useRef<HTMLDivElement>(null);
  const scale = useFit(fitRef);
  const { url, Comp } = SCENES[index];
  return (
    <div ref={ref} className="tour-device">
      <div className="tour-glow" aria-hidden />
      <div className="tour-frame">
        <div className="tour-chrome"><span className="tour-dots"><i /><i /><i /></span><span className="tour-url">{url}</span></div>
        <div ref={fitRef} className="relative w-full overflow-hidden bg-[#F8F7F4]" style={{ aspectRatio: W / H, fontFamily: "'Outfit', 'Inter', sans-serif", letterSpacing: '0.01em' }}>
          <div className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
            {reduce ? <StillScene key={index} index={index} /> : <Comp active={inView} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface TourChapter {
  mobileScene?: React.ReactNode;
  title: React.ReactNode;
  body: React.ReactNode;
}

export function ProgressTour() {
  return (
    <ProductTour
      scenes={[0, 2]}
      chapters={[
        {
          title: 'Pick up where you left off.',
          body: <p>Your dashboard keeps your papers, scores and next topic together. Return to a timed paper, or open a saved paper for a quick practice session.</p>,
        },
        {
          title: 'Turn a missed mark into your next question.',
          body: <p>Mark your working against the solution. Your weak areas show where you lost marks, so you can practise the exact skills that need another go.</p>,
        },
      ]}
    />
  );
}

export function ProductTour({ chapters, scenes }: { chapters: TourChapter[]; scenes?: number[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const sceneFor = (i: number) => (scenes ? scenes[i] : i);
  const copy = useRef<HTMLDivElement>(null);
  // A short chapter can be fully on screen alongside its neighbour. Follow
  // the one nearest the centre, even when scrolling upwards or resizing.
  useEffect(() => {
    const column = copy.current;
    if (!column) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
      } else detach();
    });
    function update() {
      const bounds = column?.getBoundingClientRect();
      if (!bounds?.height || !column) return;
      const centre = window.innerHeight / 2 - bounds.top;
      let next = 0;
      for (const [i, child] of Array.from(column.children).entries()) {
        if ((child as HTMLElement).offsetTop <= centre) next = i;
      }
      setActive(next);
    }
    function detach() {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    }
    observer.observe(column);
    return () => { observer.disconnect(); detach(); };
  }, []);
  return (
    <>
      {/* Desktop: sticky lit screen, copy scrolls past it */}
      <div className="tour-desktop">
        <div ref={copy} className="tour-copy">
          {chapters.map((c, i) => (
            <motion.div key={i} className="tour-step"
              animate={{ opacity: reduce || active === i ? 1 : 0.72 }} transition={{ duration: reduce ? 0.15 : 0.4 }}>
              <div className="tour-rail" aria-hidden><span data-on={active === i} /></div>
              <h3 className="feature-copy-headline">{c.title}</h3>
              <div className="feature-copy-body">{c.body}</div>
            </motion.div>
          ))}
        </div>
        <div className="tour-stage" aria-hidden="true">
          <div className="tour-sticky">
            <Device index={sceneFor(active)} />
            <div className="tour-progress" aria-hidden>
              {chapters.map((_, i) => <span key={i} data-on={active === i} />)}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: copy, then its screen */}
      <div className="tour-mobile">
        {chapters.map((c, i) => (
          <div key={i} className="tour-mobile-step">
            <h3 className="feature-copy-headline">{c.title}</h3>
            <div className="feature-copy-body">{c.body}</div>
            <div aria-hidden="true">
              {c.mobileScene ?? <SceneScreen index={sceneFor(i)} />}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/** Ambient lit screen that cycles through every scene on its own. */
export function ProductShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const DURATIONS = [6500, 9000, 8500, 12000, 8500];
  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % SCENES.length), DURATIONS[index]);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, inView, reduce]);
  return (
    <div ref={ref}>
      <Device index={index} />
      <div className="tour-progress">
        {SCENES.map((_, i) => (
          <button key={i} type="button" aria-label={`Show scene ${i + 1}`} aria-pressed={index === i} onClick={() => setIndex(i)}>
            <span data-on={index === i} />
          </button>
        ))}
      </div>
    </div>
  );
}

export const TOUR_CSS = `
  .feature-copy-headline { font-family: 'Instrument Serif', Georgia, serif; font-weight: 400; letter-spacing: -0.01em; color: #F2F2F7; font-size: clamp(30px, 3vw, 42px); line-height: 1.08; margin-bottom: 20px; text-wrap: balance; }
  .feature-copy-body { font-size: 16px; color: #B4B4C3; line-height: 1.8; max-width: 60ch; }
  .tour-desktop { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 72px; max-width: 1280px; margin: 0 auto; }
  .tour-copy { position: relative; padding: 8vh 0 24vh; }
  .tour-step { min-height: 78vh; display: flex; flex-direction: column; justify-content: center; position: relative; padding-left: 28px; }
  .tour-rail { position: absolute; left: 0; top: 50%; height: 120px; width: 2px; transform: translateY(-50%); background: rgba(199, 210, 254, 0.12); border-radius: 2px; overflow: hidden; }
  .tour-rail span { display: block; width: 100%; height: 100%; background: #818CF8; transform-origin: top; }
  .tour-stage { position: relative; }
  .tour-sticky { position: sticky; top: calc(50vh - 280px); padding: 40px 0; }
  .tour-device { position: relative; }
  .tour-glow {
    position: absolute; inset: 8% -6% -14% -6%; z-index: 0; pointer-events: none;
    background: radial-gradient(60% 55% at 50% 45%, rgba(248, 247, 244, 0.22) 0%, rgba(129, 140, 248, 0.20) 38%, rgba(79, 70, 229, 0) 72%);
    filter: blur(40px);
  }
  .tour-frame {
    position: relative; z-index: 1; border-radius: 18px; overflow: hidden;
    background: #111118; padding: 0 6px 6px;
    box-shadow: 0 0 0 1px rgba(199, 210, 254, 0.14), 0 60px 120px -40px rgba(0, 0, 0, 0.95), 0 0 80px -20px rgba(129, 140, 248, 0.35);
  }
  .tour-frame > div:last-child { border-radius: 12px; }
  .tour-chrome { display: flex; align-items: center; gap: 12px; height: 36px; padding: 0 10px; }
  .tour-dots { display: flex; gap: 6px; }
  .tour-dots i { width: 10px; height: 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.14); display: block; }
  .tour-url { flex: 1; text-align: center; font-size: 11px; color: #8C8C9E; background: rgba(255, 255, 255, 0.05); border-radius: 999px; padding: 4px 12px; margin-right: 48px; }
  .tour-progress { display: flex; gap: 6px; justify-content: center; margin-top: 28px; }
  .tour-progress button { display: grid; place-items: center; padding: 0; width: 32px; height: 32px; cursor: pointer; }
  .tour-progress span { width: 28px; height: 4px; background: #A5B4FC; display: block; clip-path: inset(0 10px round 4px); opacity: .35; }
  .tour-progress span[data-on="true"] { clip-path: inset(0 round 4px); opacity: 1; }
  .tour-rail span[data-on="false"] { transform: scaleY(0); }
  @media (prefers-reduced-motion: no-preference) {
    .tour-progress span { transition: clip-path 200ms cubic-bezier(.23,1,.32,1), opacity 160ms ease; }
    .tour-rail span { transition: transform 240ms cubic-bezier(.23,1,.32,1); }
  }
  .tour-mobile { display: none; }
  @media (max-width: 1023px) {
    .tour-desktop { display: none; }
    .tour-mobile { display: flex; flex-direction: column; gap: 96px; }
    .tour-mobile-step .tour-device { margin: 32px -14px 0; }
    .tour-frame { border-radius: 14px; padding: 0 4px 4px; }
    .tour-chrome { height: 28px; }
    .tour-url { font-size: 9px; margin-right: 24px; }
  }
`;
