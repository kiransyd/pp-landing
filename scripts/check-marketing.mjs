// Run after next build. Verify the actual HTML a crawler receives.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = 'https://practicepapers.io';
const directory = '.next/server/pages/';
const built = readdirSync(directory).filter(
  (name) => name.endsWith('.html') && !['404.html', '500.html'].includes(name),
);
const paths = new Set(built.map((name) => (name === 'index.html' ? '/' : '/' + name.slice(0, -5) + '/')));
const sitemap = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => m[1],
);
assert.deepEqual([...paths].map((p) => root + p).sort(), sitemap.sort());
const seen = new Set(),
  links = new Map();
for (const path of paths) {
  const html = readFileSync(directory + (path === '/' ? 'index' : path.slice(1, -1)) + '.html', 'utf8');
  assert(html.includes('lang="en-AU"'), 'Missing Australian English locale on ' + path);
  // Check the prose, excluding identifiers such as CSS properties and schema.org types.
  const prose = html
    .replace(/<(script|style)\b[^>]*>.*?<\/\1>/gis, ' ')
    .replace(/<[^>]*>/g, ' ');
  const descriptions = [...html.matchAll(/(?:name="description" content|alt|aria-label)="([^"]+)"/g)];
  const copy = [prose, ...descriptions.map((match) => match[1])].join(' ');
  const american = copy.match(
    /\b(?:practic(?:ing|ed)|(?:organ|personal|custom|recogn)iz(?:e[ds]?|ing)|analyz(?:e[ds]?|ing)|colors?|centers?|behaviors?|favorites?|memoriz(?:e[ds]?|ing))\b/i,
  );
  assert(!american, 'Check Australian spelling on ' + path + ' — ' + american?.[0]);
  const title = html.match(/<title[^>]*>(.*?)<\/title>/)?.[1];
  assert(title && !seen.has(title), 'Missing or duplicate title at ' + path);
  seen.add(title);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, path);
  assert(html.includes('rel="canonical" href="' + root + path + '"'), path);
  assert(html.includes('name="description" content="'), path);
  if (!['/privacy/', '/terms/'].includes(path)) {
    assert(html.includes('property="og:url" content="' + root + path + '"'), path);
    assert(html.includes('property="og:image" content="https://'), path);
    assert(/<a [^>]*href="https?:\/\/[^"]+\/auth\/signup/.test(html), 'No signup link on ' + path);
  }
  for (const block of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs))
    JSON.parse(block[1]);
  const local = new Set();
  for (const match of html.matchAll(/<a\b[^>]*?href="([^"]+)"/g)) {
    const url = new URL(match[1], root + path);
    if (url.origin === root) {
      assert(paths.has(url.pathname), path + ' links to ' + url.pathname);
      local.add(url.pathname);
    }
  }
  links.set(path, local);
  if (path === '/hsc-maths-worked-solutions/') assert.equal((html.match(/<ol\b/g) || []).length, 6);
  if (path === '/') assert(!html.includes('<video') && !html.includes('.mp4'));
}
const reachable = new Set(['/']);
for (const path of reachable) for (const link of links.get(path)) reachable.add(link);
assert.deepEqual(reachable, paths, 'Every published page should be reachable from the homepage');
console.log('Verified ' + paths.size + ' pages, Australian spelling, sitemap, internal links, signup links and structured data.');
