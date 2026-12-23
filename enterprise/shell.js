'use strict'
const apps = new Map()
const main = document.querySelector('main')
const select = document.querySelector('#workflow')
const language = document.querySelector('#language')
const modes = document.querySelector('#modes')
let lang = 0
let enhanced = false
const t = (en, zh) => (lang ? zh : en)
const projectLabel = (item) => (lang ? item.project : (item.projectEn ?? item.project))
const label = (item) => item.category + ' · ' + item.title[lang] + ' / ' + item.role[lang]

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

const filters = { project: '', role: '', pattern: '', text: '' }
function directory(groups) {
  element(main, 'small', t('WORKFLOW GALLERY', '交互对照图库'))
  element(main, 'h1', t('Enterprise workflows', '企业应用与管理后台'))
  element(
    main,
    'p',
    t(
      'Local simulations with fictional records. Projects are design references.',
      '选择场景，在本地试用两版交互。数据虚构，项目仅作设计参考。'
    )
  )
  const controls = element(main, 'div', null, { class: 'filters' })
  const search = element(controls, 'label', t('Workflow or category', '业务流程或分类'))
  const input = element(search, 'input', null, {
    type: 'search',
    placeholder: t('Search tasks and actions', '搜索任务、操作或分类'),
  })
  input.value = filters.text
  input.oninput = () => {
    filters.text = input.value
    update()
  }
  const value = (item, key) => (key === 'project' ? item.project : item[key][0])
  for (const [key, caption] of [
    ['project', t('Project', '参考项目')],
    ['role', t('Role', '岗位')],
    ['pattern', t('Design language', '设计语言')],
  ]) {
    const select = element(element(controls, 'label', caption), 'select', null, { id: key })
    const options = new Map(
      [...apps.values()].map((item) => [value(item, key), key === 'project' ? projectLabel(item) : item[key][lang]])
    )
    select.add(new Option(t('All', '全部'), ''))
    for (const [id, label] of [...options].sort((a, b) => a[1].localeCompare(b[1])))
      select.add(new Option(label, id))
    select.value = filters[key]
    select.onchange = () => {
      filters[key] = select.value
      update()
    }
  }
  element(controls, 'button', t('Clear', '清空筛选')).onclick = () => {
    for (const key in filters) filters[key] = ''
    render()
    main.querySelector('input').focus()
  }
  const count = element(main, 'p', null, { role: 'status' })
  const grid = element(main, 'div', null, { class: 'grid' })
  function update() {
    grid.replaceChildren()
    let matches = 0
    for (const [name, entries] of groups) {
      const selected = entries.filter(([, item]) => {
        const text = [
          item.category,
          item.project,
          ...item.role,
          ...item.pattern,
          ...item.title,
          ...item.action,
          ...item.question,
        ]
          .join(' ')
          .toLowerCase()
        return (
          filters.text
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .every((word) => text.includes(word)) &&
          ['role', 'project', 'pattern'].every((key) => !filters[key] || filters[key] === value(item, key))
        )
      })
      if (!selected.length) continue
      matches += selected.length
      const group = element(grid, 'section')
      element(group, 'h2', name)
      for (const [id, item] of selected) {
        const link = element(group, 'a', item.title[lang] + ' →', { href: '#' + id })
        element(link, 'span', [item.role[lang], item.pattern[lang], projectLabel(item)].join(' · '))
      }
    }
    count.textContent = matches
      ? t(matches + ' workflows', matches + ' 个方案')
      : t('No matches. Clear filters to see all.', '没有匹配结果，可清空筛选查看全部。')
  }
  update()
}

function study(panel, id, item) {
  mountDemo(panel, id, item)
  const guide = element(panel, 'section', null, { class: 'guide' })
  element(guide, 'strong', t('Try', '试一试') + '　' + item.action[lang])
  element(guide, 'p', item.trial[lang])
  if (enhanced) element(guide, 'p', item.delta[lang])
  const links = element(guide, 'div', null, { class: 'links' })
  source(
    links,
    t('Reference · ', '参考项目 · ') + projectLabel(item),
    'https://github.com/' + item.repo + '/tree/' + item.revision
  )
  for (const file of ['DESIGN', 'UX', 'WORKFLOW']) source(links, file + '.md', id + '/' + file + '.md')
}

function render() {
  const [id, requested] = location.hash.slice(1).split('+')
  const current = apps.get(id)
  const groups = Map.groupBy([...apps], ([, item]) => item.category)
  document.documentElement.lang = t('en', 'zh-CN')
  language.textContent = t('Chinese', 'English')
  select.setAttribute('aria-label', t('Workflow', '案例'))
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
  element(
    bar,
    'h1',
    t('Fictional records · Local simulation only', '模拟数据 · 本地交互，不会提交到真实系统')
  )
  if (compare) {
    element(bar, 'a', t('Single view', '单页查看'), { href: '#' + id })
  } else {
    for (const [key, peer] of peers) {
      element(bar, 'a', t('Compare with ', '对照　') + peer.title[lang] + ' ⇄', {
        href: '#' + id + '+' + key,
      })
    }
  }
  const panels = element(main, 'div', null, { class: compare ? 'panels compare' : 'panels' })
  study(element(panels, 'article'), id, current)
  if (compare) study(element(panels, 'article'), ...compare)
}

function start() {
  select.onchange = () => {
    location.hash = select.value
  }
  modes.onclick = (event) => {
    if (event.target.tagName !== 'BUTTON') return
    enhanced = event.target.id === 'ux'
    render()
  }
  language.onclick = () => {
    lang = 1 - lang
    render()
  }
  window.onhashchange = () => {
    render()
    main.focus({ preventScroll: true })
    scrollTo(0, 0)
  }
  render()
}
