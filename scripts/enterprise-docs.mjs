import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { cases, categories, repositories, read } from './enterprise-data.mjs'

const url = 'https://github.com/Billy775326/frontend-md'
const wiki = url + '/wiki/Enterprise'
const write = process.argv.includes('--write')
const index = new Map()
const roles = {
  'Operations · 业务后台': ['ERP', 'SCM', 'CRM', 'OA', 'HRM', 'QMS', 'PLM', 'BI'],
  'Field · 现场作业': ['WMS', 'MES'],
  'Administration · 系统管理': ['ADMIN'],
  'Service · 服务与协作': ['ITSM', 'Support', 'PM']
}
const summary = `${repositories.size} repositories · ${categories.size} categories · ${cases.size} page studies　/　${repositories.size} 个公开仓库，${categories.size} 个分类，${cases.size} 个页面案例`
const note = 'These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。'
const offline = `[Download ZIP · 下载仓库](${url}/archive/refs/heads/main.zip) → ` + '`enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。'
const join = lines => lines.filter(Boolean).join('\n\n') + '\n'
const both = pair => pair.join('　')
const name = item => item.project + ' · ' + item.title.join(' · ')
const output = (file, body) => {
  if (write) writeFileSync('enterprise/' + file, body)
  else assert.equal(read(file), body, file + ' needs npm run enterprise:refresh')
}
const stage = (file, body) => {
  if (!write) return
  mkdirSync('wiki-preview', { recursive: true })
  writeFileSync('wiki-preview/' + file + '.md', body)
}

for (const [id, item] of cases) {
  const repo = 'https://github.com/' + item.repo
  const heading = '# ' + item.category + ' / ' + name(item)
  const sources = `[${item.repo} · ${item.revision.slice(0, 8)}](${repo}/tree/${item.revision}) · [File change · 文件变更 ${item.date}](${repo}/commit/${item.change}) · [Project reference · 项目参考](${item.guide})`
  const facts = item.sections.map(s => {
    const anchor = `${repo}/blob/${item.revision}/${s.path}#L${s.start}-L${s.end}`
    const ref = `[${s.path.split('/').at(-1)} · L${s.start}–${s.end}](${anchor})`
    return `### ${both(s.title)}\n\n${both(s.fact)}\n\n${ref}　` + s.keys.map(k => '`' + k + '`').join(' ')
  })
  const proposals = item.sections.map(s => `**${both(s.title)}**　${both(s.proposal)}`)
  const question = '> ' + both(item.question)
  const check = '**Verify in source · 源码复核**　' + both(item.verify)
  const scope = '**Scope · 边界**　' + both(item.limit)
  const design = '**Reading order · 阅读顺序**　' + both(item.layout)
  const modes = ['DESIGN.md', 'DESIGN.md + UX.md']
  const images = ['design.png', 'design-ux.png']
  const docs = ['DESIGN.md', 'UX.md', 'WORKFLOW.md', 'example.js']
  const nav = '[Index · 索引](../README.md) · ' + docs.map(d => `[${d}](${d})`).join(' · ') + ` · [Wiki](${wiki}-${id})`
  const previews = [note, ...images.map((file, i) => `![${name(item)} · ${modes[i]}](${file})`)]
  const head = [heading, nav, question, sources]
  output(id + '/DESIGN.md', join([...head, design, '## Page structure · 页面结构', ...facts, scope, ...previews]))
  output(id + '/UX.md', join([...head, '## Interaction proposals · 体验建议',
    ...facts.map((fact, i) => fact + '\n\n**Proposal · 建议**　' + both(item.sections[i].proposal)), check, scope, ...previews]))
  output(id + '/WORKFLOW.md', join([...head, '## Review path · 核对路径',
    item.sections.map(s => both(s.title)).join(' → '), ...facts, check, scope, offline]))

  const pngs = images.map(file => readFileSync('enterprise/' + id + '/' + file))
  for (const png of pngs) {
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.equal(png.subarray(-12).toString('hex'), '0000000049454e44ae426082')
  }
  assert(!pngs[0].equals(pngs[1]))
  const files = images.map(file => `https://raw.githubusercontent.com/Billy775326/frontend-md/main/enterprise/${id}/${file}`)
  const pictures = width => files.map((src, i) =>
    `<picture><img src="${src}" width="${width}%" align="top" alt="${name(item)} · ${modes[i]}"></picture>`)
  const peers = categories.get(item.category).filter(([key]) => key !== id)
  const related = peers.map(peer => `[Compare · 同类案例　${name(peer[1])}](${wiki}-${peer[0]})`).join(' · ')
  stage('Enterprise-' + id, join([
    `[Enterprise · 企业应用](${wiki})　${related}`, heading, question, sources, design, note,
    '<a name="pair"></a>',
    '<details>\n<summary><strong>DESIGN.md　/　DESIGN.md + UX.md</strong> · Expand or collapse · 点图展开或收起<br>\n' + pictures(49).join(' ') + '</summary>',
    ...pictures(100).map((img, i) => `**${modes[i]}** · [Open PNG · 打开原图](${files[i]})\n\n${img}`),
    '[↑ Back to thumbnails · 回到缩略图](#user-content-pair)\n\n</details>',
    '## Implementation · 现有实现', ...facts, '## UX proposals · 体验建议', ...proposals, check, scope,
    docs.map(d => `[${d}](${url}/blob/main/enterprise/${id}/${d})`).join(' · '), offline, related
  ]))
}
for (const [role, names] of Object.entries(roles)) {
  const rows = names.map(category => {
    const entries = categories.get(category)
    assert(entries, category)
    return '|' + category + ' | ' + entries.map(([id, item]) => `[${name(item)}](${wiki}-${id})`).join('<br>') + ' |'
  })
  const anchor = role.split(' ')[0].toLowerCase()
  index.set(anchor, `<a name="${anchor}"></a>\n\n## ${role}\n\n| Area · 领域 | Case · 源码案例 |\n| --- | --- |\n${rows.join('\n')}`)
}
assert.deepEqual(Object.values(roles).flat().sort(), [...categories.keys()].sort())
const title = '# Enterprise source studies · 企业应用源码案例'
const intro = 'Each case covers a specific page or form at a pinned revision. A repository may contribute several cases. 同一项目可覆盖多个业务页面，分类数量不限制项目数量。'
const menu = Object.keys(roles).map((role, i) => `[${role}](#user-content-${[...index.keys()][i]})`).join(' · ')
stage('Enterprise', join([`[Home](${url}/wiki) · [中文首页](${url}/wiki/Home-zh-CN) · [134 visual references · 视觉图库](${url}/wiki/Gallery)`,
  title, summary, intro, menu, ...index.values(), note, offline, `[Documents · 设计文档](${url}/tree/main/enterprise)`]))
output('README.md', join([title, `[Project](../README.md) · [中文说明](../docs/README.zh-CN.md) · [Wiki](${wiki}) · [Reader design](DESIGN.md) · [Offline reader](index.html)`,
  summary, intro, note, offline, ...index.values(),
  '## Local documents · 本地文档',
  [...categories.values()].flat().map(([id, item]) => `- ${name(item)}　[DESIGN](${id}/DESIGN.md) · [UX](${id}/UX.md) · [Workflow](${id}/WORKFLOW.md)`).join('\n'),
  '## Maintain · 维护',
  'Edit the case metadata in `<id>/example.js`. Include the upstream commit, SHA-256 of each cited file, line ranges, identifiers, behavior, proposed changes and limits. Register its script in `index.html`. For new categories update the role index in `scripts/enterprise-docs.mjs`.',
  'After [browser setup](../README.md#verification), run `npm run enterprise:sources` online to verify source files and identifiers. Run `npm run enterprise:refresh` to rebuild documents, images and the local Wiki preview. Run `npm run enterprise:check` to check the result. Review the behavior and proposals manually before publication.',
  '编辑案例目录中的 `example.js`，登记固定版本与行号，区分源码行为和建议。联网校验仅核对文件与标识符，业务含义需人工复核。刷新命令只生成本地文件。'
]))
console.log(`${cases.size} enterprise source studies checked`)
