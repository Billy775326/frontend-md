import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { cases as workflows } from '../scripts/enterprise-data.mjs'

const source = process.argv[2]
const read = path => readFileSync(path, 'utf8')
const revision = '990a5dcc995de6690a4af28ad65c2cad0b2eb475'
const git = (...args) => execFileSync('git', ['-C', source, ...args], { encoding: 'utf8' })
const folders = readdirSync('profiles', { withFileTypes: true }).filter(item => item.isDirectory())
assert.equal(folders.length, 11)
const files = folders.flatMap(({ name }) => readdirSync('profiles/' + name)
  .filter(file => file.endsWith('.md')).map(file => name + '/' + file)).sort()
const keys = files.map(file => file.split('/')[1].slice(0, -3))
assert.equal(files.length, 134)
assert.equal(new Set(keys).size, files.length)
for (const [home, catalog] of [['README.md', 'profiles/README.md'], ['docs/README.zh-CN.md', 'docs/catalog.zh-CN.md']]) {
  const overview = read(home)
  const index = read(catalog)
  const zh = home.startsWith('docs/')
  const total = files.length + workflows.size
  const groups = folders.length + 1
  const summary = zh ? groups + ' 个分类、' + total + ' 个案例' : total + ' examples in ' + groups + ' categories'
  assert(overview.includes(summary), home + ' needs updated totals')
  const rows = [...overview.matchAll(/^\| \[.*?\]\(([^)]+)\) \| (\d+) \|/gm)]
  assert.equal(rows.length, groups, home + ' category count')
  const enterprise = zh ? '../enterprise/README.zh-CN.md' : 'enterprise/README.md'
  assert(rows.some(([, path, count]) => path === enterprise && +count === workflows.size), home + ' enterprise')
  for (const layout of ['compare', 'review']) {
    const preview = 'previews/' + layout + (zh ? '-zh' : '') + '.png'
    assert(overview.includes(preview), home + ' missing ' + preview)
  }
  const links = [...index.matchAll(/^\| \[([^\]]+)\]\((?:\.\.\/profiles\/)?([^)]+)\)/gm)]
  assert.deepEqual(links.map(m => m[2]).sort(), files, catalog)
  for (const [, name, path] of links) {
    assert(read('profiles/' + path).startsWith('# ' + name + ' · '), path)
  }
  for (const { name } of folders) {
    assert(index.includes('<a id="' + name + '"></a>'), catalog + ' ' + name)
    const count = files.filter(path => path.startsWith(name + '/')).length
    assert(overview.includes('#' + name + ') | ' + count + ' |'), home + ' ' + name)
    assert(index.includes('](#' + name + ')'), catalog + ' missing category shortcut ' + name)
  }
  assert(overview.includes('[Slack]('))
}
const cases = new Set()
for (const [i, file] of files.entries()) {
  const text = read('profiles/' + file)
  const path = 'design-md/' + keys[i] + '/DESIGN.md'
  const url = 'https://github.com/VoltAgent/awesome-design-md/blob/' + revision + '/' + path
  assert(text.includes('[DESIGN.md](' + url + ')'), file)
  assert.match(text, /\*\*.+?\*\* — .*\p{Script=Han}/u, file)
  for (const section of ['Visual evidence', 'Proposed interaction', 'Trade-off', 'Acceptance case']) {
    assert(text.includes('## ' + section + '\n\n'), file + ' ' + section)
  }
  cases.add(text.split('## Acceptance case\n\n')[1].split('\n')[0])
  const lines = source && git('show', revision + ':' + path).split('\n')
  for (const [label, heading] of [['Layout', /^## (Layout|5\. Layout Principles)$/],
    ['Components', /^## (Components|4\. Component Stylings)$/]]) {
    const target = text.split('[' + label + '](' + url + '?plain=1#L')[1]?.split(')')[0]
    assert.match(target ?? '', /^\d+$/, file + ' ' + label)
    if (source) assert.match(lines[Number(target) - 1].trim(), heading, file + ' ' + target)
  }
}
assert.equal(cases.size, files.length)
console.log('Both catalogs list 134 unique profiles in 11 categories with distinct acceptance cases')
if (source) {
  const names = git('ls-tree', '-r', '--name-only', revision, 'design-md').split('\n')
    .filter(name => name.endsWith('/DESIGN.md'))
  assert.deepEqual(names.sort(), keys.map(key => 'design-md/' + key + '/DESIGN.md').sort())
  assert(read('THIRD_PARTY_NOTICES.md').includes(git('show', revision + ':LICENSE').trim()))
  console.log('Upstream paths, layout and component anchors and license match ' + revision)
}
