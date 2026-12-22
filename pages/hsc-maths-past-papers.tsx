import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Copy,
  ExternalLink,
  FileText,
  Library,
  Plus,
  Printer,
  Search,
  X,
} from 'lucide-react';
import Router from 'next/router';
import { Seo, SiteFooter, SiteNav, SITE_CSS } from '@/components/site-chrome';
import {
  names,
  courses,
  exams,
  filterQuestions,
  lookup,
  points,
  rows,
  years,
  type Course,
  type Exam,
  type Part,
} from '@/lib/exam-archive';
import s from '@/components/archive.module.css';

type View = 'papers' | 'questions' | 'set';
type Reader = { exam: Exam; part?: Part; guidelines: boolean };
const tabs = { papers: 'Exam papers', questions: 'Question finder', set: 'My set' };
const perPage = 12;
const storage = 'practicepapers:exam-set:v1';
const partTotal = rows.length.toLocaleString('en-AU');
const range = years[years.length - 1] + ' to ' + years[0];
const label = (part: Part) => part.exam.year + ' ' + part.exam.name + ' Q' + part.q;
const marks = (m: number) => m + (m === 1 ? ' mark' : ' marks');
const paperLink = ({ exam, part, guidelines }: Reader) =>
  guidelines
    ? exam.pdf + (part ? '#page=' + part.guide : '')
    : exam.paper + (part ? '#page=' + part.page : '');
const faqs = [
  [
    'Where do these papers come from?',
    'Each paper and marking guide opens from the NSW Education Standards Authority (NESA). The question finder uses the mapping grids at the back of the marking guidelines. We group the syllabus codes into short topic labels.',
  ],
  [
    'Why are there more parts than questions?',
    'The marking grid can give separate marks and topic codes to parts of a question. For example, Q19(a) and Q19(b) can appear separately. Open the numbered question at its start and read any earlier parts you need.',
  ],
  [
    'Can I use these papers to prepare for 2027?',
    'Use them to practise skills that appear in your current course. The syllabus changes for the 2027 HSC, so check the topics with your teacher before sitting a whole older paper under exam conditions.',
  ],
  [
    'What gets saved in My set?',
    'This browser remembers the question references you add. Copy a link to open them on another device, or print a checklist with the marks and page numbers. The original questions stay in the NESA PDFs.',
  ],
];

function PdfReader({ doc, close }: { doc: Reader; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [guidelines, setGuidelines] = useState(doc.guidelines);
  const { exam, part } = doc;
  const url = paperLink({ ...doc, guidelines });
  useEffect(() => {
    const node = dialog.current!;
    const overflow = document.body.style.overflow;
    node.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      node.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  return (
    <dialog
      className={s.reader}
      ref={dialog}
      aria-label="NESA document viewer"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div>
        <header>
          <strong>{part ? label(part) : exam.year + ' ' + exam.name}</strong>
          <button type="button" aria-label="Close document" onClick={close}>
            <X size={20} />
          </button>
        </header>
        <nav aria-label="Document type">
          <button aria-pressed={!guidelines} onClick={() => setGuidelines(false)}>
            Exam paper
          </button>
          <button aria-pressed={guidelines} onClick={() => setGuidelines(true)}>
            Marking guide
          </button>
          <a target="_blank" rel="noopener noreferrer" href={url}>
            Open PDF <ExternalLink size={14} />
          </a>
        </nav>
        <p>
          {guidelines && part
            ? 'Marking guide for Q' + part.q + ' on PDF page ' + part.guide + '.'
            : guidelines
              ? 'Mapping grid on PDF pages ' + exam.first + ' to ' + exam.last + '.'
              : part
                ? 'Question ' + part.number + ' begins on PDF page ' + part.page + '.'
                : 'Official NESA exam paper.'}{' '}
          If the preview is unavailable, use Open PDF.
        </p>
        <iframe
          key={url}
          src={url}
          title={exam.name + ' ' + exam.year + (guidelines ? ' marking guidelines' : ' exam paper')}
        />
      </div>
    </dialog>
  );
}

export default function PastPapers() {
  const [view, setView] = useState<View>('papers');
  const [course, setCourse] = useState<Course | ''>('advanced');
  const [year, setYear] = useState('');
  const [mark, setMark] = useState('');
  const [topic, setTopic] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [chosen, choose] = useState<Part[]>([]);
  const [shared, setShared] = useState('');
  const [reader, setReader] = useState<Reader | null>(null);
  const [persistent, setPersistent] = useState(true);
  const panel = useRef<HTMLDivElement>(null);
  const topics = [
    ...new Set(rows.filter((r) => !course || r.exam.course === course).flatMap((r) => r.topics)),
  ].sort();
  const results = filterQuestions(course, year, topic, mark, query);
  const pages = Math.ceil(results.length / perPage);
  const visible = view === 'set' ? chosen : results.slice(page * perPage, (page + 1) * perPage);
  const total = chosen.reduce((n, r) => n + r.marks, 0);

  useEffect(() => {
    function restore() {
      const fragment = window.location.hash;
      let saved: string[] = [];
      try {
        saved = JSON.parse(localStorage.getItem(storage) || '[]');
      } catch {
        setPersistent(false);
      }
      const incoming = fragment.startsWith('#set=');
      const ids = incoming ? fragment.slice(5).split(',') : saved;
      const parts = [...new Set(Array.isArray(ids) ? ids : [])]
        .map((id) => lookup.get(id))
        .filter((p): p is Part => !!p);
      choose(parts);
      if (incoming || fragment === '#my-set') setView('set');
      if (fragment === '#question-finder') {
        setView('questions');
        filters('');
      }
      if (!fragment || fragment === '#papers') {
        setView('papers');
        setCourse((c) => c || 'advanced');
      }
      if (fragment) setPage(0);
    }
    const requested = new URLSearchParams(location.search).get('course');
    if (requested && courses.includes(requested as Course)) setCourse(requested as Course);
    restore();
    window.addEventListener('hashchange', restore);
    Router.events.on('hashChangeComplete', restore);
    return () => {
      window.removeEventListener('hashchange', restore);
      Router.events.off('hashChangeComplete', restore);
    };
  }, []);

  function update(next: Part[]) {
    choose(next);
    setShared('');
    try {
      localStorage.setItem(storage, JSON.stringify(next.map((r) => r.id)));
    } catch {
      setPersistent(false);
    }
    if (location.hash.startsWith('#set=')) history.replaceState(history.state, '', '#my-set');
  }
  function toggle(row: Part) {
    update(chosen.includes(row) ? chosen.filter((r) => r !== row) : [...chosen, row]);
  }
  function filters(next: Course | '', y = '') {
    setCourse(next);
    setYear(y);
    setMark('');
    setTopic('');
    setQuery('');
    setPage(0);
  }
  function change(next: View, exam?: Exam) {
    if (exam) filters(exam.course, String(exam.year));
    else if (next === 'papers') filters(course || 'advanced');
    else if (next === 'questions' && view === 'papers') filters('');
    setView(next);
    setShared('');
    history.replaceState(
      history.state,
      '',
      next === 'papers' ? '#papers' : next === 'questions' ? '#question-finder' : '#my-set',
    );
    if (panel.current && panel.current.getBoundingClientRect().top < 80) panel.current.scrollIntoView();
  }
  function open(event: MouseEvent<HTMLAnchorElement>, doc: Reader) {
    if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    setReader(doc);
  }
  function link(doc: Reader, title: string) {
    const { exam, part } = doc;
    return (
      <a
        className={s.pdf}
        href={paperLink(doc)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={title + ' for ' + (part ? label(part) : exam.year + ' ' + exam.name)}
        onClick={(e) => open(e, doc)}
      >
        {doc.guidelines ? <BookOpen size={16} /> : <FileText size={16} />}
        {title}
      </a>
    );
  }
  async function copy() {
    const url = location.origin + location.pathname + '#set=' + chosen.map((r) => r.id).join(',');
    try {
      await navigator.clipboard.writeText(url);
      setShared('Link copied');
    } catch {
      setShared(url);
    }
  }
  function move(n: number) {
    setPage(n);
    panel.current?.scrollIntoView();
  }

  return (
    <>
      <Seo
        title={'HSC Maths Past Papers ' + range + ' | PracticePapers.io'}
        description={
          'Browse ' +
          exams.length +
          ' official HSC maths papers and marking guides. Search ' +
          partTotal +
          ' question parts by topic, year, course or marks. Build a printable practice set.'
        }
        path="/hsc-maths-past-papers"
        css={SITE_CSS}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'HSC Maths past papers',
          url: 'https://practicepapers.io/hsc-maths-past-papers/',
        }}
      />
      <SiteNav />
      <div className={s.archive}>
        <header className={s.hero}>
          <div className={s.inner}>
            <div className={s.eyebrow}>
              NSW Mathematics <span /> {range}
            </div>
            <h1>
              HSC Maths <em>past papers</em>
            </h1>
            <p>
              Open {exams.length} official NESA papers with marking guides, or build a practice set from{' '}
              {partTotal} question parts across four courses.
            </p>
            <svg aria-hidden="true" className={s.waves} viewBox="0 0 400 208" fill="none">
              {Array.from({ length: 17 }, (_, i) => (
                <path
                  key={i}
                  stroke="currentColor"
                  opacity={0.28 + i * 0.042}
                  d={
                    'M0 ' +
                    (42 + i * 9) +
                    ' C110 ' +
                    (215 - i * 13) +
                    ' 175 ' +
                    (-110 + i * 17) +
                    ' 242 95 S360 ' +
                    (220 - i * 13) +
                    ' 418 ' +
                    (60 + i * 7)
                  }
                />
              ))}
            </svg>
          </div>
        </header>
        <div className={s.inner}>
          <div className={s.panel} ref={panel} id="question-finder">
            <nav className={s.tabs} aria-label="Paper tools">
              {(['papers', 'questions', 'set'] as const).map((id, i) => {
                const Icon = [Library, Search, ClipboardList][i];
                return (
                  <button key={id} aria-pressed={view === id} onClick={() => change(id)}>
                    <Icon size={18} />
                    {tabs[id]}
                    {id === 'set' && <span>{chosen.length}</span>}
                  </button>
                );
              })}
            </nav>
            {view !== 'set' && (
              <div className={s.courses} role="group" aria-label="Choose a course">
                {view === 'questions' && (
                  <button aria-pressed={!course} onClick={() => filters('')}>
                    All courses
                  </button>
                )}
                {courses.map((c) => (
                  <button key={c} aria-pressed={course === c} onClick={() => filters(c)}>
                    <i data-course={c} />
                    {names[c]}
                  </button>
                ))}
              </div>
            )}
            {view === 'papers' ? (
              <>
                <div className={s.line}>
                  <h2>Mathematics {course && names[course]}</h2>
                  <span>{years.length} papers</span>
                </div>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th scope="col">Year</th>
                      <th scope="col">Official documents</th>
                      <th scope="col">Marks</th>
                      <th scope="col">Question index</th>
                    </tr>
                  </thead>
                  {courses.map((c) => (
                    <tbody key={c} hidden={c !== course}>
                      {exams
                        .filter((e) => e.course === c)
                        .map((exam) => (
                          <tr key={exam.year}>
                            <th scope="row">{exam.year}</th>
                            <td>
                              <div className={s.docs}>
                                {link({ exam, guidelines: false }, 'Exam paper')}
                                {link({ exam, guidelines: true }, 'Marking guide')}
                              </div>
                            </td>
                            <td>{exam.marks}</td>
                            <td>
                              <button
                                aria-label={
                                  'Browse ' + exam.parts.length + ' parts from ' + exam.year + ' ' + exam.name
                                }
                                onClick={() => change('questions', exam)}
                              >
                                Browse {exam.parts.length} parts <ChevronRight size={15} />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  ))}
                </table>
              </>
            ) : (
              <>
                {view === 'questions' ? (
                  <>
                    <div className={s.filters}>
                      <label>
                        <Search size={17} />
                        <input
                          type="search"
                          aria-label="Search question index"
                          placeholder="Topic, Q19 or syllabus code"
                          value={query}
                          onChange={(e) => {
                            setQuery(e.target.value);
                            setPage(0);
                          }}
                        />
                      </label>
                      <select
                        aria-label="Topic"
                        value={topic}
                        onChange={(e) => {
                          setTopic(e.target.value);
                          setPage(0);
                        }}
                      >
                        <option value="">All topics</option>
                        {topics.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                      <select
                        aria-label="Year"
                        value={year}
                        onChange={(e) => {
                          setYear(e.target.value);
                          setPage(0);
                        }}
                      >
                        <option value="">All years</option>
                        {years.map((y) => (
                          <option key={y}>{y}</option>
                        ))}
                      </select>
                      <select
                        aria-label="Marks"
                        value={mark}
                        onChange={(e) => {
                          setMark(e.target.value);
                          setPage(0);
                        }}
                      >
                        <option value="">Any marks</option>
                        {points.map((m) => (
                          <option value={m} key={m}>
                            {marks(m)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className={s.line}>
                      <strong role="status">
                        {results.length.toLocaleString('en-AU')} question{' '}
                        {results.length === 1 ? 'part' : 'parts'}
                      </strong>
                      <button onClick={() => filters('')}>Clear filters</button>
                    </div>
                    {!results.length && (
                      <p className={s.empty}>
                        No matches. Try a broader topic or clear the filters to search every paper.
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <div className={s.line}>
                      <h2>My practice set</h2>
                      <span>
                        {chosen.length} {chosen.length === 1 ? 'part' : 'parts'} · {marks(total)}
                      </span>
                    </div>
                    {chosen.length ? (
                      <div className={s.actions}>
                        <button onClick={copy}>
                          <Copy size={16} />
                          {shared === 'Link copied' ? shared : 'Copy link'}
                        </button>
                        <button onClick={() => window.print()}>
                          <Printer size={16} />
                          Print checklist
                        </button>
                        <button onClick={() => change('questions')}>
                          <Plus size={16} />
                          Add more
                        </button>
                      </div>
                    ) : (
                      <div className={s.empty}>
                        <p>Choose questions from any course or year to build a practice checklist.</p>
                        <button onClick={() => change('questions')}>
                          Find questions <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                    {shared.startsWith('http') && (
                      <input
                        className={s.share}
                        readOnly
                        aria-label="Share link"
                        onFocus={(e) => e.target.select()}
                        value={shared}
                      />
                    )}
                    {!persistent && <p>Browser storage is unavailable. Copy a link to keep this set.</p>}
                  </>
                )}
                <ol className={s.rows}>
                  {visible.map((r) => {
                    const added = chosen.includes(r);
                    return (
                      <li key={r.id}>
                        <div className={s.detail}>
                          <span>
                            {label(r)} · {marks(r.marks)}
                          </span>
                          <strong>{r.topics.join(' + ')}</strong>
                          <small>
                            {r.tags.join(' + ')} · Paper p. {r.page} · Guide p. {r.guide}
                          </small>
                        </div>
                        <div className={s.docs}>
                          {link({ exam: r.exam, part: r, guidelines: false }, 'Question')}
                          {link({ exam: r.exam, part: r, guidelines: true }, 'Marking guide')}
                        </div>
                        <button
                          className={s.add}
                          onClick={() => toggle(r)}
                          aria-pressed={added}
                          aria-label={(added ? 'Remove ' : 'Add ') + label(r)}
                        >
                          {added ? <Check size={16} /> : <Plus size={16} />}
                          {added ? (view === 'set' ? 'Remove' : 'Added') : 'Add'}
                        </button>
                      </li>
                    );
                  })}
                </ol>
                {view === 'questions' && pages > 1 && (
                  <div className={s.pages}>
                    <button disabled={!page} onClick={() => move(page - 1)}>
                      <ChevronLeft size={16} />
                      Previous
                    </button>
                    <span>
                      Page {page + 1} of {pages}
                    </span>
                    <button disabled={page === pages - 1} onClick={() => move(page + 1)}>
                      Next
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </>
            )}
            <div className={s.credit}>
              Source
              {view === 'papers' ? (
                <a
                  href={exams.find((e) => e.course === course)!.pack}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {years[0]} NESA exam pack <ArrowUpRight size={14} />
                </a>
              ) : (
                <span>NSW Education Standards Authority marking grids</span>
              )}
            </div>
          </div>
          <section className={s.help}>
            <h2>Using the papers</h2>
            <div>
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <Plus size={18} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <aside className={s.continue}>
            <div>
              <h2>Need a worked example?</h2>
              <p>Practise original HSC-style questions with hints and step-by-step solutions.</p>
            </div>
            <a
              href={
                course ? '/hsc-maths-' + course.replace(/(\d)/, '-$1') + '/#free-question' : '/#free-question'
              }
            >
              Try a practice set <ArrowUpRight size={16} />
            </a>
          </aside>
        </div>
      </div>
      {reader && <PdfReader doc={reader} close={() => setReader(null)} />}
      <SiteFooter />
    </>
  );
}
