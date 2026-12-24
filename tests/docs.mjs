import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import assert from 'node:assert/strict'

const read = path => readFileSync(path, 'utf8')
const expected = Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(2, '0'))
for (const [file, check, appendix] of [
  ['UX.md', '**Check**', '## Appendix'],
  ['docs/UX.zh-CN.md', '**验收**', '## 附录']
]) {
  const text = read(file)
  const parts = text.split(/^## (?=\d\d\. )/m).slice(1)
  assert.deepEqual(parts.map(part => part.slice(0, 2)), expected)
  for (const part of parts) assert(part.includes(check), file + ' ' + part.slice(0, 2))
  assert(text.indexOf(appendix) > text.indexOf('## 16.'))
}
// The guides link to explicit anchors and simple Markdown headings.
const targets = new Map()
function anchors(file) {
  if (!targets.has(file)) {
    const text = read(file)
    const names = [...text.matchAll(/<a (?:id|name)="([^"]+)"/g)].map(m => m[1])
    for (const [, title] of text.matchAll(/^#{1,6} (.+)$/gm)) {
      names.push(title.toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '').replaceAll(' ', '-'))
    }
    targets.set(file, new Set(names))
  }
  return targets.get(file)
}

function checkLinks(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const path = resolve(dir, entry.name)
    if (entry.isDirectory()) checkLinks(path)
    else if (path.endsWith('.md')) {
      for (const [, href] of read(path).matchAll(/(?:\]\(|href="|src=")([^)"\s]+)/g)) {
        if (!href.startsWith('https://')) {
          const [file, anchor] = href.split('#')
          const target = file ? resolve(dirname(path), file) : path
          assert(existsSync(target), path + ' → ' + href)
          if (anchor && target.endsWith('.md')) {
            assert(anchors(target).has(decodeURIComponent(anchor).replace(/^user-content-/, '')), path + ' → ' + href)
          }
        }
      }
    }
  }
}
checkLinks('.')
console.log('Local links and anchors, section order and acceptance prompts passed')
