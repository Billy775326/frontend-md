import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = process.argv[2] || '../frontend-md.wiki'
const read = (dir, file) => readFileSync(join(dir, file), 'utf8')
const files = readdirSync('wiki-preview').filter((file) =>
  /^(Enterprise|Gallery|Example-|UX-Questions).*\.md$/.test(file)
)
const missing = []
for (const file of files) {
  try {
    if (read('wiki-preview', file) !== read(root, file)) missing.push(file)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    missing.push(file)
  }
}
assert(!missing.length, 'Wiki changes pending in ' + missing.join(', '))
for (const file of ['Home.md', 'Home-zh-CN.md', '_Sidebar.md']) {
  const page = read(root, file)
  for (const entry of ['Gallery#user-content-categories', 'Gallery-Index', 'UX-Questions', 'Enterprise']) {
    assert(page.includes('/wiki/' + entry + ')'), file + ' missing ' + entry)
  }
}
console.log(
  files.length + ' generated Wiki pages match the checkout. Both home pages and sidebar are linked.'
)
