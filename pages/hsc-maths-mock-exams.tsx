import PracticeDemo from '@/components/sample/PracticeDemo';
import s from '@/components/study.module.css';
import { ExamTable, CourseLinks } from '@/components/StudyPage';
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="HSC maths mock exams"
      path="/hsc-maths-mock-exams/"
      lead="Try a short Advanced challenge with three questions in 90 seconds. Create an account to sit full timed practice papers and review your marks."
      action={
        <a className={s.secondary} href="#features">
          Try the sample
        </a>
      }
      demo={<PracticeDemo initialSection="Timed exam" />}
    >
      <section>
        <h2>How do I run a full mock exam?</h2>
        <ol>
          <li>Pick your course and set aside uninterrupted writing and reading time.</li>
          <li>Attempt the paper under timed conditions. Leave hints and solutions until you finish.</li>
          <li>Mark your working, then rebuild one missed step without looking.</li>
        </ol>
        <ExamTable />
        <CourseLinks />
      </section>
    </StudyPage>
  );
}
