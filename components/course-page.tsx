import Link from 'next/link';
import { StudyPage, CourseLinks } from './StudyPage';
import { courseLink, courses, examLink, studyPath, type Course } from '@/lib/study';
import { MathSketch } from './MathSketch';
import s from './study.module.css';

const practice = {
  advanced: {
    question: 'At which x-value does y = x² − 4x + 3 have gradient 2?',
    working: [
      'Differentiate to get dy/dx = 2x − 4.',
      'Put 2x − 4 = 2, so 2x = 6 and x = 3.',
      'Check by moving the tangent to x = 3. The line should rise two units for each unit across.',
    ],
    follow: 'What is the gradient at x = 1?',
    answer: '2(1) − 4 = −2. The curve is falling there.',
  },
  'extension-1': {
    question: 'Find t so that a = (2, 2) and b = (t, −1) are perpendicular.',
    working: [
      'The dot product of perpendicular vectors is zero.',
      'Set 2t + 2(−1) = 0. This gives t = 1.',
      'Move the endpoint until t = 1. The two arrows should meet at a right angle.',
    ],
    follow: 'What is the resultant when t = 1?',
    answer: 'Add components to get (3, 1). Its length is √10.',
  },
  'extension-2': {
    question: 'Find the smallest positive integer n for which iⁿ(3 + 2i) is back at 3 + 2i.',
    working: [
      'The point is non-zero, so divide through by 3 + 2i to get iⁿ = 1.',
      'The first four positive powers of i are i, −1, −i and 1.',
      'The first return is at n = 4. On the diagram this is a full turn.',
    ],
    follow: 'Which point is opposite the start?',
    answer: 'At n = 2 the point is −3 − 2i, halfway around the circle.',
  },
  'standard-2': {
    question: 'When does a $1,000 balance first exceed $1,300 at 5% interest compounded annually?',
    working: [
      'With no other transactions, the balance after n years is $1,000 × 1.05ⁿ.',
      'After five years it is $1,276.28, rounded to cents.',
      'After six years it is $1,340.10. The balance grows every year, so year six is the first time it exceeds $1,300.',
    ],
    follow: 'Why does the annual increase get bigger?',
    answer: 'Each year the same percentage applies to a larger starting balance.',
  },
};
export function CoursePage({ id }: { id: Course }) {
  const c = courses[id];
  const exercise = practice[id];
  const waiting = id === 'standard-2';
  const name = 'HSC Maths ' + c.name;
  const format =
    'The 2027 ' +
    name +
    ' written exam is worth ' +
    c.marks +
    ' marks. You have ' +
    c.hours +
    ' of writing time plus 10 minutes of reading time. Section I is worth ' +
    c.first +
    ' marks and Section II is worth ' +
    (c.marks - c.first) +
    '.';
  return (
    <StudyPage
      title={name + (waiting ? ' study guide' : ' practice papers')}
      path={courseLink(id)}
      lead={c.lead}
      standard={waiting}
      schema={[
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            [c.focus, c.tip],
            ['How long is the ' + c.name + ' exam?', format],
            [exercise.follow, exercise.answer],
          ].map(([name, text]) => ({
            '@type': 'Question',
            name,
            acceptedAnswer: { '@type': 'Answer', text },
          })),
        },
      ]}
      action={
        <a className={s.secondary} href="#example">
          Try an example
        </a>
      }
      eyebrow={'NSW · 2027 HSC' + (waiting ? ' · Preview' : '')}
    >
      <section className={s.grid} id="example">
        <div>
          <h2>{c.focus}</h2>
          <p>{c.tip}</p>
          <Link href={studyPath(c.guide)}>Explore this topic</Link>
        </div>
        <MathSketch course={id} />
      </section>
      <section>
        <h2>Worked example</h2>
        <div className={s.example}>
          <h3>{exercise.question}</h3>
          <ol>
            {exercise.working.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
          <details>
            <summary>{exercise.follow}</summary>
            <p>{exercise.answer}</p>
          </details>
        </div>
      </section>
      <section>
        <h2>How long is the {c.name} exam?</h2>
        <p>{format}</p>
        <a href={examLink(id)}>NESA {c.name} exam specifications</a>
      </section>
      <section>
        <h2>What should I revise?</h2>
        <p>
          Start with a topic where you can explain the first step but struggle to finish. Try two questions,
          compare your working and retry the harder one tomorrow.
        </p>
        <ul>
          {c.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className={s.links}>
          <Link href="/hsc-maths-2027/">Compare exam formats</Link>
          <Link href="/hsc-maths-study-planner/">Build a study plan</Link>
          <Link href="/hsc-maths-past-papers/">Find official papers</Link>
        </div>
        <CourseLinks />
      </section>
    </StudyPage>
  );
}
