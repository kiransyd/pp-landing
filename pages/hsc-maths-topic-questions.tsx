import { lessons } from '@/lib/lessons';
import { courses, studyPath } from '@/lib/study';
import s from '@/components/study.module.css';
import Link from 'next/link';
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="HSC maths questions by topic"
      path="/hsc-maths-topic-questions/"
      lead="Remember that question you left blank in trials? Find the topic here. Work through one example, then give a similar question a go."
    >
      <h2>What do you want to work on?</h2>
      {Object.entries(lessons).map(([key, item]) => (
        <div className={s.example} key={key}>
          <strong>{courses[item.course].name}</strong>
          <h3>
            <Link href={studyPath(key)}>{item.name}</Link>
          </h3>
          <p>{item.problem}</p>
          <details>
            <summary>Give me a starting point</summary>
            <p>{item.steps[0]}</p>
          </details>
        </div>
      ))}
      <Link href="/hsc-maths-worked-solutions/">Check the six demo answers</Link>
    </StudyPage>
  );
}
