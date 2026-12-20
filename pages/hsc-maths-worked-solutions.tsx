import Link from 'next/link';
import { studyPath } from '@/lib/study';
import { Diagram } from '@/components/sample/Diagram';
import { questions } from '@/components/sample/questions';
import s from '@/components/study.module.css';
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="HSC maths worked solutions"
      path="/hsc-maths-worked-solutions/"
      lead="Got a different answer? Compare one line at a time across six Advanced questions on triangle area, stationary points and probability."
    >
      <Link href="/#features">Try the questions first</Link>
      {questions.map((q, i) => (
        <section className={s.example} key={i}>
          <h2>
            {i + 1}. {q.label}
          </h2>
          <p>{q.ask}</p>
          <Diagram id={i} solved />
          <ol>
            {q.steps.map(([caption, math]) => (
              <li key={caption}>
                {caption}
                <span className={s.formula}>{math}</span>
              </li>
            ))}
          </ol>
          <p>
            <strong>Answer · {q.options[q.answer]}</strong>
          </p>
          <p>{q.trap}</p>
          <Link href={studyPath(q.topic.toLowerCase())}>More {q.topic.toLowerCase()} practice</Link>
        </section>
      ))}
    </StudyPage>
  );
}
