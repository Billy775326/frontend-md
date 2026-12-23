import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { cases, categories } from './enterprise-data.mjs'

const update = process.argv.includes('--write')
const repo = 'https://github.com/Billy775326/frontend-md'
const wiki = repo + '/wiki'
const raw = 'https://raw.githubusercontent.com/Billy775326/frontend-md/main/docs/gallery/'
const read = (file) => readFileSync(file, 'utf8')
const groups = new Map()
const exampleSource = new Map()
function sourceURL(file, call, id) {
  if (!exampleSource.has(file)) exampleSource.set(file, read(file).split('\n'))
  const lines = exampleSource.get(file)
  const line = lines.findIndex((text, i) =>
    text.startsWith(call + "('" + id + "',") || (text === call + '(' && lines[i+1]?.trim() === "'" + id + "',"))
  assert(line >= 0, 'Missing ' + id + ' in ' + file)
  return repo + '/blob/main/' + file + '#L' + (line + 1)
}
const browser = await chromium.launch()
let examples
try {
  const page = await browser.newPage({ offline: true })
  await page.goto(new URL('../examples/gallery/index.html', import.meta.url).href)
  examples = await page.evaluate(() => {
    // Capture the example's own text, including form values, for readers without images.
    function readTask() {
      const work = scene.querySelector('.work').cloneNode(true)
      for (const tools of work.querySelectorAll('.workspace-tools, .person, [aria-hidden=true]')) tools.remove()
      for (const input of work.querySelectorAll('input[data-field]'))
        input.closest('label').textContent = input.dataset.field + ' · ' + input.value
      for (const input of work.querySelectorAll('input[type=number]')) input.replaceWith(input.value)
      for (const row of work.querySelectorAll('[role=row]'))
        row.textContent = Array.from(row.children, cell => cell.textContent).join(' | ')
      scene.append(work)
      const text = work.innerText.trim().replace(/[ \t]+$/gm, '').replace(/\n{2,}/g, '\n')
      work.remove()
      return text
    }
    return catalog.map((item) => {
      const { title, action, outcome } = demos.get(item.id)
      const { rule, reference, brief } = pageSpecs.get(item.id)
      const [difference, change] = pageDifference(item.id)
      const { action: tryUX, undo, expected } = interactions.get(item.id)
      // Exercise each action independently from the same initial records.
      current = item
      scene.dataset.profile = item.id
      scene.className = item.style
      drafts.clear()
      state = { ...fresh(), ux: false }
      draw()
      function primaryResult() {
        const button = Array.from(scene.querySelectorAll('.work button')).find(b => (b.getAttribute('aria-label') || b.textContent) === action)
        if (!button) throw Error('Missing main action for ' + item.id)
        button.click()
        return readTask()
      }
      const designResult = primaryResult()
      const custom = journeys.get(item.id)
      const scenario = routes.get(item.id)
      state = fresh()
      draw()
      const uxAtSameStep = primaryResult()
      state = fresh()
      draw()
      scene.querySelector('[data-alternate]').click()
      const uxResult = readTask()
      const path = custom ? custom.journey : scenario.goal
      const steps = scenario?.steps.map(([label]) => '`' + label + '`').join(' → ')
      return { ...item, path, steps, standalone: !!custom, trial: scenario?.exercise, uxAtSameStep, title, brief, action, outcome, rule, reference, tryUX, undo, expected,
        difference, change, designResult, uxResult }
    })
  })
} finally {
  await browser.close()
}
const headings = read('UX.md').match(/^## \d\d\. .+$/gm)
function ruleAnchor(heading) {
  return heading.toLowerCase().replace(/[^a-z0-9 ]/g, '').replaceAll(' ', '-')
}
function screenshot(item, prefix, mode) {
  const alt = item.name + ' · ' + (mode === 'design' ? 'DESIGN.md' : 'DESIGN.md + UX.md')
  const url = prefix + item.id + '-' + mode + '.png'
  return `[![${alt}](${url})](${url})`
}

function preview(item, prefix) {
  return [
    '| DESIGN.md | DESIGN.md + UX.md |',
    '| --- | --- |',
    '| ' + screenshot(item, prefix, 'design') + ' | ' + screenshot(item, prefix, 'design-ux') + ' |',
  ].join('\n')
}
const link = (label, url) => `[${label}](${url})`
const start = '<!-- gallery:start -->'
const end = '<!-- gallery:end -->'
const casePage = (id) => 'Example-' + id.replaceAll('.', '-')
const exampleURL = ({ id }) => wiki + '/' + casePage(id)
const index = read('profiles/README.md')
const chinese = read('docs/catalog.zh-CN.md')
const specs = read('ux/README.md')
const decisions = new Set()
function checkSpec(item) {
  const { id, group, name, task, difference, change, tryUX, undo, expected } = item
  const path = group + '/' + id + '/UX.md'
  assert(specs.includes('](' + path + ')'), 'Missing UX index entry for ' + id)
  const spec = read('ux/' + path)
  assert(spec.startsWith('# ' + name + ' · ' + task + '\n'))
  for (const text of [item.visualSource, difference, change, item.acceptance, tryUX, undo, expected, item.action, item.outcome])
    assert(spec.includes(text), path + ' missing ' + text)
  const decision = spec.split(difference + '\n\n')[1]?.split('\n')[0]
  assert(decision && !decisions.has(decision), 'Missing or repeated design guidance for ' + id)
  decisions.add(decision)
  item.prompt = spec.split('**给参与者的任务**　')[1]?.split('\n')[0]
  assert(item.prompt && !decisions.has(item.prompt), path + ' missing or repeated participant task')
  decisions.add(item.prompt)
  item.goal = spec.split('**体验目标**　')[1]?.split('\n')[0]
  item.exercise = spec.split('**试走路径**　')[1]?.split('\n')[0]
  if (item.steps) {
    assert(spec.includes(item.path) && spec.includes(item.steps), path + ' outdated task or steps')
    assert.equal(item.exercise, item.trial, path + ' outdated walkthrough')
  }
  item.study = spec.split('## Transfer and evaluation · 迁移与验证\n\n')[1]?.split('\n\n## ')[0].split('\n\n').at(-1)
  assert(item.study && !decisions.has(item.study), path + ' missing or repeated evaluation')
  decisions.add(item.study)
  assert(item.goal && item.exercise && spec.includes('## Transfer and evaluation'), path + ' missing journey guidance')
  item.spec = repo + '/blob/main/ux/' + path
  item.uxCode = item.standalone ? item.dataSource : sourceURL('examples/gallery/interactions/' + group + '.js', 'adapt', id)
  item.caption = '**UX.md**　`' + tryUX + '` → `' + expected + '`　·　Undo / 返回　`' + undo + '`'
}
const category = (doc, group) =>
  doc
    .split('<a id="' + group + '"></a>')[1]
    .split('## ')[1]
    .split('\n')[0]
for (const sample of examples) {
  const { group, id, name, task, zh, summary, rule, action, outcome } = sample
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
  sample.visualSource = original.match(/\[DESIGN\.md\]\((https:\/\/github\.com\/[^)]+)\)/)?.[1]
  assert(sample.visualSource, file + ' missing visual reference')
  sample.pageSource = sourceURL('examples/gallery/pages.js', 'page', id)
  sample.routeCode = sample.standalone ? null : sourceURL('examples/gallery/routes/' + group + '.js', 'route', id)
  sample.dataSource = sample.standalone ? sourceURL('examples/gallery/journeys/' + id + '.js', 'journey', id)
    : id === 'character'
    ? repo + '/blob/main/examples/gallery/workspace.js#L' + (read('examples/gallery/workspace.js').split('\n').findIndex(line => line.startsWith('function travelPage(')) + 1)
    : sourceURL('examples/gallery/scenes/' + group + '.js', 'demo', id)
  sample.proposal = firstLine('Proposed interaction')
  sample.evidence = firstLine('Visual evidence')
  sample.tradeOff = firstLine('Trade-off')
  sample.acceptance = firstLine('Acceptance case')
  checkSpec(sample)
  const section = [
    start,
    '## UI and UX example',
    'Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](' + sample.pageSource + ') · [Interaction · 交互](' + sample.dataSource + ')',
    '[UX.md · 体验设计与取舍](../../ux/' + group + '/' + id + '/UX.md) · [UX code · 交互实现](' + sample.uxCode + ')',
    sample.path,
    '**给参与者的任务**　' + sample.prompt,
    '**试走路径**　' + sample.exercise,
    'Both images follow **' + action + '**. 两版截图对应同一步操作。',
    ...(sample.steps ? [link('Journey code · 流程实现', sample.routeCode) + '　' + sample.steps] : []),
    preview(sample, '../../docs/gallery/'),
    sample.caption,
    sample.difference + ' ' + sample.change,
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
const ruleLink = (number) => {
  const heading = headings[number - 1].slice(3)
  return link(heading, repo + '/blob/main/UX.md#' + ruleAnchor(heading))
}
const marker = (id) => `<a name="${id}"></a>`
const gallery = link('Categories · 分类', wiki + '/Gallery#user-content-categories')
const topics = link('UX questions · 按问题查找', wiki + '/UX-Questions')
const guide = link('Try it offline', wiki + '/Getting-Started') + ' · ' + link('离线体验', wiki + '/Getting-Started-zh-CN')
const table = (title, rows) => [title, title.replace(/[^|]+/g, ' --- '), ...rows].join('\n')
function escapeHTML(label) {
  return label.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}
function disclosure(label, contents) {
  return `<details>\n<summary>${escapeHTML(label)}</summary>\n\n${contents}\n\n</details>`
}

// Preserve the upstream category while helping readers choose an AI task.
const aiTasks = [
  ['Read and check evidence · 阅读与查证', 'anthropic openai perplexity'],
  ['Compose and revise · 对话与创作', 'character claude deepseek gemini jobright'],
  ['Compare generated media · 生成与比较', 'elevenlabs midjourney minimax runwayml v0'],
  ['Select and reproduce models · 选型与复现', 'cohere huggingface mistral.ai ollama replicate together.ai x.ai'],
  ['Inspect and debug · 诊断与调试', 'langchain opencode.ai voltagent'],
]
const stages = ['design', 'design-ux']
const versionName = stage => stage === 'design' ? 'DESIGN.md' : 'DESIGN.md + UX.md'
const imageURL = (item, stage) => raw + item.id + '-' + stage + '.png'
const imageFile = (item, stage) => repo + '/blob/main/docs/gallery/' + item.id + '-' + stage + '.png'
const previewID = item => casePage(item.id).toLowerCase()
const jump = id => '#user-content-' + id

// Keep both thumbnails inside the native toggle. Only the explicit PNG links navigate.
function inlinePair(item) {
  const picture = (stage, width) =>
    `<picture><img src="${imageURL(item, stage)}" width="${width}%" align="top" alt="${escapeHTML(item.name)} · ${versionName(stage)}"></picture>`
  const thumbs = stages.map(stage => picture(stage, 49)).join(' ')
  return [
    '<details>\n<summary><strong>DESIGN.md　/　DESIGN.md + UX.md</strong> · Expand or collapse · 点图展开或收起<br>\n' + thumbs + '</summary>',
    ...stages.map(stage => '**' + versionName(stage) + '** · ' + link('Open PNG · 打开原图', imageURL(item, stage)) + '\n\n' + picture(stage, 100)),
    link('↑ Back to thumbnails · 回到缩略图', jump(previewID(item))),
    '</details>',
  ].join('\n\n')
}

function resultText(result) {
  return disclosure('Text version after the action · 查看操作结果（文字版）', '~~~text\n' + result + '\n~~~')
}

const browse = []
const lookup = []
const studyURL = id => wiki + '/Enterprise-' + id
const lookupURL = wiki + '/Gallery-Index'
const allCount = examples.length + cases.size
for (const [group, items] of groups) {
  const page = 'Gallery-' + group
  const en = category(index, group).replace(/ \(\d+\)$/, '')
  const zhCategory = category(chinese, group).replace(/（\d+）$/, '')
  const categoryLink = link(en + ' · ' + zhCategory, wiki + '/' + page)
  browse.push(`| ${link(en, wiki + '/' + page)} | ${link(zhCategory, wiki + '/' + page)} | ${items.length} |`)
  for (const item of items) {
    lookup.push(`| ${link(item.name, exampleURL(item))} | ${item.task} · ${item.zh} | ${en} · ${zhCategory} |`)
  }
  const localLink = item => link(item.name, jump(previewID(item)))
  const directory = table('| Example · 示例 | Task · 任务 |', items.map(item =>
    `| ${link(item.name, exampleURL(item))} | ${item.task} · ${item.zh} |`))
  let shortcuts = items.map(localLink).join(' · ')
  if (group === 'ai') {
    const assigned = aiTasks.flatMap(([, ids]) => ids.split(' '))
    assert.deepEqual(assigned.sort(), items.map(item => item.id).sort())
    shortcuts = aiTasks.map(([goal, ids]) => {
      const links = ids.split(' ').map(id => localLink(items.find(item => item.id === id)))
      return '- **' + goal + '**　' + links.join(' · ')
    }).join('\n')
  }
  const body = [
    [gallery, topics, guide].join(' · '),
    '# ' + en + ' · ' + zhCategory,
    marker('examples'),
    shortcuts,
    disclosure(`All ${items.length} walkthroughs · 按任务打开完整案例（${items.length}）`, directory),
    ...specs.split('<a id="' + group + '"></a>')[1].trim().split('\n\n').slice(1, 3),
    'Each pair shows the same action on fictional records. 两版采用同一视觉参考和虚构数据，在同一步截图。',
  ]
  for (const [position, sample] of items.entries()) {
    const { id, task, name, zh, action, outcome, proposal, rule } = sample
    const profile = repo + '/blob/main/profiles/' + group + '/' + id + '.md'
    const step = '`' + action + '` → `' + outcome + '`'
    const designStep = '**Base example · 基础示例**　' + step
    const target = previewID(sample)
    const backToSample = link(en + ' · ' + zhCategory, wiki + '/' + page + jump(target))
    const inspectZh = '每轮开始前点 **Reset**，同一路径的步骤连续操作。打开 **' + sample.reference + '**，按 Esc 返回，核对操作结果是否保留。'
    const specLink = link('UX.md · 体验设计与取舍', sample.spec)
    const caseName = casePage(id)
    const previous = items[position - 1]
    const next = items[position + 1]
    const navigation = [
      previous && link('← ' + previous.name, exampleURL(previous)),
      backToSample,
      next && link(next.name + ' →', exampleURL(next)),
    ].filter(Boolean).join(' · ')
    assert(!pages.has(caseName), 'Duplicate example page ' + caseName)
    pages.set(caseName, [
      [gallery, categoryLink].join(' / '),
      '# ' + name + ' · ' + zh,
      '**' + task + '**　·　[Try · 试走路径](#user-content-trial)　·　[Review · 设计评审](#user-content-review)',
      '> **给参与者的任务**　' + sample.prompt,
      marker(target),
      '**Same action · 同一步操作**　' + step,
      inlinePair(sample),
      sample.difference + ' ' + sample.change,
      'Both pages use the same fictional data. 两版均由本项目实现，使用同一组虚构数据。',
      '## DESIGN.md',
      '> **' + sample.title + '**\n>\n> ' + sample.brief,
      designStep,
      resultText(sample.designResult),
      [link('DESIGN.md · 视觉规范', sample.visualSource), link('Image file · 仓库截图', imageFile(sample, 'design')), link('Code · 示例代码', sample.dataSource)].join(' · '),
      '**Visual reference · 视觉参考**　' + sample.evidence,
      '## DESIGN.md + UX.md',
      '**体验目标**　' + sample.goal,
      '**Same action · 同一步操作**　' + step,
      resultText(sample.uxAtSameStep),
      [specLink, link('Image file · 仓库截图', imageFile(sample, 'design-ux')), link('Code · 示例代码', sample.uxCode)].join(' · '),
      marker('trial'),
      '## Try both pages · 动手对照',
      '**User journey · 用户旅程**　' + sample.path,
      guide + '　·　`index.html#' + id + '`',
      'Reset before each trial. Keep the steps within a trial together. Open **' + sample.reference + '** and press Esc to verify the result is retained.',
      inspectZh,
      '**试走路径**　' + sample.exercise,
      ...(sample.steps ? [sample.steps, link('Journey code · 流程实现', sample.routeCode)] : []),
      '**Separate trial · 重置后另试**',
      sample.caption, resultText(sample.uxResult),
      marker('review'),
      '## Review · 设计评审',
      proposal,
      '**Trade-off · 取舍**　' + sample.tradeOff,
      '**Check in your project · 项目验收**　' + sample.acceptance,
      '**Study prompt · 用户验证**　' + sample.study,
      'These are proposed interactions with fictional data. 以上是设计提案，尚未通过真实用户测试验证效果。',
      [link('Profile and sources · 方案与来源', profile), link('Page data · 页面数据', sample.pageSource), ruleLink(rule)].join(' · '),
      link('↑ Compare · 返回对照图', jump(target)),
      '---',
      navigation,
    ].join('\n\n'))
    body.push(
      marker(target),
      '## ' + name + ' · ' + zh,
      '**' + task + '**　·　' + step,
      inlinePair(sample),
      sample.difference + ' ' + sample.change,
      disclosure('Try both pages · 试一试　' + action, [sample.path, sample.goal, inspectZh, sample.exercise, sample.steps, sample.caption, link('Data · 示例数据', sample.dataSource), link('UX code · 交互实现', sample.uxCode), ruleLink(rule)].filter(Boolean).join('\n\n')),
      [link('Walkthrough · 完整案例', exampleURL(sample)), specLink, '[↑ Index · 目录](#user-content-examples)'].join(' · '),
    )
  }
  body.push(gallery + ' · ' + topics)
  pages.set(page, body.join('\n\n'))
}
for (const [key, entries] of categories) {
  const target = wiki + '/Gallery-workflow-' + key
  const names = entries.map(([, item]) => item.title[1]).join(' · ')
  browse.push(`| ${link(key, target)} | ${link(names, target)} | ${entries.length} |`)
  for (const [id, item] of entries) {
    lookup.push(`| ${link(item.project, studyURL(id))} | ${item.title.join(' · ')} | ${key} · ${item.role.join(' · ')} · ${item.pattern.join(' · ')} |`)
  }
}
assert.equal(lookup.length, allCount)
pages.set('Gallery-Index', [
  gallery + ' · ' + topics,
  '# Find a workflow · 查找案例',
  'Use Find on page (Ctrl+F or ⌘F) to search by task or reference. 使用浏览器页内查找搜索任务、参考项目、岗位或设计语言。',
  'All examples use fictional data. Project names identify design references. 全部案例使用模拟数据，项目名称仅标明设计参考。',
  table('| Reference · 参考 | Task · 业务流程 | Category and context · 分类与场景 |', lookup.sort()),
].join('\n\n'))
const featured = examples.find(item => item.id === 'anthropic')
pages.set('Gallery', [
  [link('Find a workflow · 查找案例', lookupURL), topics, guide].join(' · '),
  '# Workflow gallery · 交互对照图库',
  `[${allCount} examples · ${groups.size + categories.size} categories · 全部分类](#user-content-categories) · [Five journeys · 五套精选](#user-content-highlights) · ` +
    link('Browse by role · 按岗位选型', wiki + '/Enterprise'),
  'Compare the same action in two designs using fictional records. 选择任务，对照同一操作前提下的两版设计。所有示例使用模拟数据。',
  marker(previewID(featured)),
  '**' + link('Anthropic · 研究简报审阅', exampleURL(featured)) + '**　Can the study support a claim about phone readers? 研究结论适用于手机读者吗？',
  inlinePair(featured),
  'Both pages open **Evidence [3]**. Check whether the claim stays visible while you read the study limits. 两版都打开了第三条引证。核对研究范围时，还能看到原来的论点吗？',
  marker('categories'),
  '## Browse by category · 按分类浏览',
  table('| Category | 分类 | Examples |', browse),
  marker('highlights'),
  '## Five starting points · 五套精选',
  examples.filter(item => item.standalone).map(item => '- ' + link(item.name + ' · ' + item.zh, exampleURL(item)) + ' — ' + item.path).join('\n'),
  '## One list, three decisions · 表格里该放什么操作？',
  [
    ['ibm', 'Compare runs', '横向比较批次，给状态和时间留出空间'],
    ['monday', 'Update a status', '频繁切换状态，就地修改并允许撤销'],
    ['sap', 'Review a purchase', '审批前先核对金额和权限'],
  ].map(([id, task, zh]) => {
    const sample = examples.find((item) => item.id === id)
    return '- ' + link(sample.name + ' · ' + task, exampleURL(sample)) + ' — ' + zh
  }).join('\n'),
  '## Sources · 示例从哪里来？',
  'References and open-source projects inform the designs. Both modes are local simulations. Open the offline example linked on each page.',
  '项目与上游设计文档提供参考。场景、交互提案和数据由本项目编写，截图来自本地演示。示例没有使用品牌历史截图、真实用户数据或 A/B 测试结果。',
  link('How examples are made · 制作方法', repo + '/blob/main/examples/gallery/README.md'),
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
    `| ${link(item.name, exampleURL(item))} | ${item.task} · ${item.zh} |`)
  for (const [key, item] of cases) {
    if (item.rule === i + 1) rows.push(`| ${link(item.category + ' · ' + item.project, studyURL(key))} | ${item.title.join(' · ')} |`)
  }
  // The queue walkthrough covers dialog focus and end-to-end acceptance.
  if ([7, 16].includes(i + 1)) {
    const page = i + 1 === 7 ? 'UI' : 'UX'
    const task = page === 'UI' ? 'Return focus after Escape · 退出后焦点归位' : 'Retry and verify the record ID · 重试后核对原编号'
    rows.push(`| ${link('Queue', wiki + '/' + page)} · ${link('监测任务', wiki + '/' + page + '-zh-CN')} | ${task} |`)
  }
  assert(rows.length, question)
  sections.push(marker(id), '## ' + question, table('| Example · 示例 | Task · 业务任务 |', rows),
    ruleLink(i + 1) + ' · [↑ Questions · 问题目录](#user-content-questions)')
  return '- ' + link(number + ' · ' + question, '#user-content-' + id)
})
pages.set('UX-Questions', [
  gallery + ' · ' + link('UX.md', repo + '/blob/main/UX.md') + ' · ' + link('中文规范', repo + '/blob/main/docs/UX.zh-CN.md'),
  '# Find an example by question · 按交互问题找示例',
  'Choose a question to compare examples. 选择问题后，点击案例名称查看两版对照。编号对应 UX.md。',
  marker('questions'),
  '### Structure and actions · 结构与操作', contents.slice(0, 6).join('\n'),
  '### Feedback and recovery · 反馈与恢复', contents.slice(6, 11).join('\n'),
  '### Access and evaluation · 可用性与验收', contents.slice(11).join('\n'),
  ...sections,
].join('\n\n'))
for (const id of cases.keys()) {
  for (const page of ['UX-Questions', 'Gallery-Index']) assert(pages.get(page).includes('(' + studyURL(id) + ')'), id)
}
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
  const detail = pages.get(casePage(sample.id))
  assert(sample.uxResult.includes(sample.expected) && detail.includes(resultText(sample.uxResult)), sample.id + ' missing UX action result')
  const sections = detail.split(/^## /m)
  for (const [i, version, action, outcome, result, stage] of [
    [1, 'DESIGN.md', sample.action, sample.outcome, sample.designResult, 'design'],
    [2, 'DESIGN.md + UX.md', sample.action, sample.outcome, sample.uxAtSameStep, 'design-ux'],
  ]) {
    const file = 'docs/gallery/' + sample.id + '-' + stage + '.png'
    const png = readFileSync(file)
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', file)
    assert.equal(png.subarray(-12).toString('hex'), '0000000049454e44ae426082', file + ' incomplete')
    const section = sections[i]
    assert(section.startsWith(version + '\n'), sample.id + ' missing ' + version)
    assert(section.includes(imageFile(sample, stage)), sample.id + ' missing image file in ' + version)
    assert(result.includes(outcome) && section.includes(resultText(result)), sample.id + ' missing result in ' + version)
    for (const body of [section, pages.get('Gallery-' + sample.group)]) {
      assert(body.includes('`' + action + '` → `' + outcome + '`'), sample.id + ' missing action in ' + version)
    }
  }
  for (const name of [casePage(sample.id), 'Gallery-' + sample.group]) {
    const body = pages.get(name)
    assert(body.includes(sample.spec) && body.includes(sample.caption), name + ' missing UX evidence')
    assert(body.includes(jump(previewID(sample))), name + ' missing return link for ' + sample.id)
    if (name.startsWith('Gallery-')) assert(body.includes(link(sample.name, jump(previewID(sample)))), name + ' missing shortcut')
  }
  for (const page of ['UX-Questions', 'Gallery-' + sample.group]) {
    assert(pages.get(page).includes('(' + exampleURL(sample) + ')'), page + ' missing ' + sample.id)
  }
}
const comparisons = new Map([['Gallery', [featured]]])
for (const [group, items] of groups) comparisons.set('Gallery-' + group, items)
for (const item of examples) comparisons.set(casePage(item.id), [item])
// A linked thumbnail would follow the PNG instead of toggling the disclosure.
for (const [name, body] of pages) {
  const pairs = [...body.matchAll(/<details>\n<summary>(.*?)<\/summary>(.*?)<\/details>/gs)].filter(([, summary]) => summary.includes('<img'))
  const expected = comparisons.get(name) ?? []
  assert.equal(pairs.length, expected.length, name + ' comparison count')
  for (const [i, [, summary, expanded]] of pairs.entries()) {
    assert(!summary.includes('<a ') && !summary.includes(']('), name + ' linked thumbnail')
    for (const stage of stages) {
      const url = imageURL(expected[i], stage)
      assert(summary.includes(`<picture><img src="${url}" width="49%"`), name + ' missing preview ' + url)
      assert(expanded.includes(`<picture><img src="${url}" width="100%"`), name + ' missing full image ' + url)
      assert(expanded.includes('](' + url + ')'), name + ' missing PNG link ' + url)
    }
  }
}
if (update || process.argv.includes('--wiki')) {
  mkdirSync('wiki-preview', { recursive: true })
  for (const [name, body] of pages) writeFileSync('wiki-preview/' + name + '.md', body + '\n')
}
console.log(examples.length + ' profile previews checked in ' + groups.size + ' categories and ' + questions.length + ' UX topics')
