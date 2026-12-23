const find = (selector) => document.querySelector(selector)
const scene = find('#scene')
const search = find('header input')
const category = find('header select')
const list = find('nav')
let current
const drafts = new Map()
function draw(next, origin) {
  const sample = demos.get(current.id)
  const old = next === -1
  find('#before').setAttribute('aria-pressed', String(old))
  find('#after').setAttribute('aria-pressed', String(!old))
  find('#why').textContent = old
    ? 'Illustrative counterexample · 模拟反例  /  ' + sample.baseline.issue + ' · ' + sample.baseline.zh
    : next === 0
      ? 'Try · 试一试  /  ' + sample.action
      : 'Current state · 操作后  /  ' + current.task
  scene.toggleAttribute('inert', old)
  scene.dataset.state = String(next)
  scene.innerHTML =
    '<div class="brandbar">' +
    current.name +
    '<small>' +
    current.task +
    '</small></div>' +
    '<div class="body"><h2>' +
    sample.title +
    '</h2>' +
    stack(old ? sample.baseline.render() : sample.render(next)) +
    '</div>'
  for (const input of scene.querySelectorAll('[data-field]')) {
    if (drafts.has(input.dataset.field)) input.value = drafts.get(input.dataset.field)
  }
  if (origin) {
    const buttons = [...scene.querySelectorAll('button')]
    const target =
      buttons.find((node) => node.textContent === origin) || buttons[0] || scene.querySelector('h2')
    if (target.tagName === 'H2') target.tabIndex = -1
    target.focus({ preventScroll: true })
    const rect = target.getBoundingClientRect()
    if (rect.top < find('header').offsetHeight || rect.bottom > innerHeight)
      target.scrollIntoView({ block: 'center' })
  }
}
function filter() {
  const q = search.value.trim().toLowerCase()
  const visible = catalog.filter(
    (item) =>
      (!category.value || item.group === category.value) &&
      [item.name, item.task, item.zh, item.id].some((value) => value.toLowerCase().includes(q)),
  )
  find('#count').textContent = visible.length + ' / ' + catalog.length
  list.innerHTML =
    visible
      .map(
        (item) =>
          '<a href="#' +
          item.id +
          '"' +
          (current.id === item.id ? ' aria-current="page"' : '') +
          '>' +
          item.name +
          '<small lang="zh-CN">' +
          item.zh +
          '</small></a>',
      )
      .join('') || '<p>No match · 无匹配</p>'
}
function openExample() {
  current = catalog.find((item) => item.id === location.hash.slice(1)) || catalog[0]
  const sample = demos.get(current.id)
  const [paper, ink, accent, on] = current.palette
  scene.dataset.profile = current.id
  scene.className = current.style
  scene.style.cssText = '--paper:#' + paper + ';--ink:#' + ink + ';--accent:#' + accent + ';--on:#' + on
  find('#profile').href =
    'https://github.com/Billy775326/frontend-md/blob/main/profiles/' +
    current.group +
    '/' +
    current.id +
    '.md'
  find('#profile').textContent = current.name + ' ↗'
  document.title = current.name + ' · frontend-md'
  find('#task').textContent = current.task + ' · ' + current.zh
  find('#step').textContent = sample.action + ' → ' + sample.outcome
  find('#issue').textContent = sample.baseline.issue + ' · ' + sample.baseline.zh
  find('#rule').textContent = 'UX.md · ' + String(sample.baseline.rule).padStart(2, '0')
  find('#decision').textContent = current.summary
  drafts.clear()
  draw(0)
  filter()
  const link = list.querySelector('[aria-current]')
  if (link) link.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  window.scrollTo(0, 0)
}
category.add(new Option('All · 全部', ''))
for (const group of new Set(catalog.map((item) => item.group))) category.add(new Option(group, group))
category.onchange = search.oninput = filter
find('#before').onclick = () => draw(-1)
find('#after').onclick = () => draw(0)
find('#result').onclick = () => {
  draw(0)
  const control = [...scene.querySelectorAll('button')].find(
    (node) => node.textContent === demos.get(current.id).action,
  )
  control.click()
}
find('#reset').onclick = () => {
  drafts.clear()
  draw(0)
}
scene.oninput = (e) => {
  if (e.target.dataset.field) drafts.set(e.target.dataset.field, e.target.value)
}
scene.onclick = (e) => {
  const control = e.target.closest('button[data-to]')
  if (control) draw(Number(control.dataset.to), control.textContent)
}
window.onhashchange = openExample
openExample()
