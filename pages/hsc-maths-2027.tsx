import Link from 'next/link';
import { ExamTable, CourseLinks } from '@/components/StudyPage';
import s from '@/components/study.module.css';
import { StudyPage } from '@/components/StudyPage';
export default function Guide() {
  return (
    <StudyPage
      title="2027 HSC maths exam guide"
      path="/hsc-maths-2027/"
      lead="The 2027 HSC is the first exam for the NSW Mathematics 11–12 syllabuses released in 2024. Compare timing and marks for each course."
    >
      <section>
        <h2>How long is each exam?</h2>
        <ExamTable />
      </section>
      <section>
        <h2>How should I use older papers?</h2>
        <p>
          Check the course and syllabus year before you begin. An older question can still help with an
          individual skill. For a full rehearsal, use a paper with the new timing and mark split.
        </p>
        <p>
          For example, Extension 1 has 60 marks in Section II. Reserve time to show your method in multi-step
          questions and leave a few minutes to check units and signs.
        </p>
        <CourseLinks />
        <div className={s.links}>
          <Link href="/hsc-maths-past-papers/">Official NESA past papers</Link>
          <Link href="/hsc-maths-mock-exams/">Try a timed exam</Link>
        </div>
      </section>
    </StudyPage>
  );
}
