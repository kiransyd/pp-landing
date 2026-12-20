import PracticeDemo from '@/components/sample/PracticeDemo';
import s from '@/components/study.module.css';
import { ExamTable, CourseLinks } from '@/components/StudyPage';
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="HSC maths mock exams"
      path="/hsc-maths-mock-exams/"
      lead="Do you finish at home but run out of time in the exam? Start small with three Advanced questions in 90 seconds. Afterwards, you can take as long as you like to review."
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
