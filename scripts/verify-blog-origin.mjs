// Check the separate static origin before publishing the proxy. Local builds
// deliberately work offline. Use --live to run this preflight outside Vercel.
import assert from 'node:assert/strict'
import { blogOrigin as origin } from './blog-origin.cjs'

if (process.env.VERCEL !== '1' && !process.argv.includes('--live')) process.exit(0)
const site = 'https://practicepapers.io/blog'
const preview = process.env.VERCEL_ENV === 'preview' && new URL(origin).hostname.endsWith('.vercel.app')
console.log('[blog] Checking', preview ? 'paired preview' : 'production origin', origin)

async function read(path, mime) {
  const url = origin + path
  const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(12000) })
  const type = res.headers.get('content-type') || ''
  console.log('[blog]', res.status, type, path)
  const hint = [401, 403].includes(res.status) ? ' Check access to the blog deployment.' : ''
  assert.equal(res.status, 200, '[blog] ' + url + ' returned HTTP ' + res.status + '.' + hint)
  assert.match(type, mime, '[blog] Unexpected content type for ' + url + ': ' + type)
  // Vercel intentionally excludes non-production deployment URLs from search.
  if (!preview) assert.doesNotMatch(res.headers.get('x-robots-tag') || '', /noindex|\bnone\b/i, path)
  return res
}
const sitemap = await (await read('/sitemap.xml', /xml/)).text()
const urls = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]))
assert(urls.size >= 95 && [...urls].every(u=>u.startsWith(site+'/')), 'Unexpected blog sitemap')
for (const path of ['/', '/hsc-maths-past-papers/', '/hsc-maths-by-topic/', '/hsc-maths-formula-sheet/']) {
  assert(urls.has(site+path))
  const html = await (await read(path, /text\/html/)).text()
  assert(html.includes('rel="canonical" href="'+site+path+'"'), path)
  assert(!html.includes('/blog/blog/'), path)
  if (path === '/hsc-maths-past-papers/') {
    assert(html.includes('id="question-finder"'))
    const script = html.match(/src="\/blog(\/_next\/static\/chunks\/app\/[^"]+\.js)"/)?.[1]
    assert(script, 'Missing interactive article script')
    await (await read(script,/javascript/)).arrayBuffer()
  }
}
await (await read('/papers/teacher-advanced.pdf', /application\/pdf/)).arrayBuffer()
console.log('Blog origin passed checks for directory, pages, JavaScript and download.')
