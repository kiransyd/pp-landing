import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  ChartNoAxesColumn,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Clock3,
  GripVertical,
  Plus,
  Printer,
  RotateCcw,
  X,
} from 'lucide-react';
import posthog from 'posthog-js';
import { SignupLink } from '@/components/signup-link';
import { Diagram } from './Diagram';
import { questions, letters, timedSet, score, type Answers, type Question } from './questions';
import s from './sample.module.css';

const sections = ['Practise', 'Timed exam', 'Worksheet', 'Progress'] as const;
type Section = (typeof sections)[number];
const icons = [BookOpen, Clock3, ClipboardList, ChartNoAxesColumn];
const all = questions.map((_, i) => i);
const duration = 90;

type DemoAction =
  | 'started'
  | 'hint_requested'
  | 'question_answered'
  | 'timed_started'
  | 'timed_finished'
  | 'worksheet_created'
  | 'print_clicked';
function capture(action: DemoAction) {
  if (process.env.NEXT_PUBLIC_POSTHOG_KEY)
    posthog.capture('demo_' + action, { page: window.location.pathname });
}

function Isaac({
  question: q,
  solved,
  again,
  highlight,
}: {
  question: Question;
  solved: boolean;
  again: () => void;
  highlight: (on: boolean) => void;
}) {
  const [prompt, setPrompt] = useState('');
  const [step, setStep] = useState(0);
  const prompts = solved
    ? [
        ['check', 'Common mistake'],
        ['why', q.why],
      ]
    : [
        ['hint', 'Give me a hint'],
        ['why', q.why],
      ];
  return (
    <aside className={s.tutor} aria-label="Sample Isaac explanation">
      <div className={s.person}>
        <svg aria-hidden="true" width="41" height="41" viewBox="0 0 40 40">
          <rect width="40" height="40" rx="14" fill="#ffd8a2" />
          <g key={prompt} className={s.enter}>
            <circle cx="13" cy="17" r="5" fill="#fff" />
            <circle cx="27" cy="17" r="5" fill="#fff" />
            <circle cx="14" cy="17" r="2.8" fill="#332f45" />
            <circle cx="26" cy="17" r="2.8" fill="#332f45" />
            <path
              d="M16 26 Q20 30 24 26"
              stroke="#c76039"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </svg>
        <div>
          <strong>Isaac</strong>
          <small>Sample tutor replies</small>
        </div>
      </div>
      {solved ? (
        <>
          <ol aria-live="polite" className={s.steps}>
            {q.steps.slice(0, step + 1).map(([caption, math], i) => (
              <li key={caption} className={s.enter}>
                <span>{i + 1}</span>
                <div>
                  {caption}
                  <div className={s.math}>
                    <strong className={i === 2 ? s.circled : s.ink}>
                      {math}
                      {i === 2 && (
                        <svg aria-hidden="true" viewBox="0 0 160 42" preserveAspectRatio="none">
                          <path pathLength={1} d="M115 4 C50 -3 -3 9 4 24 S155 51 156 19 Q155 1 88 3" />
                        </svg>
                      )}
                    </strong>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {step < 2 ? (
            <button className={s.textAction} onClick={() => setStep(step + 1)}>
              Show next step <ArrowRight size={16} />
            </button>
          ) : (
            <button className={s.textAction} onClick={again}>
              Try a similar question <ArrowRight size={16} />
            </button>
          )}
        </>
      ) : (
        <p className={s.invite}>
          {q.type === 'triangle'
            ? 'Which two sides meet at the marked angle?'
            : q.type === 'curve'
              ? 'What happens to the slope as the curve turns?'
              : 'What changes after you take the first counter out?'}
        </p>
      )}
      <div className={s.prompts}>
        {prompts.map(([key, title]) => (
          <button
            key={key}
            aria-pressed={prompt === key}
            onClick={() => {
              if (prompt !== key) capture('hint_requested');
              highlight(prompt !== key);
              setPrompt(prompt === key ? '' : key);
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {prompt && (
          <p key={prompt} className={s.enter}>
            {prompt === 'hint' ? q.hint : prompt === 'why' ? q.reason : q.trap}
          </p>
        )}
      </div>
    </aside>
  );
}

function Problem({
  id,
  selected,
  choose,
  retry,
  again,
  saved,
  toggle,
  timed,
}: {
  id: number;
  selected?: number;
  choose: (choice: number) => void;
  retry: () => void;
  again: () => void;
  saved: boolean;
  toggle: () => void;
  timed: boolean;
}) {
  const q = questions[id];
  const solved = !timed && selected !== undefined;
  const [highlight, setHighlight] = useState(false);
  const tutor = useRef<HTMLDivElement>(null);
  const [revisiting, setRevisiting] = useState(false);
  return (
    <div className={timed ? s.solo : s.split}>
      <div className={s.question}>
        <div className={s.meta}>
          <span>
            {q.topic} <i>·</i> 1 mark
          </span>
          {!timed && (
            <button
              aria-label={saved ? 'Remove from worksheet' : 'Add to worksheet'}
              onClick={toggle}
              aria-pressed={saved}
              className={s.save}
            >
              {saved ? <Check size={16} /> : <Plus size={16} />} {saved ? 'On worksheet' : 'Worksheet'}
            </button>
          )}
        </div>
        <h3>{q.ask}</h3>
        <Diagram id={id} solved={solved} highlight={highlight} />
        <div role="group" aria-label="Choose an answer" className={s.options}>
          {q.options.map((option, i) => {
            const picked = selected === i;
            const right = solved && i === q.answer;
            const wrong = solved && picked && !right;
            return (
              <button
                key={option}
                aria-pressed={picked}
                aria-disabled={solved}
                data-result={right ? 'right' : wrong ? 'wrong' : picked ? 'selected' : ''}
                onClick={() => !solved && choose(i)}
              >
                <span>{letters[i]}</span>
                {option}
                {right ? <Check size={18} /> : wrong ? <X size={18} /> : null}
              </button>
            );
          })}
        </div>
        <div className={s.feedback} role="status">
          {solved ? (
            <>
              <span>
                <b>
                  {selected === q.answer
                    ? revisiting
                      ? 'You got it this time. '
                      : 'That’s it. '
                    : `You picked ${letters[selected]}. `}
                </b>
                {q.feedback[selected]}
                {selected !== q.answer && <b> The answer is {letters[q.answer]}.</b>}
              </span>{' '}
              <button
                onClick={() => {
                  setHighlight(false);
                  setRevisiting(selected !== q.answer);
                  retry();
                }}
              >
                <RotateCcw size={14} />
                Try again
              </button>
            </>
          ) : timed ? (
            'You can change your answer before finishing.'
          ) : (
            'Choose an answer to check your working.'
          )}
        </div>
        {!timed && (
          <button
            className={s.jump}
            onClick={() => {
              tutor.current?.focus({ preventScroll: true });
              tutor.current?.scrollIntoView({ block: 'start' });
            }}
          >
            <CircleHelp size={16} />
            {solved ? 'See the working' : 'Ask Isaac'}
          </button>
        )}
      </div>
      {!timed && (
        <div ref={tutor} tabIndex={-1} className={s.tutorWrap}>
          <Isaac highlight={setHighlight} key={String(solved)} question={q} solved={solved} again={again} />
        </div>
      )}
    </div>
  );
}

function Progress({ answers, open }: { answers: Answers; open: (id: number) => void }) {
  const marked = all.filter((i) => answers[i] !== undefined);
  const misses = marked.filter((i) => answers[i] !== questions[i].answer);
  const next = misses[0] ?? all.find((i) => answers[i] === undefined);
  return (
    <div className={s.panel}>
      <h3>
        {marked.length ? `${score(marked, answers)} of ${marked.length} correct` : 'Choose a place to start'}
      </h3>
      <p>
        {misses.length
          ? 'Pick one question to revisit. Find the first step that surprised you, then try its partner.'
          : marked.length === 6
            ? 'You got both questions in all three topics. Try explaining one of them tomorrow without the working.'
            : 'Try another question when you’re ready. You’ll see your latest attempt here.'}
      </p>
      {questions.slice(0, 3).map((q, i) => {
        const ids = [i, q.similar];
        const done = ids.filter((id) => answers[id] !== undefined);
        const count = score(done, answers);
        const review = done.find((n) => answers[n] !== questions[n].answer) ?? done[0];
        return (
          <div className={s.row} key={i}>
            <div className={s.grow}>
              <strong>{q.label}</strong>
              <small>{done.length ? `Practising · ${count}/${done.length} correct` : 'Ready to try'}</small>
            </div>
            <div className={s.dots} aria-hidden>
              {ids.map((id) => (
                <span
                  key={id}
                  data-mark={
                    answers[id] === undefined ? '' : answers[id] === questions[id].answer ? 'yes' : 'no'
                  }
                />
              ))}
            </div>
            <button onClick={() => open(review ?? i)}>
              {done.length ? 'Review' : 'Try'} <ArrowRight size={15} />
            </button>
          </div>
        );
      })}
      {next !== undefined && (
        <button className={s.action} onClick={() => open(next)}>
          {misses.length ? 'Review' : 'Try'} {questions[next].topic.toLowerCase()} <ArrowRight size={16} />
        </button>
      )}
      <p className={s.note}>
        In the full app, you can see how you’re doing on each topic over several days. One tricky question is
        only part of the picture.
      </p>
    </div>
  );
}

function Worksheet({
  ids,
  change,
  open,
}: {
  ids: number[];
  change: (ids: number[]) => void;
  open: (id: number) => void;
}) {
  const [undo, setUndo] = useState<number[]>();
  const [drag, setDrag] = useState<number>();
  const [over, setOver] = useState<number>();
  const [announcement, setAnnouncement] = useState('');
  const list = useRef<HTMLDivElement>(null);
  function move(from: number, to: number) {
    if (from === to || to < 0 || to >= ids.length) return;
    if (drag !== undefined && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rows = Array.from(list.current?.querySelectorAll<HTMLElement>('[data-place]') ?? []);
      const before = rows.map((row) => row.getBoundingClientRect().top);
      requestAnimationFrame(() =>
        rows.forEach((row, n) => {
          if (!row.isConnected || typeof row.animate !== 'function') return;
          const delta = before[n] - row.getBoundingClientRect().top;
          if (delta)
            row.animate([{ transform: 'translateY(' + delta + 'px)' }, { transform: 'translateY(0)' }], {
              duration: 180,
              easing: 'cubic-bezier(.23,1,.32,1)',
            });
        }),
      );
    }
    const next = [...ids];
    next.splice(to, 0, ...next.splice(from, 1));
    setUndo(ids);
    change(next);
    setAnnouncement(`Question ${ids[from] + 1} moved to position ${to + 1}.`);
  }
  function cancel() {
    setDrag(undefined);
    setOver(undefined);
  }
  return (
    <div className={s.panel}>
      <h3>My worksheet</h3>
      <div role="status" className="sr-only">
        {announcement}
      </div>
      <p>Choose questions to print. Drag the handles or use the arrows to change their order.</p>
      <div className={s.tools}>
        <button
          onClick={() => {
            setUndo(ids);
            change([...ids, ...all.filter((i) => !ids.includes(i))]);
          }}
          disabled={ids.length === 6}
        >
          Add all six
        </button>
        {undo && (
          <button
            onClick={() => {
              change(undo);
              setUndo(undefined);
            }}
          >
            <RotateCcw size={14} /> Undo
          </button>
        )}
        <button
          disabled={!ids.length}
          onClick={() => {
            capture('print_clicked');
            window.print();
          }}
        >
          <Printer size={16} /> Print {ids.length || ''}
        </button>
      </div>
      <div
        ref={list}
        onKeyDown={(e) => {
          if (e.key === 'Escape') cancel();
        }}
      >
        {ids.map((id, i) => (
          <div key={id} className={s.row} tabIndex={-1} data-place={i} data-over={over === i && drag !== i}>
            <span
              aria-hidden
              className={s.handle}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0) return;
                e.currentTarget.closest<HTMLElement>('[data-place]')?.focus({ preventScroll: true });
                e.currentTarget.setPointerCapture(e.pointerId);
                setDrag(i);
                setOver(i);
              }}
              onPointerMove={(e) => {
                if (drag === undefined) return;
                const row = document
                  .elementFromPoint(e.clientX, e.clientY)
                  ?.closest<HTMLElement>('[data-place]');
                setOver(row ? Number(row.dataset.place) : undefined);
              }}
              onPointerUp={() => {
                if (drag !== undefined && over !== undefined) move(drag, over);
                cancel();
              }}
              onPointerCancel={cancel}
              onLostPointerCapture={cancel}
            >
              <GripVertical size={18} />
            </span>
            <button className={s.grow} onClick={() => open(id)}>
              {i + 1}. {questions[id].label} · Q{id + 1}
            </button>
            <button aria-label={`Move Q${id + 1} up`} disabled={!i} onClick={() => move(i, i - 1)}>
              <ArrowUp size={16} />
            </button>
            <button
              aria-label={`Move Q${id + 1} down`}
              disabled={i === ids.length - 1}
              onClick={() => move(i, i + 1)}
            >
              <ArrowDown size={16} />
            </button>
            <button
              aria-label={`Remove Q${id + 1}`}
              onClick={() => {
                setUndo(ids);
                change(ids.filter((n) => n !== id));
              }}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
      {all
        .filter((id) => !ids.includes(id))
        .map((id) => (
          <div className={s.row} key={id}>
            <button className={s.grow} onClick={() => open(id)}>
              Q{id + 1} · {questions[id].label}
            </button>
            <button
              aria-label={`Add Q${id + 1}`}
              onClick={() => {
                setUndo(ids);
                change([...ids, id]);
              }}
            >
              <Plus size={16} /> Add
            </button>
          </div>
        ))}
      {ids.length > 0 && (
        <div className={s.print}>
          <h2>PracticePapers.io · Mathematics Advanced</h2>
          {ids.map((id, i) => (
            <div key={id}>
              <b>
                {i + 1}. {questions[id].ask}
              </b>
              <Diagram id={id} />
              {questions[id].options.map((o, j) => (
                <span key={o}>
                  {letters[j]}. {o}
                </span>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PracticeDemo({
  initialSection = 'Practise',
  showIntro = true,
}: {
  initialSection?: Section;
  showIntro?: boolean;
}) {
  const started = useRef(false);
  function begin() {
    if (!started.current) {
      started.current = true;
      capture('started');
    }
  }
  const [section, show] = useState<Section>(initialSection);
  const [index, setIndex] = useState(0);
  const [practiceId, remember] = useState(0);
  // Clear the tutor’s local hint and step when resetting from the first question.
  const [session, setSession] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [sheet, setSheet] = useState<number[]>([]);
  function updateSheet(next: number[]) {
    if (!sheet.length && next.length) capture('worksheet_created');
    setSheet(next);
  }
  const [draft, setDraft] = useState<Answers>({});
  const [deadline, setDeadline] = useState<number>();
  const [left, setLeft] = useState(duration);
  const [finished, setFinished] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const anchor = useRef<HTMLDivElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (confirm) cancel.current?.focus({ preventScroll: true });
  }, [confirm]);
  const swipe = useRef<{ x: number; y: number } | undefined>(undefined);
  const running = deadline !== undefined;
  const ids = running ? timedSet : all;
  const id = ids[index];
  function top() {
    const node = anchor.current;
    if (node && node.getBoundingClientRect().top < 72)
      node.scrollIntoView({ block: 'start', behavior: 'instant' });
    node?.focus({ preventScroll: true });
  }
  function navigate(tab: Section, i = 0) {
    if (tab === 'Practise') remember(i);
    show(tab);
    setIndex(i);
    setConfirm(false);
    top();
  }
  function open(id: number) {
    navigate('Practise', id);
  }
  const completing = useRef(false);
  const finish = useCallback(() => {
    if (completing.current) return;
    completing.current = true;
    capture('timed_finished');
    setDeadline(undefined);
    setFinished(true);
    setAnswers((prev) => ({ ...prev, ...draft }));
    setIndex(0);
    setConfirm(false);
  }, [draft]);
  useEffect(() => {
    if (deadline === undefined) return;
    // Compute against the deadline so background tabs cannot pause the exam.
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(remaining);
      if (!remaining) finish();
    };
    tick();
    const timer = window.setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [deadline, finish]);
  function reset() {
    setSession((n) => n + 1);
    setAnswers({});
    setDraft({});
    setSheet([]);
    setFinished(false);
    navigate('Practise');
  }
  function start() {
    completing.current = false;
    capture('timed_started');
    setConfirm(false);
    setDraft({});
    setLeft(duration);
    setFinished(false);
    setDeadline(Date.now() + duration * 1000);
    setIndex(0);
    top();
  }
  function go(i: number) {
    if (i >= 0 && i < ids.length) {
      if (!running) remember(i);
      setIndex(i);
      setConfirm(false);
      top();
    }
  }
  const answered = Object.keys(draft).length;
  const completed = all.filter((n) => answers[n] !== undefined);
  const missed =
    answers[id] !== undefined && answers[id] !== questions[id].answer
      ? id
      : completed.find((n) => questions[n].answer !== answers[n]);
  const correct = score(completed, answers);
  const message =
    missed !== undefined
      ? 'Give ' + questions[missed].topic.toLowerCase() + ' another go with Isaac.'
      : completed.length
        ? 'Keep going at your own pace with a full paper.'
        : sheet.length
          ? 'Build your next worksheet from the full question bank.'
          : 'Come back to the questions you found tricky.';
  const location = completed.length
    ? 'sample_after_answer'
    : sheet.length
      ? 'sample_worksheet'
      : 'interactive_sample';
  return (
    <section className={s.demo} aria-labelledby="sample-title">
      <div className={showIntro ? s.intro : "sr-only"}>
        <h2 id="sample-title">
          {initialSection === 'Timed exam' ? 'Get used to the clock.' : 'Let’s do one together.'}
        </h2>
        <p>
          {initialSection === 'Timed exam'
            ? 'The timer starts when you’re ready.'
            : 'Take your time. You can ask Isaac for a clue before you answer.'}{' '}
          <br />
          Maths Advanced · No sign-up needed.
        </p>
      </div>
      <div
        className={s.frame + ' ph-no-capture'}
        onClickCapture={(e) => {
          if ((e.target as Element).closest('button')) begin();
        }}
        id="features"
        ref={anchor}
        tabIndex={-1}
        aria-label="Interactive maths practice"
        role="region"
      >
        <div className={s.nav}>
          {running ? (
            <>
              <strong>
                <Clock3 size={17} /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
              </strong>
              <span>{answered}/3 answered</span>
              <button onClick={() => setConfirm(true)}>Finish exam</button>
            </>
          ) : (
            <>
              {sections.map((name, i) => {
                const Icon = icons[i];
                return (
                  <button
                    key={name}
                    aria-label={name}
                    aria-pressed={section === name}
                    onClick={() => navigate(name, name === 'Practise' ? practiceId : 0)}
                  >
                    <Icon size={17} />
                    {name}
                    {name === 'Worksheet' && sheet.length > 0 && <b>{sheet.length}</b>}
                  </button>
                );
              })}
            </>
          )}
        </div>
        {confirm && (
          <div className={s.confirm} role="group" aria-label="Confirm">
            {running ? `Finish with ${answered} of 3 answered?` : 'Clear your sample answers and worksheet?'}
            <button ref={cancel} onClick={() => setConfirm(false)}>
              Cancel
            </button>
            <button
              onClick={() => {
                if (running) finish();
                else reset();
                top();
              }}
            >
              {running ? 'Finish now' : 'Clear demo'}
            </button>
          </div>
        )}
        {(section === 'Practise' || running) && (
          <>
            <div className={s.pager}>
              <button disabled={index === 0} aria-label="Previous question" onClick={() => go(index - 1)}>
                <ChevronLeft size={18} />
              </button>
              <div
                className={s.pagerLabel}
                onPointerDown={(e) => {
                  if (!e.isPrimary || e.button !== 0) return;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  swipe.current = { x: e.clientX, y: e.clientY };
                }}
                onPointerCancel={() => (swipe.current = undefined)}
                onPointerUp={(e) => {
                  const start = swipe.current;
                  swipe.current = undefined;
                  if (!start) return;
                  const dx = e.clientX - start.x;
                  if (Math.abs(dx) > 44 && Math.abs(dx) > 1.5 * Math.abs(e.clientY - start.y))
                    go(index + (dx < 0 ? 1 : -1));
                }}
              >
                <span aria-live="polite">
                  Question {index + 1} of {ids.length}
                </span>
                <div className={s.dots} aria-hidden>
                  {ids.map((n, i) => {
                    const val = running ? draft[n] : answers[n];
                    return (
                      <span
                        key={n}
                        data-active={i === index}
                        data-mark={
                          val === undefined
                            ? ''
                            : running
                              ? 'draft'
                              : val === questions[n].answer
                                ? 'yes'
                                : 'no'
                        }
                      />
                    );
                  })}
                </div>
              </div>
              <button
                disabled={index === ids.length - 1}
                aria-label="Next question"
                onClick={() => go(index + 1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <Problem
              key={session + '-' + id}
              id={id}
              timed={running}
              saved={sheet.includes(id)}
              selected={running ? draft[id] : answers[id]}
              choose={(choice) => {
                if (running) {
                  if (Date.now() >= deadline) {
                    finish();
                    return;
                  }
                  if (draft[id] === undefined) capture('question_answered');
                  setDraft({ ...draft, [id]: choice });
                } else {
                  capture('question_answered');
                  setAnswers({ ...answers, [id]: choice });
                }
              }}
              retry={() => setAnswers({ ...answers, [id]: undefined })}
              again={() => open(questions[id].similar)}
              toggle={() => updateSheet(sheet.includes(id) ? sheet.filter((i) => i !== id) : [...sheet, id])}
            />
            {running && (
              <div className={s.tools}>
                <button
                  className={s.action}
                  onClick={() => {
                    if (index === ids.length - 1) {
                      setConfirm(true);
                      top();
                    } else go(index + 1);
                  }}
                >
                  {index === ids.length - 1 ? 'Finish exam' : 'Continue'} <ArrowRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
        {section === 'Timed exam' && !running && (
          <div className={s.panel}>
            {finished ? (
              <>
                <h3 className={s.finish} role="status">
                  {left === 0 ? 'Time’s up.' : 'Finished.'} {score(timedSet, draft)} / 3 correct
                </h3>
                <p>
                  {answered < timedSet.length
                    ? 'Pick up an unanswered question with the clock off. Only the questions you answered count towards your progress.'
                    : score(timedSet, draft) === timedSet.length
                      ? 'You got all three under time pressure. Which one would you tackle first next time?'
                      : 'Take the clock away and revisit one question. See if a little more time changes your approach.'}
                </p>
                {timedSet.map((n, i) => (
                  <div key={n} className={s.row}>
                    <div className={s.grow}>
                      {i + 1}. {questions[n].topic}
                      <small>
                        {draft[n] === undefined
                          ? 'Unanswered'
                          : draft[n] === questions[n].answer
                            ? 'Correct'
                            : `You chose ${letters[draft[n]]}. Correct answer ${letters[questions[n].answer]}.`}
                      </small>
                    </div>
                    <button onClick={() => open(n)}>
                      {draft[n] === undefined ? 'Practise' : 'Review'} <ArrowRight size={15} />
                    </button>
                  </div>
                ))}
              </>
            ) : (
              <>
                <h3>Three questions. 90 seconds.</h3>
                <p>
                  Try trigonometry, differentiation and probability against the clock. You can change your
                  answers until you finish. Isaac and solutions return when time is up.
                </p>
              </>
            )}
            <button className={s.action} onClick={start}>
              <Clock3 size={17} />
              {finished ? 'Try again' : 'Start timed exam'}
            </button>
          </div>
        )}
        {section === 'Worksheet' && <Worksheet ids={sheet} change={updateSheet} open={open} />}
        {section === 'Progress' && <Progress answers={answers} open={open} />}
        {!running && (
          <div className={s.bottom}>
            <div className={s.summary}>
              {correct > 0 && (
                <b>
                  {correct}/{completed.length} correct ·{' '}
                </b>
              )}
              <strong>{message}</strong>
              <small>Sign up to track new attempts. This sample resets on reload.</small>
            </div>
            <button
              onClick={() => {
                setConfirm(true);
                top();
              }}
            >
              <RotateCcw size={14} /> Reset demo
            </button>
            <SignupLink location={location} className={s.signup}>
              Start practising free <ArrowRight size={16} />
            </SignupLink>
          </div>
        )}
      </div>
    </section>
  );
}
