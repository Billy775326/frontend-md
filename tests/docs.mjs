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
function checkLinks(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue
    const path = resolve(dir, entry.name)
    if (entry.isDirectory()) checkLinks(path)
    else if (path.endsWith('.md')) {
      for (const [, href] of read(path).matchAll(/\]\(([^)]+)\)/g)) {
        if (!href.startsWith('https://')) {
          assert(existsSync(resolve(dirname(path), href.split('#')[0])), path + ' → ' + href)
        }
      }
    }
  }
}
checkLinks('.')
console.log('Local links, section order and acceptance prompts passed')
