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
function ruleAnchor(heading) {
  return heading.toLowerCase().replace(/[^a-z0-9 ]/g, '').replaceAll(' ', '-')
}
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
const casePage = (id) => 'Example-' + id.replaceAll('.', '-')
const exampleURL = ({ id }) => wiki + '/' + casePage(id)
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
  const anchor = ruleAnchor(heading)
  const firstLine = (section) => {
    const value = original.split('## ' + section + '\n\n')[1]?.split('\n')[0]
    assert(value && !value.startsWith('#'), file + ' missing ' + section)
    return value
  }
  sample.proposal = firstLine('Proposed interaction')
  sample.evidence = firstLine('Visual evidence')
  sample.tradeOff = firstLine('Trade-off')
  sample.acceptance = firstLine('Acceptance case')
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
      exampleURL(sample) +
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

// Generate in memory on every check so navigation regressions fail before publication.
const pages = new Map()
const link = (label, url) => `[${label}](${url})`
const ruleLink = (number) => {
  const heading = headings[number - 1].slice(3)
  return link(heading, repo + '/blob/main/UX.md#' + ruleAnchor(heading))
}
const marker = (id) => `<a name="${id}"></a>`
const gallery = link('Categories · 分类', wiki + '/Gallery')
const topics = link('UX questions · 按问题查找', wiki + '/UX-Questions')
const guide = link('Try it offline', wiki + '/Getting-Started') + ' · ' + link('离线体验', wiki + '/Getting-Started-zh-CN')
const table = (title, rows) => [title, title.replace(/[^|]+/g, ' --- '), ...rows].join('\n')
const browse = []
for (const [group, items] of groups) {
  const page = 'Gallery-' + group
  const en = category(index, group).replace(/ \(\d+\)$/, '')
  const zhCategory = category(chinese, group).replace(/（\d+）$/, '')
  browse.push(`| ${link(en, wiki + '/' + page)} | ${link(zhCategory, wiki + '/' + page)} | ${items.length} |`)
  const body = [
    [gallery, topics, guide].join(' · '),
    '# ' + en + ' · ' + zhCategory,
    marker('examples'),
    table('| Example · 示例 | Task · 任务 |', items.map(({id, name, task, zh}) =>
      `| ${link(name, exampleURL({ id }))} | ${task} · ${zh} |`)),
    'The first frame illustrates a fictional problem. Open any image to enlarge it. 首图是模拟反例，点击图片可放大。',
  ]
  for (const sample of items) {
    const { id, task, name, zh, problem, issue, action, outcome, summary, proposal, rule } = sample
    const profile = repo + '/blob/main/profiles/' + group + '/' + id + '.md'
    const image = (state, alt) => '!' + link(name + ' · ' + alt.replaceAll('[', '(').replaceAll(']', ')'), raw + id + '-' + state + '.png')
    const caseName = casePage(id)
    assert(!pages.has(caseName), 'Duplicate example page ' + caseName)
    pages.set(caseName, [
      [link(en + ' · ' + zhCategory, wiki + '/' + page), topics, guide].join(' · '),
      '# ' + name + ' · ' + zh,
      '**' + task + '**',
      summary,
      '## 1. Before · 模拟反例',
      issue + ' · ' + problem,
      image('before', issue),
      '## 2. Layout · 界面设计',
      sample.evidence,
      proposal,
      image('ui', action),
      '## 3. Interaction · 操作结果',
      '**Try · 试一试**　`' + action + '` → `' + outcome + '`',
      image('ux', outcome),
      '## Review · 设计评审',
      '**Trade-off · 取舍**　' + sample.tradeOff,
      '**Check in your project · 项目验收**　' + sample.acceptance,
      'The first image illustrates a fictional problem. The demo shows one interaction with sample data. 首图为模拟反例。请在自己的项目中另行验证完整验收条件。',
      [link('Profile and sources · 方案与来源', profile), ruleLink(rule), gallery].join(' · '),
    ].join('\n\n'))
    body.push(      '## ' + name + ' · ' + zh,
      '**' + task + '**\n\n' + issue + ' · ' + problem,
      preview(sample, raw),
      '**Try · 试一试**　`' + action + '` → `' + outcome + '`',
      proposal,
      summary,
      link('Full walkthrough · 查看大图与验收', exampleURL(sample)) + ' · ' + ruleLink(rule) + ' · [↑ Index · 目录](#user-content-examples)',
    )
  }
  body.push(gallery + ' · ' + topics)
  pages.set(page, body.join('\n\n'))
}
pages.set('Gallery', [
  [topics, guide].join(' · '),
  '# Workflow gallery · 交互对照图库',
  'Choose a category, then a name. Each example shows a fictional problem, a proposed layout and the visible result of one action.',
  '选分类，再点名称直达示例。每组三张图依次展示模拟反例、调整后的界面和一次操作的结果。按交互问题选型可查看上方的问题索引。',
  table('| Category | 分类 | Examples |', browse),
  '## One list, three decisions · 表格里该放什么操作？',
  [
    ['ibm', 'Compare runs', '横向比较批次，给状态和时间留出空间'],
    ['monday', 'Update a status', '频繁切换状态，就地修改并允许撤销'],
    ['sap', 'Review a purchase', '审批前先核对金额和权限'],
  ].map(([id, task, zh]) => {
    const sample = examples.find((item) => item.id === id)
    return '- ' + link(sample.name + ' · ' + task, exampleURL(sample)) + ' — ' + zh
  }).join('\n'),
  'All examples use simulated data. The first frames illustrate design risks. They do not document earlier product versions or establish usability gains.',
  '图中数据均为模拟。首图用于说明设计风险，不代表品牌历史界面。实际效果需要用户验证。',
].join('\n\n'))

const questions = [
  'What needs to be visible together? · 哪些信息需要放在一起？',
  'How do I get back to the right place? · 如何回到原来的位置？',
  'Which control fits this task? · 这个动作适合什么控件？',
  'What will this action affect? · 这次操作会影响谁或什么？',
  'What does the user need to enter? · 用户需要填写或选择什么？',
  'Which values should line up? · 哪些数据需要对齐比较？',
  'Where should focus go when I close a dialog? · 关闭弹窗后焦点去哪？',
  'How do I know what happened? · 怎么确认操作结果？',
  'When is it safe to retry? · 失败后何时可以重试？',
  'What can I do while data changes? · 数据更新时还能做什么？',
  'What should survive a change of view? · 切换视图要保留什么？',
  'What moves on a small screen? · 窄屏怎么重排？',
  'How do I avoid ambiguous local times? · 怎样避免时区误解？',
  'Can I use this without hover or color cues? · 不靠悬停或颜色能否操作？',
  'What can wait until later? · 哪些信息可以稍后展示？',
  'How can I verify the outcome? · 如何验收操作结果？',
]
assert.equal(questions.length, headings.length)
const sections = []
const contents = questions.map((question, i) => {
  const number = String(i + 1).padStart(2, '0')
  const id = 'rule-' + number
  const items = examples.filter((item) => item.rule === i + 1)
  const rows = items.map((item) =>
    `| ${link(item.name, exampleURL(item))} | ${item.issue} · ${item.problem} |`)
  // The queue walkthrough covers dialog focus and end-to-end acceptance.
  if ([7, 16].includes(i + 1)) {
    const page = i + 1 === 7 ? 'UI' : 'UX'
    const task = page === 'UI' ? 'Return focus after Escape · 退出后焦点归位' : 'Retry and verify the record ID · 重试后核对原编号'
    rows.push(`| ${link('Queue', wiki + '/' + page)} · ${link('监测任务', wiki + '/' + page + '-zh-CN')} | ${task} |`)
  }
  assert(rows.length, question)
  sections.push(marker(id), '## ' + question, table('| Example · 示例 | What to look for · 观察重点 |', rows),
    ruleLink(i + 1) + ' · [↑ Questions · 问题目录](#user-content-questions)')
  return '- ' + link(number + ' · ' + question, '#user-content-' + id)
})
pages.set('UX-Questions', [
  gallery + ' · ' + link('UX.md', repo + '/blob/main/UX.md') + ' · ' + link('中文规范', repo + '/blob/main/docs/UX.zh-CN.md'),
  '# Find an example by question · 按交互问题找示例',
  'Pick a question, then choose a case to see the proposed change. Numbers follow UX.md. 选择问题后，点击案例名称查看前后对照。编号对应 UX.md。',
  marker('questions'), contents.join('\n'), ...sections,
].join('\n\n'))
const anchors = new Set()
for (const [name, body] of pages) {
  for (const [, id] of body.matchAll(/<a name="([^"]+)"/g)) {
    const target = wiki + '/' + name + '#user-content-' + id
    assert(!anchors.has(target), 'Duplicate Wiki anchor ' + target)
    anchors.add(target)
  }
}
for (const [name, body] of pages) {
  for (const [, href] of body.matchAll(/\]\(([^)]+#[^)]+|#[^)]+)\)/g)) {
    const target = href.startsWith('#') ? wiki + '/' + name + href : href
    if (target.startsWith(wiki + '/')) assert(anchors.has(target), 'Broken Wiki link ' + target)
  }
}
for (const sample of examples) {
  assert(pages.has(casePage(sample.id)))
  for (const page of ['UX-Questions', 'Gallery-' + sample.group]) {
    assert(pages.get(page).includes('(' + exampleURL(sample) + ')'), page + ' missing ' + sample.id)
  }
}
if (update) {
  mkdirSync('wiki-preview', { recursive: true })
  for (const [name, body] of pages) writeFileSync('wiki-preview/' + name + '.md', body + '\n')
}
console.log(examples.length + ' profile previews checked in ' + groups.size + ' categories and ' + questions.length + ' UX topics')
