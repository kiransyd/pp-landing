import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Seo, SITE_CSS, SiteNav, SiteFooter, breadcrumbLd, SITE_URL } from './site-chrome';
import { SignupLink } from './signup-link';
import { courseIds, courses, courseLink, examLink, studyPath } from '@/lib/study';
import { lessons } from '@/lib/lessons';
import { MathSketch } from './MathSketch';
import s from './study.module.css';

export function StudyPage({
  title,
  path,
  lead,
  children,
  action,
  demo,
  standard = false,
  eyebrow = 'NSW HSC Mathematics',
  schema = [],
}: {
  title: string;
  path: string;
  lead: string;
  children: ReactNode;
  action?: ReactNode;
  demo?: ReactNode;
  standard?: boolean;
  eyebrow?: string;
  schema?: Record<string, unknown>[];
}) {
  return (
    <>
      <Seo
        title={title + ' | PracticePapers.io'}
        description={lead}
        path={path}
        css={SITE_CSS}
        jsonLd={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: title, path },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: title,
            url: SITE_URL + path,
            description: lead,
            inLanguage: 'en-AU',
          },
          ...schema,
        ]}
      />
      <SiteNav />
      <header className={s.pageHead}>
        <div className={s.eyebrow}>{eyebrow}</div>
        <h1>{title}</h1>
        <p>{lead}</p>
        <div className={s.actions}>
          <SignupLink location={'guide_' + path.split('/')[1]} className="btn-primary">
            {standard ? 'Sign up for updates' : 'Start practising free'} <ArrowRight size={16} />
          </SignupLink>
          {action}
        </div>
        <small>
          {standard
            ? 'Standard 2 papers are coming soon.'
            : 'Free during early access. No credit card required.'}
        </small>
      </header>
      {demo}
      <article className={s.content}>
        <div className={s.lesson}>{children}</div>
      </article>
      <section className={s.close}>
        <h2>{standard ? 'Get ready for Standard 2.' : 'One question is a good start.'}</h2>
        <p>
          {standard
            ? 'Choose Standard 2 during setup to hear when papers are ready.'
            : 'Start a paper at your own pace. Your account keeps track of the topics you want to come back to.'}
        </p>
        <SignupLink location="guide_end" className="btn-primary">
          Create a free account <ArrowRight size={16} />
        </SignupLink>
      </section>
      <SiteFooter />
    </>
  );
}

export function CourseLinks() {
  return (
    <div className={s.links}>
      {courseIds.map((id) => (
        <Link key={id} href={courseLink(id)}>
          {courses[id].name}
        </Link>
      ))}
    </div>
  );
}

export function ExamTable() {
  return (
    <div className={s.table}>
      <table>
        <caption style={{ textAlign: 'left', marginBottom: 12 }}>
          2027 NSW HSC written exams. Each course also has 10 minutes of reading time.
        </caption>
        <thead>
          <tr>
            <th scope="col">NESA source</th>
            <th scope="col">Writing time</th>
            <th scope="col">Marks</th>
            <th scope="col">Sections I / II</th>
          </tr>
        </thead>
        <tbody>
          {courseIds.map((id) => {
            const c = courses[id];
            return (
              <tr key={id}>
                <th scope="row">
                  <a href={examLink(id)}>{c.name}</a>
                </th>
                <td>{c.hours}</td>
                <td>{c.marks}</td>
                <td>
                  {c.first} / {c.marks - c.first}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function TopicLinks() {
  return (
    <div className={s.links}>
      {Object.entries(lessons).map(([key, lesson]) => (
        <Link key={key} href={studyPath(key)}>
          {lesson.name}
        </Link>
      ))}
    </div>
  );
}

export function Example({ topic }: { topic: string }) {
  const item = lessons[topic];
  return (
    <div className={s.example}>
      <h3>{item.problem}</h3>
      <ol>
        {item.steps.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
      <p>
        <strong>Watch for this mistake.</strong> {item.trap}
      </p>
      <details>
        <summary>{item.tryIt}</summary>
        <p>{item.solution}</p>
      </details>
    </div>
  );
}

export function TopicPage({ topic }: { topic: string }) {
  const item = lessons[topic],
    c = courses[item.course];
  return (
    <StudyPage
      title={'HSC Maths ' + c.name + ' • ' + item.name}
      lead={item.explanation}
      path={studyPath(topic)}
      standard={item.course === 'standard-2'}
      eyebrow="Worked example and practice question"
    >
      <section>
        <h2>{item.question}</h2>
        <Example topic={topic} />
      </section>
      {topic === c.guide && (
        <section>
          <h2>Check it on the graph</h2>
          <MathSketch course={item.course} />
        </section>
      )}
      <section>
        <h2>Keep practising</h2>
        <div className={s.links}>
          <Link href={courseLink(item.course)}>{c.name} guide</Link>
          <Link href={studyPath(item.related)}>{lessons[item.related].name}</Link>
          <Link href="/hsc-maths-topic-questions/">More topic questions</Link>
          {item.samples && <Link href="/hsc-maths-worked-solutions/">Six worked solutions</Link>}
          <a href={examLink(item.course)}>NESA exam specifications</a>
        </div>
      </section>
    </StudyPage>
  );
}
