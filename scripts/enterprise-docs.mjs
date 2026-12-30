import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { cases, categories, repositories, read } from './enterprise-data.mjs'

import {
  categoryIntro,
  categoryLink,
  categoryURL,
  comparison,
  enterprise,
  guide,
  previewTable,
  references as referenceHeading,
  sectionLinks,
  seeAlso,
  topics,
  wiki,
  workflowCategory,
} from './wiki-style.mjs'
const repo = 'https://github.com/Billy775326/frontend-md'
const write = process.argv.includes('--write')
const join = (lines) => lines.filter(Boolean).join('\n\n') + '\n'
const both = (pair) => pair.join(' · ')
const name = (item) => both(item.title)
const link = (id, item) => `[${name(item)}](${wiki}/Enterprise-${id})`
const gallery = `[Gallery · 全部分类](${wiki}/Gallery#user-content-categories) · [Index · 查找案例](${wiki}/Gallery-Index) · [UX questions · 交互问题](${wiki}/UX-Questions)`
const note =
  'Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。'
const offline =
  `[Download ZIP · 下载并解压](${repo}/archive/refs/heads/main.zip) → ` + '`enterprise/index.html`'
const output = (file, body) => {
  if (write) writeFileSync('enterprise/' + file, body)
  else assert.equal(read(file), body, file + ' needs npm run enterprise:refresh')
}
const stage = (file, body) => {
  if (!write && !process.argv.includes('--stage')) return
  mkdirSync('wiki-preview', { recursive: true })
  writeFileSync('wiki-preview/' + file + '.md', body)
}
const areaGroups = Map.groupBy([...cases], ([, item]) => both(item.area))
const areaId = (area) => area.split(' · ')[0].toLowerCase().replaceAll(' ', '-')
const paths = ['DESIGN.md', 'UX.md', 'WORKFLOW.md', 'demo.js']
const screenshots = {
  en: ['design-en.png', 'design-ux-en.png'],
  zh: ['design.png', 'design-ux.png'],
}
const pair = (id, item, locale = 'en') => {
  const files = screenshots[locale].map(
    (file) => `https://raw.githubusercontent.com/Billy775326/frontend-md/main/enterprise/${id}/${file}`
  )
  return (
    `<a name="pair-${id}"></a>\n\n` +
    comparison(
      locale === 'zh' ? item.title[1] : name(item),
      'pair-' + id,
      files,
      locale === 'zh' ? 'zh' : undefined
    )
  )
}
const parent = `[${enterprise.en} · ${enterprise.zh}](${enterprise.url})`
const contextLine = (item) => {
  const { en, zh } = workflowCategory(item.category)
  return `**Category · 类别**　${en} · ${zh}`
}

for (const [id, item] of cases) {
  const upstream = 'https://github.com/' + item.repo
  const heading = '# ' + item.category + ' / ' + name(item)
  const sources = `[${item.project} · ${item.revision.slice(0, 8)}](${upstream}/tree/${item.revision}) · [File change · 文件变更 ${item.date}](${upstream}/commit/${item.change}) · [Reference · 项目参考](${item.guide})`
  const evidence = item.sections
    .map((s) => {
      const anchor = `${upstream}/blob/${item.revision}/${s.path}#L${s.start}-L${s.end}`
      return `- [${both(s.title)} · L${s.start}–${s.end}](${anchor})　${both(s.fact)}`
    })
    .join('\n')
  const question = '> ' + both(item.question)
  const context = `**Role · 岗位**　${both(item.role)}　　**Design language · 设计语言**　${both(item.pattern)}`
  const step = '**Same action · 同一步操作**　' + both(item.action)
  const delta = '**DESIGN.md + UX.md**　' + both(item.delta)
  const task = '**Try it · 试一试**　' + both(item.trial)
  const recovery =
    id === 'bi'
      ? 'Clear the region and restore the original page size or select Reset. 清除区域并恢复原页大小，也可重置。'
      : 'Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。'
  const run = offline + ' → `#' + id + '` · ' + name(item)
  const head = (current) => [
    heading,
    [
      '[Index · 索引](../README.md#' + areaId(both(item.area)) + ')',
      ...paths.map((file) => (file === current ? `**${file}**` : `[${file}](${file})`)),
      `[Wiki](${wiki}/Enterprise-${id})`,
    ].join(' · '),
    question,
    context,
  ]
  const { path, title, decision } = item.control
  const guidance = (base) =>
    `[${both(title)}](${base}/patterns/${path}.md)　${decision[0]}\n\n${decision[1]}`
  const exampleTable = previewTable(name(item), screenshots.en)
  const walkthrough = ['## Walkthrough · 操作流程', run, task, recovery]
  const references = ['## Reference project · 参考项目', sources, note]
  output(
    id + '/DESIGN.md',
    join([
      ...head('DESIGN.md'),
      '## Layout · 版面',
      both(item.layout),
      step,
      exampleTable,
      delta,
      run,
      ...references,
    ])
  )
  output(
    id + '/UX.md',
    join([
      ...head('UX.md'),
      delta,
      step,
      exampleTable,
      ...walkthrough,
      '## Control choice and limits · 控件与适用边界',
      guidance('../..'),
      '## Adaptation notes · 接入其他项目时的建议',
      ...item.sections.map((s) => `**${both(s.title)}**　${both(s.proposal)}`),
      ...references,
    ])
  )
  output(
    id + '/WORKFLOW.md',
    join([
      ...head('WORKFLOW.md'),
      step,
      exampleTable,
      delta,
      ...walkthrough,
      ...references,
      evidence,
      both(item.limit),
    ])
  )
  const pngs = Object.values(screenshots)
    .flat()
    .map((file) => readFileSync('enterprise/' + id + '/' + file))
  for (const [i, png] of pngs.entries()) {
    assert(!pngs.slice(0, i).some((other) => other.equals(png)), id + ' needs distinct screenshots')
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.equal(png.subarray(-12).toString('hex'), '0000000049454e44ae426082')
  }
  const related = categories
    .get(item.category)
    .filter(([key]) => key !== id)
    .map(([key, peer]) => link(key, peer))
    .join(' · ')
  stage(
    'Enterprise-' + id,
    join([
      '**' + name(item) + '**',
      both(item.question),
      parent + '　·　' + sectionLinks,
      contextLine(item),
      context,
      '<a name="pair"></a>',
      step,
      pair(id, item),
      note,
      '<a name="design"></a>',
      '## DESIGN.md',
      both(item.layout),
      '<a name="design-ux"></a>',
      '## DESIGN.md + UX.md',
      both(item.delta),
      '<a name="trial"></a>',
      '## Walkthrough · 操作流程',
      run,
      task,
      recovery,
      '<a name="review"></a>',
      '## Review · 设计评审',
      '**Control choice and limits · 控件与适用边界**　' + guidance(repo + '/blob/main'),
      ...item.sections.map((section) => `- **${both(section.title)}**　${both(section.proposal)}`),
      seeAlso,
      related,
      categoryLink + ' · ' + topics,
      referenceHeading,
      sources,
      paths.map((d) => `[${d}](${repo}/blob/main/enterprise/${id}/${d})`).join(' · '),
    ])
  )
}

function showcase(page, info, entries, shortcuts) {
  const grouped = page === 'Enterprise'
  const headings = new Map()
  if (grouped) {
    for (const [area, group] of areaGroups) {
      headings.set(group[0][0], `<a name="${areaId(area)}"></a>\n\n## ${area}`)
    }
  }
  const rows = entries.map(([id, item]) => `| [${item.project}](${wiki}/Enterprise-${id}) | ${name(item)} |`)
  stage(
    page,
    join([
      ...categoryIntro(info, shortcuts, rows),
      ...entries.flatMap(([id, item]) => [
        headings.get(id),
        `<a name="example-${id}"></a>`,
        (grouped ? '### ' : '## ') + name(item),
        contextLine(item),
        `**${both(item.role)}**　·　${both(item.action)}`,
        pair(id, item),
        both(item.delta),
        `[${item.project} · 完整案例](${wiki}/Enterprise-${id}) · [UX.md](${repo}/blob/main/enterprise/${id}/UX.md) · [↑ Index · 目录](#user-content-examples)`,
      ]),
      seeAlso,
      [page !== 'Enterprise' && parent, categoryLink, topics, guide].filter(Boolean).join(' · '),
    ])
  )
}
const shortcuts = (entries) =>
  entries.map(([id, item]) => `[${name(item)}](#user-content-example-${id})`).join(' · ')
// Keep existing deep links usable. The main catalog exposes only the umbrella category.
for (const [key, entries] of categories) {
  showcase('Gallery-workflow-' + key, workflowCategory(key), entries, shortcuts(entries))
}
const contents = [...areaGroups]
  .map(([area, entries]) => `- [${area}](#user-content-${areaId(area)}) (${entries.length})`)
  .join('\n')
showcase('Enterprise', enterprise, [...areaGroups.values()].flat(), contents)

const directory = [...areaGroups].map(([area, entries]) => {
  const rows = entries.map(([id, item]) => {
    const docs = paths
      .map((file) => `[${file.replace(/\.md$/, '')}](${id}/${file})`)
      .join(' · ')
    return `| ${link(id, item)}<br>${both(item.role)}<br>${docs} | ${item.project} · [${item.category}](${categoryURL(item.category)})<br>${both(item.pattern)} |`
  })
  return [
    `<a name="${areaId(area)}"></a>`,
    '## ' + area,
    ['| Task and role · 任务与岗位 | Reference and pattern · 参考与交互 |', '| --- | --- |', ...rows].join(
      '\n'
    ),
    '[↑ Index · 目录](#workflows)',
  ].join('\n\n')
})
const summary = `${cases.size} workflows across ${categories.size} business areas draw on ${repositories.size} public repositories. Select a task to compare both versions in the Wiki.`
output(
  'README.md',
  join([
    '# Enterprise workflows · 企业应用与管理后台',
    gallery,
    summary,
    `按岗位选任务，点任务名查看两版操作对照。${cases.size} 个流程覆盖 ${categories.size} 个业务领域，参考了 ${repositories.size} 个开源仓库。`,
    '<a name="workflows"></a>',
    [...areaGroups].map(([area, entries]) => `[${area}](#${areaId(area)}) (${entries.length})`).join(' · '),
    offline,
    'Filter by role, project and design language. Switch modes without losing the draft. 离线版可组合筛选，切换版本时保留草稿，也可以并排对照同类任务。',
    note,
    '## Local documents · 本地文档',
    'Use **DESIGN** for layout, **UX** for decisions and recovery, and **WORKFLOW** for pinned sources and implementation limits. 每个任务目录都提供版面、交互和流程依据。打开同目录的 `demo.js` 查看交互实现。',
    ...directory,
    '## Maintain · 维护',
    'Add a stable folder per distinct decision. For a new domain, define bilingual labels and scope in [categories.json](categories.json). No quota applies to projects, categories or variants. Provide a real reference at a pinned revision, a role, workflow, design language, UX question and observable trial. Keep simulated records separate from source observations.',
    'Edit `example.js` for bilingual metadata and `demo.js` for local behavior, fictional inputs and the shared screenshot action. Run `npm run enterprise:sources` online to verify upstream hashes and identifiers. After [browser setup](../README.md#verification), use `npm run test:pages -- scan --capture` to check one workflow and refresh its images. Replace `scan` with the affected folder names. For new folders run `node scripts/enterprise-data.mjs --register` first. Run `node scripts/enterprise-docs.mjs --write` and `node scripts/gallery-docs.mjs --wiki` to update documents and stage Wiki pages. Reserve `npm run enterprise:refresh` for a full rebuild.',
    '按真实项目、岗位、业务流程和设计语言持续收录，同类可有多套方案，不设配额。每套需说明独立决策、参考依据与可复核操作。新业务领域在 [categories.json](categories.json) 填写中英文名称与范围。单页或公共组件修改只传入受影响的目录名，新增目录先更新注册表。核对本地 Wiki 工作区可运行 `npm run wiki:check`。',
  ])
)

// Use the original Chinese captures in both editions of the Chinese guide.
function chineseGuide(onWiki) {
  const prefix = onWiki ? 'user-content-' : ''
  const sections = [...areaGroups].map(([area, entries]) => {
    const label = area.split(' · ')[1]
    return [
      `<a name="${areaId(area)}"></a>`,
      '## ' + label,
      [
        '| 岗位 | 任务 | 参考项目 |',
        '| --- | --- | --- |',
        ...entries.map(
          ([id, item]) =>
            `| ${item.role[1]} | [${item.title[1]}](#${prefix}example-${id}) | ${item.project} |`
        ),
      ].join('\n'),
      ...entries.flatMap(([id, item]) => [
        `<a name="example-${id}"></a>`,
        '### ' + item.title[1],
        `**${workflowCategory(item.category).zh}**　·　${item.role[1]}　·　${item.pattern[1]}`,
        item.question[1],
        `**同一步操作**　${item.action[1]}`,
        onWiki
          ? pair(id, item, 'zh')
          : previewTable(
              item.title[1],
              screenshots.zh.map((file) => id + '/' + file)
            ),
        item.delta[1],
        `**试一试**　${item.trial[1]}`,
        `[${item.project} · 完整案例](${wiki}/Enterprise-${id}) · [UX.md](${repo}/blob/main/enterprise/${id}/UX.md) · [↑ 目录](#${prefix}examples)`,
      ]),
    ]
  })
  return join([
    onWiki ? '**' + enterprise.zh + '**' : '# ' + enterprise.zh,
    enterprise.description,
    '解压项目后打开 `enterprise/index.html`，切换到中文。两版使用相同的模拟数据，参考项目仅用于说明设计来源。',
    '<a name="examples"></a>',
    '## 目录',
    [...areaGroups]
      .map(([area, entries]) => `- [${area.split(' · ')[1]}](#${prefix}${areaId(area)})（${entries.length}）`)
      .join('\n'),
    ...sections.flat(),
  ])
}
output('README.zh-CN.md', chineseGuide(false))
stage('Enterprise-zh-CN', chineseGuide(true))
console.log(`${cases.size} enterprise workflows checked`)
