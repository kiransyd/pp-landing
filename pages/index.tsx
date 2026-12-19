import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Seo, SITE_CSS, SiteNav, SiteFooter, SITE_URL } from '@/components/site-chrome';
import { SignupLink } from '@/components/signup-link';
import { courseIds, courses, courseLink, type Course } from '@/lib/study';
import { MathSketch } from '@/components/MathSketch';
import PracticeDemo from '@/components/sample/PracticeDemo';
import s from '@/components/study.module.css';

const faqs = [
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

export default function Home() {
  const [course, setCourse] = useState<Course>('advanced');
  const current = courses[course];
  return (
    <>
      <Seo
        title="HSC Maths Practice Papers & Worked Solutions | PracticePapers.io"
        description="Practise NSW HSC Maths Advanced, Extension 1 and Extension 2 with timed papers, worked solutions and hints from Isaac. Try a question or sign up free."
        path="/"
        css={SITE_CSS}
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
      <section className={s.hero}>
        <div className={s.heroInner}>
          <div className={s.pitch}>
            <div className={s.eyebrow}>NSW HSC Maths · Years 11 &amp; 12</div>
            <h1>
              HSC maths practice. <em>Know what to fix next.</em>
            </h1>
            <p>
              Try a timed paper. Check your working line by line. Ask Isaac about the step that cost you a
              mark.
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
          <div className={s.board}>
            <div role="group" aria-label="Explore your course" className={s.switcher}>
              {courseIds.map((id) => (
                <button key={id} aria-pressed={id === course} onClick={() => setCourse(id)}>
                  {courses[id].name}
                </button>
              ))}
            </div>
            <MathSketch course={course} />
            <Link className={s.courseLink} href={courseLink(course)}>
              {current.name}{' '}
              {course === 'standard-2' ? 'guide · Papers coming soon' : 'practice and exam guide'}{' '}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className={s.paper}>
        <div className={s.wrap}>
          <div className={s.story}>
            <div>
              <div className={s.eyebrow}>From your first attempt to your next one</div>
              <h2>
                One small slip.
                <br />A different answer.
              </h2>
              <p>
                It’s easy to use the sloping side of a triangle as its height. See how a tutor would mark that
                line, then try the question yourself.
              </p>
              <Link href="/isaac/">
                See how Isaac explains it <ArrowRight size={16} />
              </Link>
            </div>
            <div className={s.notebook}>
              <div className={s.noteLabel}>Advanced &nbsp; / &nbsp; Trigonometry</div>
              <div className={s.working}>
                <svg
                  viewBox="0 0 192 155"
                  role="img"
                  aria-label="Triangle with sides of 7 and 4 centimetres and an included angle of 60 degrees. The height is perpendicular to the base."
                >
                  <path d="M16 109L60 32L170 109Z" fill="#e6e6ff" stroke="#4338ca" strokeWidth="2.5" />
                  <path
                    d="M60 32V109m0 -10h10v10"
                    fill="none"
                    stroke="#008158"
                    strokeWidth="2.5"
                    strokeDasharray="5 3"
                  />
                  <text x="20" y="58">
                    4
                  </text>
                  <text x="86" y="132">
                    7
                  </text>
                  <text x="35" y="102" fontSize="13">
                    60°
                  </text>
                  <text x="68" y="90" fill="#008158">
                    h
                  </text>
                </svg>
                <div>
                  <del>A = ½ × 7 × 4</del>
                  <span>h = 4 sin 60°</span>
                  <strong>
                    A = 7√3 cm² <Check size={21} />
                  </strong>
                </div>
              </div>
              <div className={s.comment}>Use the perpendicular height here.</div>
            </div>
          </div>
          <div className={s.reasons}>
            <div>
              <b>01</b>
              <h3>Choose your paper</h3>
              <p>
                Practise Advanced, Extension 1 or Extension 2. Build a timed mock exam from the topics you
                choose.
              </p>
            </div>
            <div>
              <b>02</b>
              <h3>Find the missed step</h3>
              <p>
                Compare your method with a worked solution. Ask Isaac for a clue or a different explanation.
              </p>
            </div>
            <div>
              <b>03</b>
              <h3>Know what to redo</h3>
              <p>See which topics need work. Build a worksheet from tricky questions and try them again.</p>
            </div>
          </div>
        </div>
      </section>
      <PracticeDemo />
      <section className={s.faq} id="faq">
        <div className={s.wrap}>
          <div className={s.eyebrow}>Before you start</div>
          <h2>Questions, answered.</h2>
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
      <section className={s.close}>
        <h2>Ready for your first paper?</h2>
        <p>Choose your course and start tracking your progress.</p>
        <SignupLink location="close_cta" className="btn-primary">
          Create my free account <ArrowRight size={17} />
        </SignupLink>
      </section>
      <SiteFooter />
    </>
  );
}
