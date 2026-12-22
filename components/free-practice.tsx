import posthog from 'posthog-js';
import { useState } from 'react';
import { pageCourse } from '@/lib/appLink';
import { SignupLink } from './signup-link';
import styles from './free-practice.module.css';

const examples = {
  advanced: {
    label: 'Advanced · Differentiation', topic: '11.4',
    prompt: 'What is the gradient of the tangent to y = x² + 3x at x = 2?',
    options: ['4', '7', '10', '14'], answer: '7',
    steps: ['Differentiate each term. The gradient function is 2x + 3.', 'Substitute x = 2 to get 2 × 2 + 3 = 7.'],
  },
  standard2: {
    label: 'Standard 2 · Annuities', topic: '12.3',
    prompt: 'You deposit $200 at the end of each year. The account earns 5% interest annually. What is the balance just after the second deposit?',
    options: ['$400', '$410', '$420', '$430.50'], answer: '$410',
    steps: ['Only the first deposit earns a year of interest. It grows to $200 × 1.05 = $210.', 'Add the second deposit of $200 to get $410.'],
  },
  extension1: {
    label: 'Extension 1 · Binomial theorem', topic: '11.5',
    prompt: 'What is the coefficient of x² in the expansion of (1 + 2x)⁵?',
    options: ['10', '20', '40', '80'], answer: '40',
    steps: ['Choose two of the five factors to supply 2x. There are 5 × 4 ÷ 2 = 10 ways.', 'Each pair contributes (2x)² = 4x². The coefficient is 10 × 4 = 40.'],
  },
  extension2: {
    label: 'Extension 2 · Complex numbers', topic: '12.3',
    prompt: 'If z = 1 + i, what is z⁴?',
    options: ['−4', '4', '−4i', '4i'], answer: '−4',
    steps: ['Square once. Since i² = −1, z² = 1 + 2i + i² = 2i.', 'Square again to get z⁴ = (2i)² = 4i² = −4.'],
  },
};

export function FreeQuestion({ path }: { path?: string }) {
  const [choice, choose] = useState('');
  const course = (path && pageCourse(path)) || 'advanced';
  const item = examples[course];
  function answerQuestion(option: string) {
    if (!choice) posthog.capture('sample_answered', { course, topic: item.topic, surface: path ? 'course' : 'home' });
    choose(option);
  }
  return (
    <section className={styles.panel} id="free-question" aria-labelledby="sample-title">
      <p className={styles.label}>{item.label} · No account needed</p>
      <h2 id="sample-title">{item.prompt}</h2>
      <div role="group" aria-label="Choose your answer" className={styles.choices}>
        {item.options.map(option => (
          <button type="button" key={option} aria-pressed={choice === option} onClick={() => answerQuestion(option)}>{option}</button>
        ))}
      </div>
      <div aria-live="polite">
        {choice && <div className={styles.solution}>
          <strong>{choice === item.answer ? 'Correct!' : 'The answer is ' + item.answer + '.'} Worked solution</strong>
          <ol>{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
          <p><a href="https://blog.practicepapers.io/blog/hsc-maths-by-topic/#worksheet">Try another question on a free worksheet</a></p>
          <SignupLink location="sample_solution" course={course} topic={item.topic}>Practise this topic free →</SignupLink>
        </div>}
      </div>
    </section>
  );
}

const references = [
  ['Advanced', 'advanced', '2026', 'Applying derivatives', '19', '3'],
  ['Standard 2', 'standard', '2025', 'Critical path', '19(a)', '2'],
  ['Extension 1', 'extension-1', '2026', 'Vectors', '11(d)', '2'],
  ['Extension 2', 'extension-2', '2026', 'Mechanics', '12(d)', '3'],
];

export function PastPaperSample() {
  const [filter, setFilter] = useState('');
  const rows = references.filter(row => row.join(' ').toLowerCase().includes(filter.trim().toLowerCase()));
  return (
    <section className={styles.panel} aria-labelledby="reference-title">
      <h2 id="reference-title">Find a past HSC question</h2>
      <input type="search" aria-label="Filter by course, topic or year" placeholder="Filter by course, topic or year" value={filter} onChange={e => setFilter(e.target.value)} />
      <table>
        <thead><tr><th scope="col">NESA exam</th><th scope="col">Topic</th><th scope="col">Q</th><th scope="col">Marks</th></tr></thead>
        <tbody>{rows.map(([course, slug, year, topic, number, marks]) => (
          <tr key={slug}>
            <th scope="row"><a href={'https://www.nsw.gov.au/education-and-training/nesa/curriculum/hsc-exam-papers/mathematics-' + slug + '/' + year}>{course} {year}</a></th>
            <td>{topic}</td><td>{number}</td><td>{marks}</td>
          </tr>
        ))}</tbody>
      </table>
      <p role="status">{rows.length ? rows.length + (rows.length === 1 ? ' question' : ' questions') + ' · ' + rows.reduce((sum, row) => sum + Number(row[5]), 0) + ' marks' : 'No matches in this sample.'}</p>
      <p><a href="https://blog.practicepapers.io/blog/hsc-maths-past-papers/#question-finder">Search the full question finder →</a></p>
    </section>
  );
}
