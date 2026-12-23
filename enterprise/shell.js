'use strict'
const apps = new Map()
const main = document.querySelector('main')
const select = document.querySelector('#workflow')
const language = document.querySelector('#language')
const modes = document.querySelector('#modes')
let lang = 1
let enhanced = false
const t = (en, zh) => lang ? zh : en
const label = item => item.category + ' · ' + item.project + ' / ' + item.title[lang]

function element(parent, tag, text, attrs = {}) {
  const node = document.createElement(tag)
  if (text != null) node.textContent = text
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value)
  parent.append(node)
  return node
}

function source(parent, name, href) {
  return element(parent, 'a', name + ' ↗', { href, target: '_blank', rel: 'noopener noreferrer' })
}

function directory(groups) {
  element(main, 'small', t('PROJECT INDEX', '项目索引'))
  element(main, 'h1', t('Enterprise workflows', '企业应用与管理后台'))
  const count = new Set([...apps.values()].map(item => item.repo)).size
  element(main, 'p', t(`${count} repositories · ${groups.size} categories · ${apps.size} source studies`,
    `${count} 个开源仓库　/　${groups.size} 个分类　/　${apps.size} 个源码案例`))
  element(main, 'p', t('Read the source, compare UX proposals and open the upstream files online. No business records are included.',
    '离线阅读项目规则与体验建议，联网可打开上游源码。案例不含业务记录。'))
  const grid = element(main, 'div', null, { class: 'grid' })
  for (const [name, entries] of groups) {
    const group = element(grid, 'section')
    element(group, 'h2', name)
    for (const [id, item] of entries) {
      const link = element(group, 'a', item.project, { href: '#' + id })
      element(link, 'span', item.title[lang] + ' →')
    }
  }
}

function study(panel, id, item) {
  const repo = 'https://github.com/' + item.repo
  const line = element(panel, 'div', null, { class: 'meta' })
  element(line, 'small', item.category + '  /  ' + item.project)
  source(line, item.repo + ' @ ' + item.revision.slice(0, 8), repo + '/tree/' + item.revision)
  element(panel, 'h2', item.title[lang])
  element(panel, 'p', item.question[lang], { class: 'question' })
  element(panel, 'p', item.layout[lang])
  for (const s of item.sections) {
    const section = element(panel, 'section', null, { class: 'rule' })
    const content = element(section, 'div')
    element(content, 'h3', s.title[lang])
    source(content, s.path.split('/').at(-1) + ` · L${s.start}–${s.end}`,
      repo + '/blob/' + item.revision + '/' + s.path + `#L${s.start}-L${s.end}`)
    const details = element(section, 'div')
    element(details, 'p', s.fact[lang])
    const fields = element(details, 'div', null, { class: 'keys' })
    for (const key of s.keys) element(fields, 'code', key)
    if (enhanced) {
      const note = element(details, 'aside')
      element(note, 'strong', t('UX proposal', 'UX 建议'))
      element(note, 'span', s.proposal[lang])
    }
  }
  if (enhanced) {
    const task = element(panel, 'div', null, { class: 'task' })
    element(task, 'strong', t('Check', '复核'))
    element(task, 'span', item.verify[lang])
  }
  element(panel, 'p', item.limit[lang], { class: 'limit' })
  const links = element(panel, 'div', null, { class: 'links' })
  source(links, t('Project reference', '项目参考'), item.guide)
  source(links, t('File history', '文件变更') + ' · ' + item.date + ' / ' + item.change.slice(0, 8), repo + '/commit/' + item.change)
  for (const file of ['DESIGN', 'UX', 'WORKFLOW']) source(links, file + '.md', id + '/' + file + '.md')
}

function render() {
  const [id, requested] = location.hash.slice(1).split('+')
  const current = apps.get(id)
  const groups = Map.groupBy([...apps], ([, item]) => item.category)
  document.documentElement.lang = t('en', 'zh-CN')
  language.textContent = t('简体中文', 'English')
  select.replaceChildren(new Option(t('All cases', '全部案例'), 'all'))
  for (const entries of groups.values()) {
    for (const [key, item] of entries) select.add(new Option(label(item), key))
  }
  select.value = current ? id : 'all'
  modes.hidden = !current
  for (const button of modes.children) button.setAttribute('aria-pressed', (button.id === 'ux') === enhanced)
  main.replaceChildren()
  document.title = (current ? label(current) : 'Enterprise') + ' · frontend-md'
  if (!current) return directory(groups)
  const peers = groups.get(current.category).filter(([key]) => key !== id)
  const compare = peers.find(([key]) => key === requested)
  const bar = element(main, 'div', null, { class: 'bar' })
  element(bar, 'h1', t('Source review · No business records', '源码解读 · 不含业务记录'))
  if (compare) {
    element(bar, 'a', t('Single view', '单页阅读'), { href: '#' + id })
  } else {
    for (const [key, peer] of peers) {
      element(bar, 'a', t('Compare with ', '对照阅读　') + peer.title[lang] + ' ⇄', { href: '#' + id + '+' + key })
    }
  }
  const panels = element(main, 'div', null, { class: compare ? 'panels compare' : 'panels' })
  study(element(panels, 'article'), id, current)
  if (compare) study(element(panels, 'article'), ...compare)
}

function start() {
  select.onchange = () => { location.hash = select.value }
  modes.onclick = event => {
    if (event.target.tagName !== 'BUTTON') return
    enhanced = event.target.id === 'ux'
    render()
  }
  language.onclick = () => { lang = 1 - lang; render() }
  window.onhashchange = () => {
    render()
    main.focus({ preventScroll: true })
    scrollTo(0, 0)
  }
  render()
}
