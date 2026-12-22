import grids from './exam-grids.json';
import { aliases, type Grid } from './exam-topics';

// 2020-2026 NESA mapping grids. The question labels, marks and codes are
// shared with pp-blog/lib/exam-grids.json. pages[n-1] locates question n
// in the official exam PDF, including any cover and blank pages.
export const names = {
  advanced: 'Advanced',
  standard2: 'Standard 2',
  extension1: 'Extension 1',
  extension2: 'Extension 2',
};
export type Course = keyof typeof names;
export const courses = Object.keys(names) as Course[];
export const exams = courses.flatMap((course) => {
  const grid: Grid = grids[course];
  return grid.exams.map((exam) => ({
    ...exam,
    course,
    name: names[course],
    prefix: grid.prefix,
    labels: grid.labels,
    marks: exam.parts.reduce((sum, p) => sum + p.m, 0),
  }));
});
export type Exam = (typeof exams)[number];
export const years = [...new Set(exams.map((e) => e.year))].sort((a, b) => b - a);
export const rows = exams
  .flatMap((exam) =>
    exam.parts.map((part) => {
      const codes = part.code.split('+');
      const tags = codes.map((c) => exam.prefix + '-' + c);
      const topics = codes.map((c) => exam.labels[c]);
      const words = [
        exam.name,
        exam.course,
        String(exam.year),
        ...tags,
        ...topics,
        ...tags.map((tag) => aliases[tag] || ''),
      ]
        .join(' ')
        .toLowerCase();
      const number = parseInt(part.q, 10);
      return {
        exam,
        tags,
        topics,
        words,
        number,
        guide: part.guide,
        page: exam.pages[number - 1],
        id: exam.prefix + exam.year + 'q' + part.q,
        q: part.q,
        marks: part.m,
      };
    }),
  )
  .sort((a, b) => b.exam.year - a.exam.year);
export type Part = (typeof rows)[number];
export const lookup = new Map(rows.map((row) => [row.id, row]));
export const points = [...new Set(rows.map((r) => r.marks))].sort((a, b) => a - b);

export function filterQuestions(
  course: Course | '',
  year: string,
  topic: string,
  mark: string,
  search: string,
) {
  const terms = search
    .trim()
    .toLowerCase()
    .replace(/(?:question|q)\s*(\d+)/g, 'q$1')
    .replace(
      /(standard|extension|ext)\s*([12])/g,
      (_, prefix, n) => (prefix === 'ext' ? 'extension' : prefix) + n,
    )
    .split(/\s+/)
    .filter(Boolean);
  return rows.filter(
    (row) =>
      (!course || row.exam.course === course) &&
      (!year || row.exam.year === Number(year)) &&
      (!mark || row.marks === Number(mark)) &&
      (!topic || row.topics.includes(topic)) &&
      terms.every((t) => {
        const match = /^q?(\d{1,2})([a-z()]*)$/.exec(t);
        if (match)
          return (
            row.number === Number(match[1]) &&
            row.q.replace(/[()]/g, '').startsWith(match[1] + match[2].replace(/[()]/g, ''))
          );
        if (/^(ms|ma|me|mex)-?[a-z]\d+$/.test(t))
          return row.tags.some((tag) => tag.toLowerCase().replace('-', '') === t.replace('-', ''));
        return row.words.includes(t);
      }),
  );
}
