import PracticeDemo from '@/components/sample/PracticeDemo';
import s from '@/components/study.module.css';
import Link from 'next/link';
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="Isaac, your HSC maths tutor"
      path="/isaac/"
      lead="Ever wanted to put your hand up after the class had already moved on? Ask Isaac about that one line. You can ask again in your own words or in another language."
      action={
        <a className={s.secondary} href="#features">
          Try the sample
        </a>
      }
      demo={<PracticeDemo />}
    >
      <section>
        <h2>What can I ask Isaac?</h2>
        <p>
          Try “Why did you use sine here?” or “Show me how to start without giving away the answer.” In the
          app, you can ask in your own words and request an explanation in another language.
        </p>
        <p>
          The sample uses prepared replies. Live Isaac can make mistakes, so compare its reasoning with the
          worked solution. Leave personal details out of your questions.
        </p>
        <Link href="/hsc-maths-worked-solutions/">Read the sample solutions</Link>
      </section>
    </StudyPage>
  );
}
