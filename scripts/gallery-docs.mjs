import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const update = process.argv.includes('--write')
const repo = 'https://github.com/Billy775326/frontend-md'
const wiki = repo + '/wiki'
const raw = 'https://raw.githubusercontent.com/Billy775326/frontend-md/main/docs/gallery/'
const read = (file) => readFileSync(file, 'utf8')
const groups = new Map()
const browser = await chromium.launch()
let examples
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('../examples/gallery/index.html', import.meta.url).href)
  examples = await page.evaluate(() =>
    catalog.map((item) => {
      const {
        action,
        outcome,
        baseline: { rule, issue, zh: problem },
      } = demos.get(item.id)
      return { ...item, action, outcome, rule, issue, problem }
    }),
  )
} finally {
  await browser.close()
}
const headings = read('UX.md').match(/^## \d\d\. .+$/gm)
function preview(item, prefix) {
  const { id, name, issue, action, outcome } = item
  const image = (state, alt) =>
    '![' +
    name +
    ' · ' +
    alt.replaceAll('[', '(').replaceAll(']', ')') +
    '](' +
    prefix +
    id +
    '-' +
    state +
    '.png)'
  return [
    '| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |',
    '| --- | --- | --- |',
    '| ' + image('before', issue) + ' | ' + image('ui', action) + ' | ' + image('ux', outcome) + ' |',
  ].join('\n')
}
const start = '<!-- gallery:start -->'
const end = '<!-- gallery:end -->'
const index = read('profiles/README.md')
const chinese = read('docs/catalog.zh-CN.md')
const category = (doc, group) =>
  doc
    .split('<a id="' + group + '"></a>')[1]
    .split('## ')[1]
    .split('\n')[0]
for (const sample of examples) {
  const { group, id, name, task, zh, summary, rule, issue, problem, action, outcome } = sample
  if (!groups.has(group)) groups.set(group, [])
  groups.get(group).push(sample)
  const file = 'profiles/' + group + '/' + id + '.md'
  const original = read(file)
  assert(original.startsWith('# ' + name + ' · ' + task + '\n'), file)
  assert(original.includes('**' + zh + '** — ' + summary), file)
  const heading = headings[rule - 1].slice(3)
  const anchor = heading
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .replaceAll(' ', '-')
  const section = [
    start,
    '## UI and UX example',
    '**Illustrative baseline · 模拟反例** — ' + issue + ' · ' + problem,
    preview(sample, '../../docs/gallery/'),
    '**Try · 试一试**　`' + action + '` → `' + outcome + '`',
    '[UX.md · ' +
      heading +
      '](../../UX.md#' +
      anchor +
      ') · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](' +
      wiki +
      '/Gallery-' +
      group +
      ')',
    end,
  ].join('\n\n')
  const next = original.includes(start)
    ? original.slice(0, original.indexOf(start)) +
      section +
      original.slice(original.indexOf(end) + end.length)
    : original.replace('## Visual evidence', section + '\n\n## Visual evidence')
  if (update && next !== original) writeFileSync(file, next)
  else assert.equal(original, next, file + ' preview out of date')
}
if (update) {
  // Stage only generated Wiki pages. Existing Home and sidebar stay under manual control.
  mkdirSync('wiki-preview', { recursive: true })
  const home = [
    '# Workflow gallery · 交互对照图库',
    'Compare an illustrative counterexample with a proposed layout and the outcome of one action. Open any image at full size. These are local simulations. The first image is a reconstruction, not a screenshot of a brand’s earlier product.',
    '每套三张图，依次为模拟反例、调整后的界面和操作结果。点击可放大。反例按任务重建，画面使用合成数据，未对原产品做效果测量。',
    'Choose a category below. To interact, [download and extract the repository](' +
      repo +
      '/archive/refs/heads/main.zip) and open `examples/gallery/index.html`. Search by name or Chinese task. Reset restores the initial sample.',
    '选择下方分类查看。要动手操作，请[下载并解压仓库](' +
      repo +
      '/archive/refs/heads/main.zip)，打开 `examples/gallery/index.html`，按名称或中文任务搜索，切换“优化前”和“优化后”，点击示例控件或“查看结果”。',
    '| Category | 分类 | Examples |\n| --- | --- | ---: |',
  ]
  const links = []
  for (const [group, items] of groups) {
    const url = wiki + '/Gallery-' + group
    const en = category(index, group).replace(/ \(\d+\)$/, '')
    const zh = category(chinese, group).replace(/（\d+）$/, '')
    links.push('| [' + en + '](' + url + ') | [' + zh + '](' + url + ') | ' + items.length + ' |')
    const body = [
      '[All 134 · 全部分类](' +
        wiki +
        '/Gallery) · [Offline guide · 本地体验](' +
        repo +
        '/blob/main/examples/gallery/README.md)',
      '# ' + en + ' · ' + zh,
      'Each first frame is a reconstructed counterexample. Click an image to enlarge. 首图是用于说明问题的模拟反例，点击图片可放大。',
    ]
    for (const sample of items) {
      const { id, task, name, zh, problem, issue, action, outcome, summary } = sample
      body.push(
        '## ' + name + ' · ' + zh,
        '[' +
          task +
          '](' +
          repo +
          '/blob/main/profiles/' +
          group +
          '/' +
          id +
          '.md) · ' +
          issue +
          ' · ' +
          problem,
        preview(sample, raw),
        '**Try · 试一试**　`' + action + '` → `' + outcome + '`',
        summary,
      )
    }
    body.push('[Back to all categories · 返回分类](' + wiki + '/Gallery)')
    writeFileSync('wiki-preview/Gallery-' + group + '.md', body.join('\n\n') + '\n')
  }
  writeFileSync('wiki-preview/Gallery.md', home.join('\n\n') + '\n' + links.join('\n') + '\n')
}
console.log(examples.length + ' profile previews checked in ' + groups.size + ' categories')
