import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { cases } from './enterprise-data.mjs'
import { enterprise, references, seeAlso, wiki, workflowCategory } from './wiki-style.mjs'

const root = process.argv[2] || '../frontend-md.wiki'
const read = (dir, file) => readFileSync(join(dir, file), 'utf8')
const files = readdirSync('wiki-preview').filter((file) =>
  /^(Enterprise|Gallery|Home|Example-|UX-Questions).*\.md$/.test(file)
)
const pages = new Map(
  readdirSync(root)
    .filter((file) => file.endsWith('.md'))
    .map((file) => [file.slice(0, -3), read(root, file)])
)
const missing = files.filter((file) => read('wiki-preview', file) !== pages.get(file.slice(0, -3)))
assert(!missing.length, 'Wiki changes pending in ' + missing.join(', '))

const gallery = pages.get('Gallery')
const index = pages.get('Gallery-Index')
const heading = '| Category | 分类 | Examples |'
assert(gallery.includes(heading))
const rows = gallery.split(heading)[1].trim().split('\n\n')[0].split('\n').slice(1)
const entry = `| [${enterprise.en}](${enterprise.url}) | [${enterprise.zh}](${enterprise.url}) | ${cases.size} |`
assert.equal(rows.filter((row) => row === entry).length, 1, 'Missing enterprise category or incorrect count')
const results = [...index.matchAll(/\]\(.*?\/wiki\/(?:Example|Enterprise)-[\w-]+\)/g)]
let total = 0
const destinations = new Set()
for (const row of rows) {
  const fields = row.match(/^\| \[([^\]]+)\]\(([^)]+)\) \| \[([^\]]+)\]\(\2\) \| (\d+) \|$/)
  assert(fields, row)
  const [, en, url, zh, count] = fields
  const target = url.slice(wiki.length + 1)
  assert(!destinations.has(target), target)
  destinations.add(target)
  const page = pages.get(target)
  assert(page.startsWith(`**${en} · ${zh}**`), target)
  assert.equal(page.match(/<summary><strong>DESIGN\.md/g)?.length, +count, target)
  total += +count
}
assert.equal(results.length, total, 'Index and category totals differ')
for (const name of ['Gallery', 'Home', 'Home-zh-CN', '_Sidebar']) {
  const body = pages.get(name)
  assert(!body.includes('/wiki/Gallery-workflow-') && !body.includes('/wiki/Enterprise-'), name)
  assert.equal(body.split(enterprise.url + ')').length - 1, name === 'Gallery' ? 2 : 1, name)
  if (name === 'Gallery') continue
  for (const target of ['Gallery#user-content-categories', 'Gallery-Index', 'UX-Questions']) {
    assert(
      body.includes('/wiki/' + target + ')') || body.includes('/wiki/' + target + '"'),
      name + ' missing ' + target
    )
  }
  if (name.startsWith('Home')) {
    assert(
      body.includes('masthead.svg') && body.includes(String(total)) && body.includes(String(rows.length)),
      name
    )
  }
}
for (const [id, item] of cases) {
  const { en, zh } = workflowCategory(item.category)
  const detail = pages.get('Enterprise-' + id)
  for (const body of [pages.get('Enterprise'), detail]) {
    assert(body.includes(en + ' · ' + zh) && body.includes('name="pair-' + id + '"'), id)
  }
}
for (const [name, body] of pages) {
  if (/^(Example|Enterprise)-/.test(name)) {
    const headings = body.match(/^## .+$/gm)
    assert.deepEqual(
      headings,
      [
        '## DESIGN.md',
        '## DESIGN.md + UX.md',
        '## Walkthrough · 操作流程',
        '## Review · 设计评审',
        seeAlso,
        references,
      ],
      name
    )
  }
  for (const [, href] of body.matchAll(/(?:\]\(|href=")([^)"\s]+)/g)) {
    if (!href.startsWith(wiki + '/') && !href.startsWith('#')) continue
    const [target, id] = href.replace(wiki + '/', '').split('#')
    const other = pages.get(target || name)
    assert(other, name + ' → ' + href)
    if (id?.startsWith('user-content-')) {
      assert(other.includes('name="' + id.slice(13) + '"'), name + ' → ' + href)
    }
  }
}
console.log(
  `${files.length} generated pages match the Wiki. ${total} examples in ${rows.length} categories verified.`
)
