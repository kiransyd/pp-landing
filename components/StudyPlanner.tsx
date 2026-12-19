import { useState } from 'react';
import Link from 'next/link';
import { courses, courseIds, courseLink, type Course } from '@/lib/study';
import s from './study.module.css';

export function StudyPlanner() {
  const [course, setCourse] = useState<Course>('advanced');
  const [index, pick] = useState(0);
  const [minutes, setMinutes] = useState(30);
  const topic = courses[course].topics[index];
  const attempt = minutes / 2,
    mark = minutes / 3;
  return (
    <section>
      <h2>Plan your next study session</h2>
      <div className={s.grid}>
        <div>
          <label>
            Course
            <select
              value={course}
              onChange={(e) => {
                setCourse(e.target.value as Course);
                pick(0);
              }}
            >
              {courseIds.map((id) => (
                <option key={id} value={id}>
                  {courses[id].name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Topic
            <select value={index} onChange={(e) => pick(Number(e.target.value))}>
              {courses[course].topics.map((name, i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Time available
            <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
              {[18, 30, 60, 90].map((m) => (
                <option key={m} value={m}>
                  {m} minutes
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={s.example} aria-live="polite">
          <h3>
            {topic} · {minutes} min
          </h3>
          <ol>
            <li>
              <b>{attempt} min</b> · Attempt {Math.max(1, Math.floor(attempt / 7))} short{' '}
              {topic.toLowerCase()} {attempt < 14 ? 'question' : 'questions'} without notes.
            </li>
            <li>
              <b>{mark} min</b> · Compare each line with the solution. Circle the first step you couldn’t
              explain.
            </li>
            <li>
              <b>{minutes - attempt - mark} min</b> · Close the solution. Rebuild the hardest step from
              memory.
            </li>
          </ol>
          <Link href={courseLink(course)}>See the {courses[course].name} guide</Link>
        </div>
      </div>
      <h3>What should I do tomorrow?</h3>
      <p>
        Try one fresh question on {topic.toLowerCase()}. If you can explain your method and get the answer
        without help, move on. Otherwise, revisit the step that slowed you down before trying another
        question.
      </p>
      {course === 'standard-2' && (
        <p>Standard 2 papers are coming soon. Use your own questions with this plan.</p>
      )}
    </section>
  );
}
