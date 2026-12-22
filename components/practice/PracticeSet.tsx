'use client';

import { useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Check, ChevronDown, Lightbulb, RotateCcw, X } from 'lucide-react';
import { courses, sets, type Course, type Step } from './questions';
import { Diagram } from './Diagram';
import s from './practice.module.css';

type Props = {
  initial: Course;
  switchable?: boolean;
  onAnswer?: (course: Course, topic: string, correct: boolean, part: number) => void;
  continueLink: (course: Course, topic: string) => ReactNode;
};

type Attempt = { choice?: number; input?: string; checked?: boolean; hint?: boolean };

function numericValue(input = '') {
  const text = input.trim().replace(/^[$]/, '').replace(/−/g, '-');
  if (!/^[+-]?(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+(?:\.[0-9]*)?)$/.test(text)) return;
  return Number(text.replace(/,/g, ''));
}

function isCorrect(step: Step, attempt?: Attempt) {
  return 'value' in step ? numericValue(attempt?.input) === step.value : attempt?.choice === step.correct;
}

function answerText(step: Step) {
  if ('options' in step) return step.options[step.correct];
  if (step.unit === '$') return '$' + step.value.toFixed(2);
  return String(step.value) + (['x', 'n', ''].includes(step.unit) ? '' : ' ' + step.unit);
}

export function PracticeSet({ initial, switchable, onAnswer, continueLink }: Props) {
  const [course, setCourse] = useState(initial);
  const [positions, setPositions] = useState<Partial<Record<Course, number>>>({});
  const [answers, setAnswers] = useState<Record<string, Attempt>>({});
  const head = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const problems = sets[course];
  const total = problems.length * 2;
  const index = positions[course] ?? 0;
  const summary = index === total;
  const number = Math.min(Math.floor(index / 2), problems.length - 1);
  const problem = problems[number];
  const step = problem.parts[index % 2];
  const key = course + index;
  const attempt = answers[key] || {};
  const correct = isCorrect(step, attempt);
  const ready = 'value' in step ? numericValue(attempt.input) !== undefined : attempt.choice !== undefined;
  const firstSkipped = Array.from({ length: total }, (_, i) => i).find((i) => !answers[course + i]?.checked);
  const score = problems.map((problem, i) =>
    problem.parts.reduce((n, part, j) => {
      const answer = answers[course + (2 * i + j)];
      return n + Number(!!answer?.checked && isCorrect(part, answer));
    }, 0),
  );
  const update = (patch: Attempt) => setAnswers((prev) => ({ ...prev, [key]: { ...attempt, ...patch } }));
  function go(next: number) {
    setPositions((prev) => ({ ...prev, [course]: next }));
    requestAnimationFrame(() => {
      head.current?.focus({ preventScroll: true });
      if (head.current && (head.current.getBoundingClientRect().top < 90 || window.innerWidth < 760)) {
        head.current.scrollIntoView({ block: 'start' });
      }
    });
  }
  function check() {
    if (!ready || attempt.checked) return;
    update({ checked: true });
    onAnswer?.(course, problem.topic, correct, index);
    requestAnimationFrame(() => {
      feedback.current?.focus({ preventScroll: true });
      if (feedback.current && feedback.current.getBoundingClientRect().bottom > window.innerHeight - 60) {
        feedback.current.scrollIntoView({ block: 'center' });
      }
    });
  }
  return (
    <section className={s.session} id="free-question" aria-label="Free HSC practice set">
      <div className={s.top}>
        <span className={s.kicker}>
          <span /> Free practice set
        </span>
        {switchable ? (
          <label className={s.select}>
            <select
              aria-label="Practice course"
              value={course}
              onChange={(e) => setCourse(e.target.value as Course)}
            >
              {Object.entries(courses).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown size={15} />
          </label>
        ) : (
          <span>{courses[course]}</span>
        )}
      </div>
      <div className={s.book}>
        <div className={s.bar}>
          <div className={s.steps}>
            {problems.map((q, i) => (
              <button
                key={q.topic}
                type="button"
                aria-label={'Question ' + (i + 1) + ', ' + q.title}
                aria-current={!summary && i === number ? 'step' : undefined}
                onClick={() => go(2 * i)}
              >
                {answers[course + (2 * i + 1)]?.checked && answers[course + 2 * i]?.checked ? (
                  <Check size={15} />
                ) : (
                  i + 1
                )}
              </button>
            ))}
          </div>
          <span>
            {summary
              ? 'Results'
              : 'Question ' +
                (number + 1) +
                ' of ' +
                problems.length +
                '   /   Part ' +
                (index % 2 ? 'b' : 'a')}
          </span>
          <span className={s.tally}>
            {score.reduce((a, b) => a + b, 0)} / {total} correct
          </span>
        </div>
        {summary ? (
          <div className={s.summary}>
            <h2 tabIndex={-1} ref={head}>
              Your {courses[course]} results
            </h2>
            <p>
              You answered {score.reduce((a, b) => a + b, 0)} of {total} parts correctly.
            </p>
            {problems.map((p, i) => (
              <div key={p.topic} className={s.review}>
                <button onClick={() => go(2 * i)}>
                  {p.title} <span>{score[i]} / 2</span>
                </button>
                {continueLink(course, p.topic)}
              </div>
            ))}
            <button
              className={s.next}
              onClick={() => {
                setAnswers(
                  Object.fromEntries(Object.entries(answers).filter(([id]) => !id.startsWith(course))),
                );
                go(0);
              }}
            >
              <RotateCcw size={16} /> Try again
            </button>
          </div>
        ) : (
          <div className={s.spread}>
            <div className={s.problem}>
              <h2 tabIndex={-1} ref={head}>
                {problem.title}
              </h2>
              <p>{problem.given}</p>
              <div className={s.plot}>
                <Diagram kind={problem.diagram} />
              </div>
            </div>
            <div className={s.work}>
              <div className={s.part}>
                Part {index % 2 ? 'b' : 'a'} <span>1 mark</span>
              </div>
              <h3>{step.ask}</h3>
              {'value' in step ? (
                <label className={s.numeric}>
                  <span>Your answer</span>
                  <span data-result={attempt.checked ? (correct ? 'right' : 'wrong') : undefined}>
                    {step.unit === '$' ? '$' : ['x', 'n'].includes(step.unit) ? step.unit + ' = ' : null}
                    <input
                      type="text"
                      maxLength={24}
                      aria-label="Your answer"
                      inputMode={step.value < 0 ? 'text' : 'decimal'}
                      placeholder="Enter a number"
                      value={attempt.input || ''}
                      autoComplete="off"
                      disabled={attempt.checked}
                      onChange={(e) => update({ input: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') check();
                      }}
                    />
                    {!['x', 'n', '$'].includes(step.unit) && step.unit}
                  </span>
                  {attempt.input && !ready && <small>Enter a number without units.</small>}
                </label>
              ) : (
                <div className={s.choices} role="group" aria-label="Choose an answer">
                  {step.options.map((text, i) => {
                    const chosen = attempt.choice === i;
                    const right = attempt.checked && step.correct === i;
                    const wrong = attempt.checked && chosen && !right;
                    return (
                      <button
                        type="button"
                        key={i}
                        aria-pressed={chosen}
                        disabled={attempt.checked}
                        data-result={right ? 'right' : wrong ? 'wrong' : undefined}
                        onClick={() => update({ choice: i })}
                      >
                        <span>
                          {right ? (
                            <Check size={15} />
                          ) : wrong ? (
                            <X size={15} />
                          ) : (
                            String.fromCharCode(65 + i)
                          )}
                        </span>
                        {text}
                      </button>
                    );
                  })}
                </div>
              )}
              {!attempt.checked ? (
                <>
                  {attempt.hint && (
                    <p className={s.hint} role="status">
                      {step.hint}
                    </p>
                  )}
                  <div className={s.actions}>
                    <button
                      className={s.tip}
                      aria-expanded={!!attempt.hint}
                      onClick={() => update({ hint: !attempt.hint })}
                    >
                      <Lightbulb size={17} />
                      {attempt.hint ? 'Hide hint' : 'Get a hint'}
                    </button>
                    <button className={s.next} disabled={!ready} onClick={check}>
                      Check answer <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div
                    className={s.feedback}
                    ref={feedback}
                    tabIndex={-1}
                    role="status"
                    data-correct={correct}
                  >
                    <strong>{correct ? 'Correct. ' : 'The answer is ' + answerText(step) + '. '}</strong>
                    {step.working}
                  </div>
                  <div className={s.actions}>
                    {index % 2 ? (
                      <button onClick={() => go(index - 1)} className={s.tip}>
                        Review part a
                      </button>
                    ) : (
                      <span />
                    )}
                    <button
                      className={s.next}
                      onClick={() => go(index === total - 1 ? (firstSkipped ?? total) : index + 1)}
                    >
                      {index === total - 1
                        ? firstSkipped === undefined
                          ? 'See results'
                          : 'Finish skipped parts'
                        : index % 2
                          ? 'Next question'
                          : 'Continue to part b'}{' '}
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
      <div className={s.foot}>
        <span>Original HSC-style questions · No sign-up required</span>
        {!summary && attempt.checked && continueLink(course, problem.topic)}
      </div>
    </section>
  );
}
