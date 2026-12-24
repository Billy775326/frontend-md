import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const names = JSON.parse(readFileSync('enterprise/categories.json', 'utf8'))

export function workflowCategory(key) {
  const entry = names[key]
  assert(
    Array.isArray(entry) && entry.length === 4 && entry.every((text) => text.trim()),
    'Add bilingual labels and a scope description for ' + key + ' to enterprise/categories.json'
  )
  const [en, zh, summary, description] = entry
  assert.match(en, /[a-z]/)
  assert.match(zh, /[\u4e00-\u9fff]/)
  return { en, zh, summary, description }
}

export const wiki = 'https://github.com/Billy775326/frontend-md/wiki'
export const categoryURL = (key) => wiki + '/Gallery-workflow-' + key
export const seeAlso = '## See also · 参见'
export const references = '## References · 参考资料'
export const categoryLink = '[Categories · 分类](' + wiki + '/Gallery#user-content-categories)'
export const topics = '[UX questions · 交互问题](' + wiki + '/UX-Questions)'
export const guide =
  '[Offline guide](' + wiki + '/Getting-Started) · [离线指南](' + wiki + '/Getting-Started-zh-CN)'
export const sectionLinks = [
  '[DESIGN.md](#user-content-design)',
  '[DESIGN.md + UX.md](#user-content-design-ux)',
  '[Walkthrough · 操作流程](#user-content-trial)',
  '[Review · 设计评审](#user-content-review)',
].join(' · ')

export function categoryIntro({ en, zh, summary, description }, shortcuts, rows) {
  return [
    `**${en} · ${zh}**`,
    summary,
    description,
    '<a name="examples"></a>',
    '## Contents · 目录',
    shortcuts,
    `<details>\n<summary>Workflows · 案例列表（${rows.length}）</summary>\n\n` +
      ['| Example · 示例 | Task · 任务 |', '| --- | --- |', ...rows].join('\n') +
      '\n\n</details>',
    'The images show the same action with fictional data. 两版截图采用相同的模拟数据，展示同一步操作。',
  ]
}

// Repository Markdown links to the original files. Wiki comparisons expand in place.
export function previewTable(label, files) {
  const modes = ['DESIGN.md', 'DESIGN.md + UX.md']
  const images = files.map((file, i) => `[![${label} · ${modes[i]}](${file})](${file})`)
  return ['| DESIGN.md | DESIGN.md + UX.md |', '| --- | --- |', '| ' + images.join(' | ') + ' |'].join('\n')
}

// A plain picture inside summary stays on the current Wiki page when selected.
export function comparison(label, target, files, locale) {
  const caption = (en, zh) => (locale === 'zh' ? zh : locale === 'en' ? en : en + ' · ' + zh)
  const escaped = label
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
  const modes = ['DESIGN.md', 'DESIGN.md + UX.md']
  const picture = (i, width) =>
    `<picture><img src="${files[i]}" width="${width}%" align="top" alt="${escaped} · ${modes[i]}"></picture>`
  return [
    '<details>\n<summary><strong>DESIGN.md　/　DESIGN.md + UX.md</strong> · ' +
      caption('Expand or collapse', '点图展开或收起') +
      '<br>\n' +
      files.map((_, i) => picture(i, 49)).join(' ') +
      '</summary>',
    ...files.map(
      (url, i) => `**${modes[i]}** · [${caption('Open PNG', '打开原图')}](${url})\n\n${picture(i, 100)}`
    ),
    `[↑ ${caption('Back to thumbnails', '回到缩略图')}](#user-content-${target})`,
    '</details>',
  ].join('\n\n')
}

export const enterprise = {
  en: 'Enterprise Applications & Administration',
  zh: '企业应用与管理后台',
  summary:
    'These examples cover decisions made by employees, operators and administrators, from submitting a request to reviewing access.',
  description: '本类收录员工自助、业务处理、现场作业和系统管理等场景，涵盖从发起申请到复核权限的不同决策。',
  url: wiki + '/Enterprise',
}
