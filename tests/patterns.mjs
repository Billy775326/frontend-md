import assert from 'node:assert/strict'
import { readFileSync, globSync } from 'node:fs'

const read = file => readFileSync(file, 'utf8')
const index = read('patterns/README.md')
const patterns = new Map()
for (const path of globSync('patterns/*/*.md')) {
  const file = path.replaceAll('\\', '/')
  const title = read(file).split('\n')[0].slice(2)
  assert(index.includes(`[${title}](${file.slice('patterns/'.length)})`), file)
  patterns.set(file, title)
}
const cases = [...globSync('ux/*/*/UX.md'), ...globSync('enterprise/*/UX.md')]
const decisions = new Map()
const linked = new Set()
for (const file of cases) {
  const text = read(file)
  const sections = text.split('## Control choice and limits · 控件与适用边界\n\n')
  assert.equal(sections.length, 2, file)
  const choice = sections[1].split('\n\n## ')[0]
  const match = choice.match(/^\[([^\]]+)\]\((?:\.\.\/)+(patterns\/[\w/-]+\.md)\)　(.+)\n\n(.+)$/u)
  assert(match, file + ' needs a pattern link and both decisions')
  const [, name, pattern, en, zh] = match
  assert.equal(patterns.get(pattern), name, file)
  assert.match(en, /[A-Za-z]/)
  assert.match(zh, /\p{Script=Han}/u)
  linked.add(pattern)
  for (const decision of [en, zh]) {
    const key = decision.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
    assert(!decisions.has(key), file + ' repeats ' + decisions.get(key))
    decisions.set(key, file)
  }
}
console.log(`${cases.length} cases, ${linked.size} primary choices and ${patterns.size} indexed patterns checked`)
