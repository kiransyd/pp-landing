import Link from 'next/link';
import { StudyPage, CourseLinks } from '@/components/StudyPage';
import { courseIds, courses } from '@/lib/study';
import s from '@/components/study.module.css';

export default function PastPapers() {
  return (
    <StudyPage
      title="HSC maths past papers"
      path="/hsc-maths-past-papers/"
      lead="Download official exam papers and marking guidelines from NESA. For extra practice, use PracticePapers’ original HSC-style questions with worked solutions."
      action={
        <a className={s.secondary} href="#downloads">
          Find NESA papers
        </a>
      }
    >
      <section id="downloads">
        <h2>Where can I download official papers?</h2>
        <p>
          Choose a course, open a year and look for the exam paper and marking guidelines. Standard 1 and
          Standard 2 share a page, so check the PDF title.
        </p>
        <ul>
          {courseIds.map((id) => (
            <li key={id}>
              <a
                href={
                  'https://www.nsw.gov.au/education-and-training/nesa/curriculum/hsc-exam-papers/mathematics-' +
                  courses[id].path
                }
              >
                NESA Mathematics {courses[id].name} papers
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Can I use older papers for the 2027 HSC?</h2>
        <p>
          Yes, for topics that still match your syllabus. The first HSC exams for the 2024 maths syllabuses
          are in 2027. Use the new specifications to check exam timing, sections and marks before you attempt
          a mock exam.
        </p>
        <Link href="/hsc-maths-2027/">Compare the four 2027 exam formats</Link>
      </section>
      <section>
        <h2>How should I mark a past paper?</h2>
        <ol>
          <li>Attempt the paper before opening the marking guidelines.</li>
          <li>
            Underline the first line where your reasoning diverges from the sample method. Check whether your
            alternative method meets the marking criteria.
          </li>
          <li>Choose a related question and redo that step without looking at the answer.</li>
        </ol>
        <CourseLinks />
      </section>
    </StudyPage>
  );
}
