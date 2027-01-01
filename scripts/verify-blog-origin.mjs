// Run before Next builds the main site. No user cookies or preview credentials.
import assert from 'node:assert/strict'
import { blogOrigin as origin } from './blog-origin.cjs'

if (process.env.VERCEL !== '1' && !process.argv.includes('--live')) process.exit(0)
const site = 'https://practicepapers.io/blog'
const transition = process.env.VERCEL_ENV === 'preview' &&
  process.env.VERCEL_GIT_COMMIT_REF === 'feat/blog-subdirectory'
const full = transition || process.argv.includes('--all')
console.log('[blog] Checking', origin, full ? '(all pages)' : '(key pages)')

async function read(url, mime) {
  const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(12000) })
  const type = res.headers.get('content-type') || ''
  assert.equal(res.status, 200, url+' returned HTTP '+res.status)
  assert.match(type, mime, url+' unexpected content type '+type)
  assert.doesNotMatch(res.headers.get('x-robots-tag') || '', /noindex|\bnone\b/i, url)
  return res
}

const sitemap = await (await read(origin+'/sitemap.xml', /xml/)).text()
const urls = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]))
assert(urls.size >= 95 && [...urls].every(u=>u.startsWith(site+'/')), 'Unexpected blog sitemap')
const required = ['/', '/hsc-maths-past-papers/', '/hsc-maths-by-topic/', '/hsc-maths-formula-sheet/']
for (const path of required) assert(urls.has(site+path), path)
const paths = full ? [...urls].map(u=>u.slice(site.length)) : required
async function verifyPage(path) {
  assert(/^\/(?:[a-z0-9-]+\/)?$/.test(path), path)
  const html = await (await read(origin+path, /text\/html/)).text()
  assert(html.includes('rel="canonical" href="'+site+path+'"'), path)
  assert(!html.includes('/blog/blog/'), path)
  assert(!/<meta[^>]*name="(?:googlebot|robots)"[^>]*content="[^"]*\b(?:noindex|none)\b/i.test(html), path)
  if (path === '/hsc-maths-past-papers/') {
    assert(html.includes('id="question-finder"'))
    const script = html.match(/src="\/blog(\/_next\/static\/chunks\/app\/[^"]+\.js)"/)?.[1]
    assert(script, 'Missing interactive article script')
    await (await read(origin + script, /javascript/)).arrayBuffer()
  }
}
for (let i=0; i<paths.length; i+=4) await Promise.all(paths.slice(i,i+4).map(verifyPage))
if (transition) {
  // Require the old public pages to remain usable until cutover.
  for (const path of ['/', '/hsc-maths-formula-sheet/', '/blog/hsc-maths-past-papers/']) {
    const html = await (await read('https://blog.practicepapers.io'+path, /text\/html/)).text()
    assert(html.includes('<h1'), path)
  }
}
const pdf = await (await read(origin+'/papers/teacher-advanced.pdf', /application\/pdf/)).arrayBuffer()
assert.equal(Buffer.from(pdf).subarray(0,5).toString(),'%PDF-')
console.log('[blog] Verified',paths.length,'origin pages, interactive script and PDF.')
