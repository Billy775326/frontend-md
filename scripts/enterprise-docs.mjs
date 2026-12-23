import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { cases, categories, repositories, read } from './enterprise-data.mjs'

const repo = 'https://github.com/Billy775326/frontend-md'
const wiki = repo + '/wiki'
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
const categoryURL = (key) => wiki + '/Gallery-workflow-' + key
const areaGroups = Map.groupBy([...cases], ([, item]) => both(item.area))
const areaId = (area) => area.split(' · ')[0].toLowerCase().replaceAll(' ', '-')
const paths = ['DESIGN.md', 'UX.md', 'WORKFLOW.md', 'demo.js']
const pair = (id, item) => {
  const modes = ['DESIGN.md', 'DESIGN.md + UX.md']
  const files = ['design.png', 'design-ux.png'].map(
    (file) => `https://raw.githubusercontent.com/Billy775326/frontend-md/main/enterprise/${id}/${file}`
  )
  const pictures = (width) =>
    files.map(
      (src, i) =>
        `<picture><img src="${src}" width="${width}%" align="top" alt="${name(item)} · ${modes[i]}"></picture>`
    )
  return [
    `<a name="pair-${id}"></a>`,
    '<details>\n<summary><strong>DESIGN.md　/　DESIGN.md + UX.md</strong> · Expand or collapse · 点图展开或收起<br>\n' +
      pictures(49).join(' ') +
      '</summary>',
    ...pictures(100).map((img, i) => `**${modes[i]}** · [Open PNG · 打开原图](${files[i]})\n\n${img}`),
    `[↑ Back · 回到缩略图](#user-content-pair-${id})\n\n</details>`,
  ].join('\n\n')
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
  const nav =
    '[Index · 索引](../README.md) · ' +
    paths.map((d) => `[${d}](${d})`).join(' · ') +
    ` · [Wiki](${wiki}/Enterprise-${id})`
  const previews = ['design.png', 'design-ux.png'].map(
    (file, i) => `![${name(item)} · ${i ? 'DESIGN + UX' : 'DESIGN'}](${file})`
  )
  const head = [heading, nav, context, question, note]
  const references = ['## Reference project · 参考项目', sources, evidence]
  output(
    id + '/DESIGN.md',
    join([
      ...head,
      '## Layout · 版面',
      both(item.layout),
      step,
      previews[0],
      delta,
      previews[1],
      run,
      sources,
    ])
  )
  output(
    id + '/UX.md',
    join([
      ...head,
      step,
      delta,
      task,
      recovery,
      '## Adaptation notes · 接入其他项目时的建议',
      ...item.sections.map((s) => `**${both(s.title)}**　${both(s.proposal)}`),
      run,
      ...previews,
      sources,
    ])
  )
  output(
    id + '/WORKFLOW.md',
    join([...head, run, step, task, delta, recovery, ...references, both(item.limit)])
  )
  const pngs = ['design.png', 'design-ux.png'].map((file) => readFileSync('enterprise/' + id + '/' + file))
  for (const png of pngs) {
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.equal(png.subarray(-12).toString('hex'), '0000000049454e44ae426082')
  }
  assert(!pngs[0].equals(pngs[1]))
  const related = categories
    .get(item.category)
    .filter(([key]) => key !== id)
    .map(([key, peer]) => link(key, peer))
    .join(' · ')
  stage(
    'Enterprise-' + id,
    join([
      gallery,
      `[${item.category}](${categoryURL(item.category)}) / ${both(item.role)}`,
      heading,
      question,
      context,
      step,
      '<a name="pair"></a>',
      pair(id, item),
      '**DESIGN.md**　' + both(item.layout),
      delta,
      task,
      run,
      recovery,
      note,
      paths.map((d) => `[${d}](${repo}/blob/main/enterprise/${id}/${d})`).join(' · '),
      '## Reference project · 参考项目',
      sources,
      related && '**More in ' + item.category + ' · 同类案例**　' + related,
    ])
  )
}

for (const [category, entries] of categories) {
  stage(
    'Gallery-workflow-' + category,
    join([
      gallery,
      '# ' + category + ' · Workflow gallery · 交互对照图库',
      note,
      entries
        .map(([id, item]) => `- ${link(id, item)}　${both(item.role)} · ${both(item.pattern)}`)
        .join('\n'),
      ...entries.flatMap(([id, item]) => [
        '## ' + name(item),
        both(item.action),
        pair(id, item),
        both(item.delta),
        link(id, item) + ' · ' + gallery,
      ]),
    ])
  )
}

const directory = [...areaGroups].map(([area, entries]) => {
  const rows = entries.map(
    ([id, item]) =>
      `| [${item.category}](${categoryURL(item.category)}) | ${link(id, item)} | ${both(item.role)} | ${both(item.pattern)} | ${item.project} |`
  )
  return `<a name="${areaId(area)}"></a>\n\n## ${area}\n\n| Area · 分类 | Workflow · 业务流程 | Role · 岗位 | Design · 设计语言 | Reference · 参考项目 |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}`
})
const summary = `${cases.size} workflows · ${categories.size} categories · ${repositories.size} reference repositories　/　${cases.size} 个方案，${categories.size} 个分类，${repositories.size} 个参考仓库`
const title = '# Enterprise workflows · 企业应用与管理后台'
const intro =
  'Filter by workflow, project, role and design language in the offline gallery. Switch modes without losing the draft. 离线版可组合筛选业务流程、参考项目、岗位和设计语言，切换版本会保留输入，同类方案可以两两对照。'
const menu = [...areaGroups.keys()].map((area) => `[${area}](#user-content-${areaId(area)})`).join(' · ')
stage('Enterprise', join([gallery, title, summary, menu, intro, offline, note, ...directory, gallery]))
output(
  'README.md',
  join([
    title,
    gallery,
    summary,
    intro,
    note,
    offline,
    ...directory,
    '## Local documents · 本地文档',
    [...cases]
      .map(([id, item]) => `- ${name(item)}　${paths.map((file) => `[${file}](${id}/${file})`).join(' · ')}`)
      .join('\n'),
    '## Maintain · 维护',
    'Add a stable folder per distinct decision. No quota applies to projects, categories or variants. Provide a real reference at a pinned revision, a role, workflow, design language, UX question and observable trial. Keep simulated records separate from source observations.',
    'Edit `example.js` for bilingual metadata and `demo.js` for local behavior, fictional inputs and the shared screenshot action. Run `npm run enterprise:sources` online to verify upstream hashes and identifiers. After [browser setup](../README.md#verification), run `npm run enterprise:refresh` to discover folders, capture both modes and stage Wiki pages in `wiki-preview/`. Run `npm run enterprise:check` and review the changes before publishing.',
    '按真实项目、岗位、业务流程和设计语言持续收录，同类可有多套方案，不设配额。每套需说明独立决策、参考依据与可复核操作。新增目录后运行刷新命令即可更新注册表、预览、图库和问题索引。核对本地 Wiki 工作区可运行 `npm run wiki:check`。',
  ])
)
console.log(`${cases.size} enterprise workflows checked`)
