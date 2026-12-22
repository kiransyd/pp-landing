// Run node scripts/verify-exam-archive.mjs after updating the NESA index.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (url) => JSON.parse(readFileSync(url, 'utf8'));
const archive = read(new URL('../lib/exam-grids.json', import.meta.url));
const source = new URL('../../pp-blog/lib/exam-grids.json', import.meta.url);
const marks = { advanced: 100, standard2: 100, extension1: 70, extension2: 100 };
const ids = new Set();
const documents = new Set();
const years = archive.advanced.exams.map((exam) => exam.year);
assert.deepEqual(Object.keys(archive).sort(), Object.keys(marks).sort());
assert.equal(new Set(years).size, years.length);
for (const [course, grid] of Object.entries(archive)) {
  assert.deepEqual(grid.exams.map((exam) => exam.year), years, course);
  for (const exam of grid.exams) {
    const key = grid.prefix + exam.year;
    for (const url of [exam.paper, exam.pdf]) {
      assert.equal(new URL(url).origin, 'https://www.nsw.gov.au', key);
      assert.match(url, /\.pdf$/i);
      assert(!documents.has(url), url);
      documents.add(url);
    }
    assert.equal(exam.parts.reduce((n, p) => n + p.m, 0), marks[course], key);
    const numbers = new Set();
    for (const part of exam.parts) {
      const id = key + 'q' + part.q;
      assert(!ids.has(id), id);
      ids.add(id);
      numbers.add(parseInt(part.q, 10));
      assert(Number.isInteger(part.m) && part.m > 0, id);
      assert(Number.isInteger(part.guide) && part.guide > 0 && part.guide < exam.first, id);
      for (const code of part.code.split('+')) assert(grid.labels[code], id + ' ' + code);
      delete part.guide;
    }
    assert.equal(numbers.size, exam.pages.length, key);
    exam.pages.forEach((page, i) => {
      assert(numbers.has(i + 1), key);
      assert(Number.isInteger(page) && page >= (exam.pages[i - 1] || 1), key);
    });
    // Compare the common index with the worksheet generator when available.
    delete exam.paper;
    delete exam.pages;
  }
}
if (existsSync(source)) assert.deepEqual(archive, read(source), 'Blog and landing indexes differ');
console.log(documents.size / 2, 'papers and guides,', ids.size, 'unique question parts');
