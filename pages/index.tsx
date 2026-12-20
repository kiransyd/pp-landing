import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import Image from 'next/image';
import { ArrowRight, ChevronDown, Pause, Play } from 'lucide-react';
import { Seo, SITE_CSS, SiteNav, SiteFooter, SITE_URL, PaperSheet } from '@/components/site-chrome';
import { SignupLink } from '@/components/signup-link';
import { courseIds, courses, courseLink } from '@/lib/study';
import { HomeTour, IsaacAtNight } from '@/components/HomeTour';
import { TOUR_CSS } from '@/components/product-tour';
import h from '@/components/home.module.css';
import PracticeDemo from '@/components/sample/PracticeDemo';
import s from '@/components/study.module.css';

const thoughts = [
  {
    thought: 'It makes sense in class. Then I go blank.',
    reply:
      'You can follow every line on the board. Then the numbers change in trials and you don’t know how to start. Try just the first line here. Isaac can give you a clue if you need one.',
    href: '#features',
    action: 'Try a hint with Isaac',
  },
  {
    thought: 'Everyone’s done more papers than me.',
    reply:
      'It’s hard to open the group chat and see “just finished my fifth paper”. Try picking one question you’ve been putting off. Getting that one to make sense is a good night’s work.',
    href: '#features',
    action: 'Try one question',
  },
  {
    thought: 'I studied so hard. How did I still get that mark?',
    reply:
      'It hurts to put in the hours and still feel disappointed. When you’re ready, look at one question from your paper. Find the first line where your working went a different way. That’s where to start next time.',
    href: '/hsc-maths-topic-questions/',
    action: 'Find a question on that topic',
  },
  {
    thought: 'I know the maths. I keep running out of time.',
    reply:
      'Try three questions with the clock on. Practise making one decision early. If you’re stuck, move on and come back to it. Afterwards, see which question took the most thought.',
    href: '/hsc-maths-mock-exams/',
    action: 'Try the 90-second challenge',
  },
];

const faqs = [
  [
    'Why use PracticePapers if I can download past papers for free?',
    'Official NESA papers are great for a full rehearsal. Here you can also pick one topic across papers, see the working, ask Isaac about a step and track your progress over time.',
  ],
  [
    'Can I try a question without an account?',
    'Yes. Try six Advanced questions, a timed challenge or a printable worksheet on this page. Create an account to practise full papers and track new attempts across sessions.',
  ],
  [
    'Is PracticePapers free?',
    'Yes. Early access is free and requires no credit card. We’ll announce pricing before paid plans start.',
  ],
  [
    'Which HSC maths courses can I practise?',
    'Mathematics Advanced, Extension 1 and Extension 2 papers are available. Standard 2 papers are coming soon.',
  ],
  [
    'Are these official NESA past papers?',
    'PracticePapers offers HSC-style practice and worked solutions. For official exam papers, use the NESA links in the past papers guide.',
  ],
  [
    'How does Isaac help?',
    'Ask for a clue, a breakdown of a solution or an explanation in your language. Isaac is an AI tutor and can make mistakes. The sample here uses prepared replies.',
  ],
  [
    'How do I prepare for the 2027 HSC?',
    'Use the 2027 course guide to check timing and syllabus topics. Start with one weak topic, then sit a full timed paper and review your marks.',
  ],
];

function StudyNight() {
  const reduce = useReducedMotion();
  const film = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = film.current;
    if (!video) {
      setStarted(false);
      return;
    }
    let visible = false;
    function sync() {
      if (!video) return;
      if (visible && !document.hidden && !paused) {
        void video.play().catch(() => {
          // Autoplay can be blocked by low-power mode. Keep the poster visible.
          if (video === film.current && visible && !document.hidden) setPaused(true);
        });
      } else video.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    return () => {
      visible = false;
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, [reduce, paused]);

  return (
    <>
      <div className={s.night} aria-hidden="true">
        <Image src="/hero-poster.jpg" width={1924} height={1076} alt="" priority unoptimized />
        {!reduce && (
          <video
            ref={film}
            src="/study-night.mp4"
            playsInline
            muted
            loop
            preload="none"
            onPlaying={() => setStarted(true)}
            onError={() => setStarted(false)}
            data-playing={started}
          />
        )}
      </div>
      {!reduce && started && (
        <button
          type="button"
          className={s.filmControl}
          aria-label={paused ? 'Play background animation' : 'Pause background animation'}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="HSC Maths Practice Papers & Worked Solutions | PracticePapers.io"
        description="Practise NSW HSC Maths Advanced, Extension 1 and Extension 2 with timed papers, worked solutions and hints from Isaac. Try a question or sign up free."
        path="/"
        css={SITE_CSS + TOUR_CSS}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'PracticePapers.io',
            url: SITE_URL + '/',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web browser',
            offers: { '@type': 'Offer', price: 0, priceCurrency: 'AUD', url: SITE_URL + '/pricing/' },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(([name, text]) => ({
              '@type': 'Question',
              name,
              acceptedAnswer: { '@type': 'Answer', text },
            })),
          },
        ]}
      />
      <SiteNav />
      <header className={s.hero}>
        <div className={s.heroInner}>
          <div className={s.pitch}>
            <h1>
              <em>Band 6</em> maths students don’t always study more. <span>They practise differently.</span>
            </h1>
            <p>
              Find out where you’re losing marks with HSC maths practice papers, worked solutions and a hint
              from Isaac when you’re stuck.
            </p>
            <div className={s.actions}>
              <SignupLink location="hero" className="btn-primary">
                Start practising free <ArrowRight size={18} />
              </SignupLink>
              <a href="#features" className={s.secondary}>
                Try a question
              </a>
            </div>
            <small>Free during early access. No credit card required.</small>
          </div>
          <StudyNight />
        </div>
      </header>

      <PaperSheet>
        <section className={s.paper}>
          <div className={s.wrap}>
            <div className={s.story}>
              <div className={`${s.thoughts} ph-no-capture`}>
                <h2>
                  You’ve put in the hours.
                  <br />
                  <em>So why doesn’t it feel like enough?</em>
                </h2>
                {thoughts.map(({ thought, reply, href, action }, i) => (
                  <details key={thought} name="thoughts" open={i === 0}>
                    <summary>
                      {thought}
                      <ChevronDown size={20} aria-hidden="true" />
                    </summary>
                    <p>{reply}</p>
                    <Link href={href}>
                      {action} <ArrowRight size={16} />
                    </Link>
                  </details>
                ))}
              </div>
              <div className={s.portrait}>
                <Image src="/student.jpeg" alt="" fill sizes="(max-width: 960px) 94vw, 760px" />
              </div>
            </div>
          </div>
        </section>
      </PaperSheet>
      <PracticeDemo />
      <HomeTour />
      <IsaacAtNight />
      <PaperSheet>
        <section className={h.trust}>
          <div className={h.desk}>
            <Image
              src="/social-desk.jpg"
              alt="Checking working on a practice paper with a green pen"
              fill
              sizes="(max-width: 760px) 94vw, 470px"
            />
          </div>
          <div>
            <h2>
              Practice that feels like <em>the real exam.</em>
            </h2>
            <p>
              Choose a paper for the 2027 NSW HSC syllabus. Work through it on paper, then check each line
              against the worked solutions. You can also practise one topic at a time.
            </p>
            <div className={h.guides}>
              {courseIds.map((id) => {
                const c = courses[id];
                return (
                  <Link key={id} href={courseLink(id)}>
                    <strong>{c.name}</strong>
                    <span>
                      {id === 'standard-2'
                        ? 'Guide · Papers coming soon'
                        : c.hours + ' writing · ' + c.marks + ' marks'}
                    </span>
                    <ArrowRight size={16} />
                  </Link>
                );
              })}
            </div>
            <small>Free during early access. No credit card required.</small>
          </div>
        </section>
        <section className={s.faq} id="faq">
          <div className={s.wrap}>
            <h2>Before you start</h2>
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            <div className={s.links}>
              <Link href="/hsc-maths-2027/">2027 exam guide</Link>
              <Link href="/hsc-maths-past-papers/">Official past paper links</Link>
              <Link href="/pricing/">Pricing</Link>
            </div>
          </div>
        </section>
      </PaperSheet>
      <section className={`${s.close} ${s.hall}`}>
        <Image src="/examhall.jpeg" alt="" fill sizes="100vw" />
        <h2>
          Imagine sitting here,
          <br />
          <em>knowing where to start.</em>
        </h2>
        <p>
          Start with one question tonight. Create a free account to keep your progress and come back to it
          tomorrow.
        </p>
        <SignupLink location="close_cta" className="btn-primary">
          Create my free account <ArrowRight size={17} />
        </SignupLink>
      </section>
      <SiteFooter />
    </>
  );
}
