"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { containerVariant, itemVariant, CountUp } from '@/components/site-chrome';

/* ================================================================== *
 *  Signature interactive demos, shared across pages:
 *   - IsaacAnimatedPanel : streaming AI-tutor chat with an animated face
 *   - AnimatedSolutionDemo : "Reveal Solution" cursor interaction
 *   - NotebookMockup : handwritten working with self-marking animation
 *  SIGNATURE_CSS holds the styles these rely on.
 * ================================================================== */

/* ---- Isaac animated face -------------------------------------------------- */
function IsaacFace({ mood }: { mood: 'happy' | 'thinking' | 'talking' }) {
  const [mouthOpen, setMouthOpen] = useState(false);
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    if (mood !== 'talking') { setMouthOpen(false); return; }
    const interval = setInterval(() => setMouthOpen(o => !o), 400);
    return () => clearInterval(interval);
  }, [mood]);

  useEffect(() => {
    if (mood !== 'talking') { setBlinking(false); return; }
    const timer = setTimeout(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 150);
    }, 2000);
    return () => clearTimeout(timer);
  }, [mood]);

  const pCx = mood === 'thinking' ? -1 : 0;
  const pCy = mood === 'thinking' ? -0.8 : mood === 'talking' ? -0.2 : 0;
  const cheekOp = mood === 'happy' ? 0.35 : mood === 'thinking' ? 0.15 : 0.28;

  return (
    <motion.div animate={{ y: mood === 'thinking' ? 0 : [0, -1, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
      <motion.svg
        width="32" height="32" viewBox="0 0 40 40" fill="none"
        style={{ transformOrigin: 'center', display: 'block' }}
        animate={{ rotate: mood === 'talking' ? [0, 1, -1, 0] : mood === 'thinking' ? -4 : 0 }}
        transition={mood === 'talking' ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
      >
        <rect width="40" height="40" rx="12" fill="#FFDAA6" />
        <circle cx="14" cy="17" r="3.5" fill="#FFFFFF" />
        <circle cx="26" cy="17" r="3.5" fill="#FFFFFF" />
        <motion.ellipse fill="#2D2B3D" animate={{ cx: 14 + pCx, cy: 17 + pCy, rx: 2.5, ry: blinking ? 0.25 : 2.5 }} transition={{ duration: 0.15 }} />
        <motion.ellipse fill="#2D2B3D" animate={{ cx: 26 + pCx, cy: 17 + pCy, rx: 2.5, ry: blinking ? 0.25 : 2.5 }} transition={{ duration: 0.15 }} />
        <circle cx="13" cy="16" r="1" fill="#fff" opacity="0.8" />
        <circle cx="25" cy="16" r="1" fill="#fff" opacity="0.8" />
        <motion.ellipse cx="12" cy="21" rx="4" ry="2.5" fill="#FFBCBC" animate={{ opacity: cheekOp }} transition={{ duration: 0.3 }} />
        <motion.ellipse cx="28" cy="21" rx="4" ry="2.5" fill="#FFBCBC" animate={{ opacity: cheekOp }} transition={{ duration: 0.3 }} />
        <motion.path d="M15 24 Q20 28 25 24" stroke="#C75A3A" strokeWidth="2" strokeLinecap="round" fill="none" animate={{ opacity: mood === 'happy' ? 1 : 0 }} transition={{ duration: 0.2 }} />
        <motion.path d="M17 24.5 Q20 25.5 23 24.5" stroke="#C75A3A" strokeWidth="2" strokeLinecap="round" fill="none" animate={{ opacity: mood === 'thinking' ? 1 : 0 }} transition={{ duration: 0.2 }} />
        <motion.path d="M15 24 Q20 28 25 24" stroke="#C75A3A" strokeWidth="2" strokeLinecap="round" fill="none" animate={{ opacity: mood === 'talking' && !mouthOpen ? 1 : 0 }} transition={{ duration: 0.1 }} />
        <motion.path d="M16 23.5 Q20 27 24 23.5" stroke="#C75A3A" strokeWidth="2" strokeLinecap="round" fill="#E8735A" animate={{ opacity: mood === 'talking' && mouthOpen ? 1 : 0 }} transition={{ duration: 0.1 }} />
      </motion.svg>
    </motion.div>
  );
}

const ISAAC_STREAM: Array<{ t: string; f?: 'b' | 'i' | 'tr'; br?: boolean }> = [
  { t: 'Great', f: 'b' }, { t: 'question.', f: 'b' },
  { t: 'Setting' }, { t: 'y = x²', f: 'i' }, { t: 'equal' }, { t: 'to' },
  { t: 'y = 4 − x²', f: 'i' }, { t: 'finds' }, { t: 'where' },
  { t: 'the' }, { t: 'curves' }, { t: 'cross' }, { t: '—' }, { t: 'those' },
  { t: 'are' }, { t: 'your' }, { t: 'integration' }, { t: 'bounds.' },
  { t: 'Think', br: true }, { t: 'of' }, { t: 'it' }, { t: 'this' }, { t: 'way:' },
  { t: 'you' }, { t: "can’t" }, { t: 'calculate' }, { t: 'the' }, { t: 'area' },
  { t: 'between', f: 'i' }, { t: 'two' }, { t: 'curves' }, { t: 'until' },
  { t: 'you' }, { t: 'know' }, { t: 'where', f: 'i' }, { t: 'they', f: 'i' },
  { t: 'meet.', f: 'i' }, { t: 'The' }, { t: 'intersection' }, { t: 'points' },
  { t: 'give' }, { t: 'you' }, { t: 'the' }, { t: 'limits' }, { t: 'of' },
  { t: 'your' }, { t: 'definite' }, { t: 'integral.' },
  { t: 'Common', br: true, f: 'tr' }, { t: 'HSC', f: 'tr' }, { t: 'trap:', f: 'tr' },
  { t: 'students', f: 'tr' }, { t: 'forget', f: 'tr' }, { t: 'to', f: 'tr' },
  { t: 'check', f: 'tr' }, { t: 'which', f: 'tr' }, { t: 'curve', f: 'tr' },
  { t: 'is', f: 'tr' }, { t: 'on', f: 'tr' }, { t: 'top.', f: 'tr' },
];

export function IsaacAnimatedPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isInView = useInView(panelRef, { margin: '-100px', once: true });
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mood, setMood] = useState<'happy' | 'thinking' | 'talking'>('happy');
  const [showUserMsg, setShowUserMsg] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [streamCount, setStreamCount] = useState(0);
  const [showPills, setShowPills] = useState(false);

  useEffect(() => {
    if (isInView && !hasPlayedOnce) { setHasPlayedOnce(true); setIsPlaying(true); }
  }, [isInView, hasPlayedOnce]);

  const handleMouseEnter = () => { if (!isPlaying) setIsPlaying(true); };

  useEffect(() => {
    if (!isPlaying) return;
    setShowUserMsg(false); setShowResponse(false); setStreamCount(0); setShowPills(false); setMood('happy');
    const timers = [
      setTimeout(() => setShowUserMsg(true), 1000),
      setTimeout(() => setMood('thinking'), 2500),
      setTimeout(() => {
        setMood('talking'); setShowResponse(true);
        let count = 0;
        streamRef.current = setInterval(() => {
          count++; setStreamCount(count);
          if (count >= ISAAC_STREAM.length) { clearInterval(streamRef.current!); streamRef.current = null; }
        }, 70);
      }, 3500),
      setTimeout(() => setMood('happy'), 8500),
      setTimeout(() => setShowPills(true), 9000),
      setTimeout(() => setIsPlaying(false), 9500),
    ];
    return () => {
      timers.forEach(clearTimeout);
      if (streamRef.current) { clearInterval(streamRef.current); streamRef.current = null; }
    };
  }, [isPlaying]);

  const firstTrapIdx = ISAAC_STREAM.findIndex(tk => tk.f === 'tr');

  return (
    <div ref={panelRef} style={{ minHeight: 440, cursor: isPlaying ? 'default' : 'pointer', width: '100%', display: 'flex', justifyContent: 'center' }} onMouseEnter={handleMouseEnter} title={isPlaying ? '' : 'Hover to replay'}>
      <motion.div
        className="isaac-panel"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{
          opacity: 1, scale: 1,
          boxShadow: mood === 'thinking'
            ? ['0 0 0px 0px rgba(139,92,246,0), 0 30px 60px -15px rgba(0,0,0,0.12)', '0 0 0px 4px rgba(139,92,246,0.5), 0 20px 40px -10px rgba(139,92,246,0.3)', '0 0 0px 0px rgba(139,92,246,0), 0 30px 60px -15px rgba(0,0,0,0.12)']
            : '0 0 0px 0px rgba(0,0,0,0), 0 30px 60px -15px rgba(0,0,0,0.12)',
          borderColor: mood === 'thinking' ? ['rgba(0,0,0,0.06)', 'rgba(139,92,246,0.6)', 'rgba(0,0,0,0.06)'] : 'rgba(0,0,0,0.06)',
        }}
        transition={{
          type: 'spring', stiffness: 420, damping: 32,
          boxShadow: mood === 'thinking' ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.5 },
          borderColor: mood === 'thinking' ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.5 },
        }}
      >
        <div className="isaac-header">
          <IsaacFace mood={mood} />
          <div>
            <div className="isaac-header-name">Isaac</div>
            <div className="isaac-header-status">AI Maths Tutor</div>
          </div>
        </div>
        <div className="isaac-body">
          <AnimatePresence>
            {showUserMsg && (
              <motion.div key="user-msg" className="isaac-user-msg" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ type: 'spring', bounce: 0, duration: 0.5 }}>
                Why do we set the two equations equal to each other first?
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {showResponse && (
              <motion.div key="bot-msg" className="isaac-bot-msg" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                {ISAAC_STREAM.slice(0, streamCount).map((tk, i) => (
                  <React.Fragment key={i}>
                    {tk.br && i > 0 && (
                      i === firstTrapIdx
                        ? <span style={{ display: 'block', marginTop: 8, paddingTop: 8, borderTop: '1px solid rgba(0,0,0,0.06)' }} />
                        : <span style={{ display: 'block', marginTop: 8 }} />
                    )}
                    {tk.f === 'b' ? <strong>{tk.t} </strong>
                      : tk.f === 'i' ? <em>{tk.t} </em>
                      : tk.f === 'tr' ? <span style={{ color: '#D97706', fontWeight: 600, fontSize: 12 }}>{tk.t} </span>
                      : <>{tk.t} </>}
                  </React.Fragment>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {showPills && (
            <motion.div key="pills" className="language-pills-wrap" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <div className="language-pills-label">Explain in your language</div>
              <div className="language-pills">
                {['العربية', '中文', 'हिन्दी', 'Tiếng Việt', '한국어', '日本語'].map((lang, i) => (
                  <motion.span key={lang} className="language-pill" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.3 }}>{lang}</motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ---- Reveal-solution cursor demo ----------------------------------------- */
export function AnimatedSolutionDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: '-100px', once: true });
  const [isRevealed, setIsRevealed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    let isSubscribed = true;
    const runAnimation = async () => {
      await new Promise(r => setTimeout(r, 1000));
      if (!isSubscribed) return;
      while (isSubscribed) {
        setIsRevealed(false); setIsClicked(false); setIsHovered(false);
        await new Promise(r => setTimeout(r, 1500)); if (!isSubscribed) break;
        setIsHovered(true);
        await new Promise(r => setTimeout(r, 600)); if (!isSubscribed) break;
        setIsClicked(true);
        await new Promise(r => setTimeout(r, 150)); if (!isSubscribed) break;
        setIsClicked(false); setIsHovered(false); setIsRevealed(true);
        await new Promise(r => setTimeout(r, 4500));
      }
    };
    runAnimation();
    return () => { isSubscribed = false; };
  }, [isInView]);

  return (
    <motion.div ref={containerRef} style={{ width: '100%', maxWidth: '340px', position: 'relative', zIndex: 1, margin: '0 auto' }} variants={containerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      <motion.div variants={itemVariant} style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)', marginBottom: '12px', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: '#09090B', background: '#F4F4F5', padding: '4px 8px', borderRadius: '4px' }}>Question 14b</span>
          <span style={{ fontSize: '11px', color: '#A1A1AA', fontWeight: 500 }}>4 marks</span>
        </div>
        <div style={{ fontSize: '12px', color: '#18181B', lineHeight: 1.6, marginBottom: '16px', fontWeight: 500 }}>
          Find the exact area enclosed between the curves <br />
          <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontSize: '14px' }}>y = x²</span> and <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontSize: '14px' }}>y = 4 − x²</span>.
        </div>
        <motion.div animate={{ scale: isClicked ? 0.96 : (isHovered ? 1.02 : 1), backgroundColor: (isHovered || isClicked) ? '#27272A' : '#18181B' }} transition={{ duration: 0.15 }} style={{ width: '100%', color: '#fff', fontSize: '11px', fontWeight: 600, padding: '10px 0', borderRadius: '6px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"></path><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7Z"></path></svg>
          Reveal Solution
        </motion.div>
        <AnimatePresence>
          {!isRevealed && (
            <motion.div
              initial={{ x: 120, y: 150, opacity: 0 }}
              animate={{ x: isHovered ? 0 : 120, y: isHovered ? 0 : 150, opacity: isHovered ? 1 : 0, scale: isClicked ? 0.85 : 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ x: { type: 'spring', damping: 20, stiffness: 100 }, y: { type: 'spring', damping: 20, stiffness: 100 }, opacity: { duration: 0.2 }, scale: { duration: 0.1 } }}
              style={{ position: 'absolute', bottom: '10px', right: '40%', zIndex: 10, pointerEvents: 'none', transformOrigin: 'top left' }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 6px 12px rgba(139, 92, 246, 0.4))' }}>
                <path d="M5.5 3.5L16.5 14L11.5 15L8 20.5L5.5 3.5Z" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {isRevealed && (
          <motion.div initial={{ opacity: 0, height: 0, scale: 0.95 }} animate={{ opacity: 1, height: 'auto', scale: 1 }} exit={{ opacity: 0, height: 0, scale: 0.95 }} transition={{ type: 'spring', bounce: 0, duration: 0.5 }} style={{ overflow: 'hidden' }}>
            <div style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.97) 0%, rgba(250,250,250,0.97) 100%)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '12px', padding: '20px', boxShadow: '0 20px 40px -10px rgba(16, 185, 129, 0.1)', position: 'relative', marginTop: '12px' }}>
              <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', width: '2px', height: '12px', background: 'rgba(16, 185, 129, 0.3)' }} />
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#059669', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                Step 1: Find points of intersection
              </div>
              <div style={{ fontSize: '12px', color: '#52525B', lineHeight: 1.6, fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', background: 'rgba(255,255,255,0.7)', padding: '12px', borderRadius: '6px', border: '1px solid rgba(0,0,0,0.04)', textAlign: 'center' }}>
                x² = 4 − x² <br /> 2x² = 4 <br /> x = ±√2
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---- Notebook hero mockup (self-marking handwriting) --------------------- */
export function NotebookMockup() {
  return (
    <div className="note-stage">
      <div className="note-glow" />
      <motion.div
        className="notebook-mockup"
        initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
        transition={{ type: 'spring', bounce: 0, duration: 1, delay: 0.2 }}
      >
        <motion.div className="notebook-inner" animate={{ y: [-4, 4, -4], rotate: [-1.5, -0.5, -1.5] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}>
          <div className="notebook-page">
            <div className="notebook-top-margin" />
            <div className="notebook-margin" />
            <div className="notebook-content">
              <div className="handwritten-line" style={{ color: '#09090B', fontWeight: 700, fontSize: '24px', marginBottom: '8px' }}>
                Q: Find the derivative of f(x) = x² sin(x)
              </div>
              <div className="handwritten-line" style={{ position: 'relative' }}>
                <span style={{ color: '#2563EB', zIndex: 1 }}>f&apos;(x) = 2x cos(x)</span>
                <motion.svg style={{ position: 'absolute', top: '50%', left: '-10px', width: '220px', height: '40px', transform: 'translateY(-50%)', pointerEvents: 'none', zIndex: 2 }} viewBox="0 0 200 40" preserveAspectRatio="none">
                  <motion.path d="M 5 20 Q 50 5, 100 25 T 160 15 T 195 25" fill="transparent" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }} transition={{ duration: 9, delay: 1, times: [0, 0.08, 0.8, 1], repeat: Infinity }} />
                  <motion.path d="M 190 15 Q 150 35, 90 15 T 30 25 T 10 15" fill="transparent" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }} transition={{ duration: 9, delay: 1.4, times: [0, 0.07, 0.8, 1], repeat: Infinity }} />
                </motion.svg>
                <motion.div style={{ position: 'absolute', right: '40px', top: '8px', color: '#DC2626', fontSize: '16px', fontWeight: 'bold', zIndex: 3 }} animate={{ opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 0.8], rotate: -15 }} transition={{ duration: 9, delay: 1.8, times: [0, 0.05, 0.8, 1], repeat: Infinity }}>
                  Product Rule!
                </motion.div>
              </div>
              <motion.div className="handwritten-line" style={{ marginTop: '16px', color: '#059669' }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 9, delay: 2.5, times: [0, 0.07, 0.8, 1], repeat: Infinity }}>
                f&apos;(x) = x²(cos x) + 2x(sin x)
              </motion.div>
              <motion.div className="handwritten-line" style={{ color: '#059669' }} animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 9, delay: 3, times: [0, 0.07, 0.8, 1], repeat: Infinity }}>
                f&apos;(x) = x(x cos x + 2 sin x)
              </motion.div>
              <motion.div style={{ position: 'absolute', bottom: '60px', right: '40px', color: '#059669' }} animate={{ opacity: [0, 0.8, 0.8, 0] }} transition={{ duration: 9, delay: 3.8, times: [0, 0.06, 0.8, 1], repeat: Infinity }}>
                <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
                  <motion.path d="M 20 50 L 40 70 L 90 20" stroke="#059669" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" animate={{ pathLength: [0, 1, 1, 0] }} transition={{ duration: 9, delay: 3.8, times: [0, 0.06, 0.8, 1], repeat: Infinity }} />
                  <motion.circle cx="50" cy="50" r="45" stroke="#059669" strokeWidth="4" strokeDasharray="10 10" animate={{ opacity: [0, 0.5, 0.5, 0] }} transition={{ duration: 9, delay: 4.2, times: [0, 0.06, 0.8, 1], repeat: Infinity }} />
                </svg>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ---- Topic browser / dashboard bento ------------------------------------- */
export function TopicBrowserDemo() {
  return (
    <motion.div className="sd-bento" variants={containerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      <motion.div variants={itemVariant} className="sd-bento-card large">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="sd-bento-title">Calculus mastery</div>
            <div className="sd-bento-value"><CountUp to={84} suffix="%" /></div>
            <div className="sd-bento-sub">Average score, trending up</div>
          </div>
          <svg width="48" height="48" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9155" fill="transparent" stroke="rgba(124,58,237,0.12)" strokeWidth="3" />
            <motion.circle cx="18" cy="18" r="15.9155" fill="transparent" stroke="#7c3aed" strokeWidth="3" strokeDashoffset="25" strokeLinecap="round" initial={{ strokeDasharray: '0 100' }} whileInView={{ strokeDasharray: '84 16' }} viewport={{ once: true }} transition={{ duration: 1.5, ease: 'easeOut', delay: 0.4 }} />
          </svg>
        </div>
      </motion.div>
      <motion.div variants={itemVariant} className="sd-bento-card">
        <div className="sd-bento-title" style={{ color: '#3b82f6' }}>Papers done</div>
        <div className="sd-bento-value" style={{ fontSize: 18 }}><CountUp to={12} /> / 30</div>
        <div className="sd-bento-sub">Completion</div>
        <div className="sd-bento-track"><motion.div style={{ height: '100%', background: '#3b82f6', borderRadius: 2 }} initial={{ width: '0%' }} whileInView={{ width: '40%' }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5 }} /></div>
      </motion.div>
      <motion.div variants={itemVariant} className="sd-bento-card">
        <div className="sd-bento-title" style={{ color: '#ea580c' }}>Focus area</div>
        <div className="sd-bento-value" style={{ fontSize: 16 }}>Integration</div>
        <div className="sd-bento-sub">Your weakest topic — start here</div>
      </motion.div>
    </motion.div>
  );
}

/* ---- Weak-areas tracker --------------------------------------------------- */
const WEAK = [
  { label: 'Integration', meta: '42%', level: '2U', color: '#EF4444', w: '42%' },
  { label: 'Complex Numbers', meta: '55%', level: 'E2', color: '#F59E0B', w: '55%' },
  { label: 'Probability', meta: '68%', level: 'E1', color: '#3B82F6', w: '68%' },
  { label: 'Trigonometry', meta: '84%', level: '2U', color: '#10B981', w: '84%' },
];
export function WeakAreasDemo() {
  return (
    <motion.div className="sd-bars" variants={containerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {WEAK.map((r) => (
        <motion.div className="sd-row" key={r.label} variants={itemVariant}>
          <span className="sd-dot" style={{ background: `${r.color}1a` }}><i style={{ background: r.color }} /></span>
          <div className="sd-main">
            <div className="sd-top">
              <span className="sd-label">{r.label}</span>
              <span className="sd-pill">{r.level}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="sd-bar" style={{ flex: 1 }}><motion.div className="sd-fill" style={{ background: r.color }} initial={{ width: '0%' }} whileInView={{ width: r.w }} viewport={{ once: true }} transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }} /></div>
              <span className="sd-meta" style={{ color: r.color }}>{r.meta}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ---- Build-your-own-paper checklist -------------------------------------- */
const BYOP = [
  { t: 'Integration', c: 38, on: true },
  { t: 'Trigonometry', c: 41, on: true },
  { t: 'Vectors', c: 22, on: true },
  { t: 'Complex Numbers', c: 19, on: false },
];
export function BuildYourOwnPaperDemo() {
  return (
    <motion.div className="byop-card" variants={containerVariant} initial="hidden" whileInView="visible" viewport={{ once: true }}>
      <motion.div variants={itemVariant} className="byop-head">Build your paper · pick your topics</motion.div>
      {BYOP.map((r) => (
        <motion.div key={r.t} variants={itemVariant} className={`byop-row${r.on ? ' on' : ''}`}>
          <span className="byop-check">{r.on && <svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
          <span className="byop-topic">{r.t}</span>
          <span className="byop-count">{r.c} questions</span>
        </motion.div>
      ))}
      <motion.div variants={itemVariant} className="byop-bar"><span>Generate paper</span><span className="byop-bar-meta">3 topics · ~24 questions</span></motion.div>
    </motion.div>
  );
}

/* ---- CSS the demos rely on ----------------------------------------------- */
export const SIGNATURE_CSS = `
  /* NOTEBOOK */
  .note-stage { position: relative; width: 100%; max-width: 460px; margin: 0 auto; }
  .note-glow { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 130%; height: 130%; background: radial-gradient(circle at 50% 50%, rgba(124,58,237,0.16) 0%, rgba(59,130,246,0.10) 40%, rgba(245,245,245,0) 70%); filter: blur(40px); z-index: 0; animation: notePulse 8s ease-in-out infinite alternate; }
  @keyframes notePulse { 0% { transform: translate(-50%,-50%) scale(1); opacity: 0.8; } 100% { transform: translate(-50%,-50%) scale(1.05); opacity: 1; } }
  .notebook-mockup { position: relative; z-index: 1; width: 100%; }
  .notebook-inner {
    background: #fdfcf8; border-radius: 4px 16px 16px 4px;
    box-shadow: -5px 0 10px rgba(0,0,0,0.02), 0 24px 60px -12px rgba(0,0,0,0.15), inset 4px 0 12px rgba(0,0,0,0.03);
    overflow: hidden; aspect-ratio: 4.5/5;
    border-left: 3px solid rgba(0,0,0,0.1); border-top: 1px solid rgba(0,0,0,0.05); border-right: 1px solid rgba(0,0,0,0.05); border-bottom: 1px solid rgba(0,0,0,0.05);
  }
  .notebook-page { width: 100%; height: 100%; background-image: repeating-linear-gradient(transparent, transparent 31px, rgba(59,130,246,0.15) 31px, rgba(59,130,246,0.15) 32px); background-size: 100% 32px; background-position: 0 44px; position: relative; }
  .notebook-margin { position: absolute; left: 56px; top: 0; bottom: 0; width: 2px; background-color: rgba(220,38,38,0.35); }
  .notebook-top-margin { position: absolute; left: 0; right: 0; top: 44px; height: 2px; background-color: rgba(59,130,246,0.15); }
  .notebook-content { padding: 56px 30px 40px 72px; font-family: 'Kalam', cursive; font-size: 20px; line-height: 32px; color: #1E3A8A; }
  .handwritten-line { min-height: 32px; display: flex; align-items: center; }

  /* ISAAC PANEL */
  .isaac-panel { width: 100%; max-width: 400px; background: #FFFBF5; border-radius: 16px; box-shadow: 0 30px 60px -15px rgba(0,0,0,0.12), 0 10px 30px -10px rgba(0,0,0,0.06); border: 1px solid rgba(0,0,0,0.06); overflow: hidden; position: relative; z-index: 1; }
  .isaac-header { display: flex; align-items: center; gap: 10px; padding: 14px 18px; border-bottom: 1px solid rgba(0,0,0,0.06); background: rgba(255,255,255,0.6); }
  .isaac-header-name { font-size: 13px; font-weight: 600; color: #09090B; }
  .isaac-header-status { font-size: 10px; color: #71717A; }
  .isaac-body { padding: 18px; display: flex; flex-direction: column; gap: 12px; min-height: 340px; }
  .isaac-user-msg { align-self: flex-end; background: #18181B; color: #fff; font-size: 13px; line-height: 1.6; padding: 10px 14px; border-radius: 12px 12px 4px 12px; max-width: 85%; }
  .isaac-bot-msg { align-self: flex-start; background: #F4F4F5; color: #18181B; font-size: 13px; line-height: 1.65; padding: 12px 14px; border-radius: 12px 12px 12px 4px; max-width: 90%; }
  .isaac-bot-msg strong { font-weight: 600; }
  .language-pills-wrap { padding: 0 18px 16px; }
  .language-pills-label { font-size: 10px; color: #A1A1AA; margin-bottom: 8px; }
  .language-pills { display: flex; flex-wrap: wrap; gap: 6px; }
  .language-pill { font-size: 11px; color: #52525B; background: rgba(0,0,0,0.04); border: 1px solid rgba(0,0,0,0.06); padding: 3px 10px; border-radius: 20px; white-space: nowrap; }

  /* TOPIC BROWSER / DASHBOARD BENTO */
  .sd-bento { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; max-width: 380px; margin: 0 auto; }
  .sd-bento-card { background: #fff; border-radius: 14px; padding: 16px; box-shadow: 0 6px 18px rgba(0,0,0,0.05), inset 0 1px 0 #fff; border: 1px solid rgba(0,0,0,0.04); display: flex; flex-direction: column; justify-content: center; position: relative; overflow: hidden; }
  .sd-bento-card.large { grid-column: span 2; padding: 22px; background: linear-gradient(135deg, #f3effe 0%, #fff 100%); border-color: rgba(124,58,237,0.12); }
  .sd-bento-title { font-size: 11px; font-weight: 600; color: #52525B; margin-bottom: 2px; }
  .sd-bento-value { font-size: 24px; font-weight: 800; color: #09090B; letter-spacing: -0.02em; }
  .sd-bento-sub { font-size: 10px; color: #A1A1AA; margin-top: 4px; }
  .sd-bento-track { margin-top: 8px; height: 3px; background: rgba(59,130,246,0.12); border-radius: 2px; overflow: hidden; }

  /* WEAK-AREAS / TOPIC BARS */
  .sd-bars { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 360px; margin: 0 auto; }
  .sd-row { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid rgba(0,0,0,0.05); border-radius: 12px; padding: 12px 14px; box-shadow: 0 6px 18px rgba(0,0,0,0.04); }
  .sd-dot { width: 30px; height: 30px; border-radius: 9px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }
  .sd-dot i { width: 12px; height: 12px; border-radius: 3px; display: block; }
  .sd-main { flex: 1; min-width: 0; }
  .sd-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 7px; }
  .sd-label { font-size: 12px; font-weight: 600; color: #18181B; }
  .sd-pill { font-size: 10px; font-weight: 600; color: #555; background: #f1f1f1; border: 1px solid rgba(0,0,0,0.04); border-radius: 5px; padding: 2px 6px; }
  .sd-meta { font-size: 11px; font-weight: 700; width: 30px; text-align: right; }
  .sd-bar { height: 6px; border-radius: 3px; background: rgba(0,0,0,0.05); overflow: hidden; }
  .sd-fill { height: 100%; border-radius: 3px; }

  /* BUILD YOUR OWN PAPER */
  .byop-card { width: 100%; max-width: 340px; margin: 0 auto; background: #fff; border: 1px solid rgba(0,0,0,0.06); border-radius: 16px; padding: 18px; box-shadow: 0 20px 50px -20px rgba(0,0,0,0.16); }
  .byop-head { font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: #71717A; margin-bottom: 14px; }
  .byop-row { display: flex; align-items: center; gap: 12px; padding: 11px 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.05); margin-bottom: 8px; background: #fff; }
  .byop-row.on { border-color: rgba(124,58,237,0.35); background: linear-gradient(135deg, rgba(243,239,254,0.8), rgba(255,255,255,0.95)); }
  .byop-check { width: 18px; height: 18px; border-radius: 5px; flex-shrink: 0; border: 1.5px solid #D4D4D8; display: flex; align-items: center; justify-content: center; color: #fff; }
  .byop-row.on .byop-check { background: #7c3aed; border-color: #7c3aed; }
  .byop-topic { flex: 1; font-size: 13px; font-weight: 600; color: #18181B; }
  .byop-count { font-size: 11px; color: #A1A1AA; font-weight: 500; }
  .byop-bar { margin-top: 14px; background: #171717; color: #fff; border-radius: 10px; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 600; }
  .byop-bar-meta { font-size: 11px; color: #A1A1AA; font-weight: 500; }
`;
