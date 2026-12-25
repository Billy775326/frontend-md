import assert from 'node:assert/strict'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

export const read = (path) => readFileSync('enterprise/' + path, 'utf8')
export const cases = new Map()
for (const entry of readdirSync('enterprise', { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  const id = entry.name
  assert.match(id, /^[a-z][a-z0-9-]*$/)
  const prefix = `apps.set('${id}', `
  const source = read(id + '/example.js').trim()
  assert(source.startsWith(prefix) && source.endsWith(')'))
  assert(read(id + '/demo.js').includes("demos.set('" + id + "'"), id)
  const item = JSON.parse(source.slice(prefix.length, -1))
  assert.match(item.repo, /^[\w.-]+\/[\w.-]+$/)
  for (const sha of [item.revision, item.change]) assert.match(sha, /^[\da-f]{40}$/)
  assert.equal(new URL(item.guide).protocol, 'https:')
  assert.match(item.category, /^[A-Za-z][A-Za-z0-9-]*$/)
  assert(Number.isInteger(item.rule) && item.rule > 0 && item.rule <= 16)
  assert(item.project?.trim())
  const pairs = [
    item.control.title,
    item.control.decision,
    item.area,
    item.role,
    item.pattern,
    item.action,
    item.delta,
    item.trial,
    item.title,
    item.question,
    item.layout,
    item.verify,
    item.limit,
  ]
  assert(item.sections.length >= 2)
  for (const s of item.sections) {
    assert.match(s.path, /^[\w./-]+$/)
    assert(!s.path.includes('..'))
    assert.match(item.files[s.path], /^[a-f0-9]{64}$/)
    assert(s.end >= s.start && s.start > 0 && s.keys.length)
    pairs.push(s.title, s.fact, s.proposal)
  }
  for (const pair of pairs) assert(pair.length === 2 && pair.every(Boolean), id)
  cases.set(id, item)
}

const html = read('index.html')
const scripts = [...cases.keys()]
  .flatMap((id) => ['example', 'demo'].map((name) => '<script src="' + id + '/' + name + '.js"></script>'))
  .join('\n')
const updated = html.replace(
  /<!-- cases -->[\s\S]*?<!-- end cases -->/,
  '<!-- cases -->\n' + scripts + '\n<!-- end cases -->'
)
assert(updated.includes(scripts))
if (process.argv.includes('--register')) writeFileSync('enterprise/index.html', updated)
else assert.equal(html, updated, 'Run npm run enterprise:refresh to register case scripts')

export const repositories = new Set([...cases.values()].map((item) => item.repo))
export const categories = Map.groupBy([...cases], ([, item]) => item.category)

if (process.argv.includes('--verify')) {
  let count = 0
  const pending = [...cases.values()].flatMap((item) =>
    Object.entries(item.files).map(([path, hash]) => ({ item, path, hash }))
  )
  async function verifyNext() {
    while (pending.length) {
      const { item, path, hash } = pending.pop()
      const url = `https://raw.githubusercontent.com/${item.repo}/${item.revision}/${path}`
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) })
      assert(response.ok, url + ' ' + response.status)
      const bytes = Buffer.from(await response.arrayBuffer())
      assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, url)
      const lines = bytes.toString().split(/\r?\n/)
      for (const section of item.sections.filter((s) => s.path === path)) {
        assert(section.end <= lines.length, url)
        const range = lines.slice(section.start - 1, section.end).join('\n')
        for (const key of section.keys) assert(range.includes(key), url + ' missing ' + key)
      }
      count++
    }
  }
  await Promise.all(Array.from({ length: 4 }, verifyNext))
  console.log(
    `Verified ${count} source files for ${cases.size} cases across ${repositories.size} repositories`
  )
}
