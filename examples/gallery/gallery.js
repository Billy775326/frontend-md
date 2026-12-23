const find = (selector) => document.querySelector(selector)
const scene = find('#scene')
const search = find('header input')
const category = find('header select')
const list = find('nav')
let current
const drafts = new Map()
const fresh = () => ({ ux: true, flow: {}, step: 0, topic: 0, entry: 0, view: 'main', alternate: false, tips: new Set(), expanded: false, query: '', zoom: false })
let state = fresh()
function updateHint() {
  const page = pageSpecs.get(current.id)
  const sample = demos.get(current.id)
  const interaction = interactions.get(current.id)
  const suggested = state.ux && scene.querySelector('[data-alternate]')
  const primary = scene.querySelector('.work [data-to]')
  const action = suggested ? (state.alternate ? interaction.undo : interaction.action)
    : primary && state.step ? primary.textContent : sample.action
  find('#why').textContent = (state.ux ? 'DESIGN.md + UX.md' : 'DESIGN.md') +
    '　/　' + (state.view === 'info' ? page.reference : 'Try · 试一试　' + action)
}
function draw(origin) {
  const page = pageSpecs.get(current.id)
  find('#before').setAttribute('aria-pressed', String(!state.ux))
  find('#after').setAttribute('aria-pressed', String(state.ux))
  scene.dataset.mode = state.ux ? 'ux' : 'design'
  scene.dataset.kind = page.kind
  scene.dataset.view = state.view
  const example = journeys.get(current.id)
  const dedicated = Boolean(example)
  scene.toggleAttribute('data-journey', dedicated)
  if (dedicated) delete scene.dataset.format
  else scene.dataset.format = routes.get(current.id).format
  if (dedicated) {
    scene.innerHTML = renderJourney(example, state)
    if (state.view === 'info') {
      const panel = document.createElement('dialog')
      panel.className = 'journey-info'
      panel.setAttribute('aria-label', page.reference)
      panel.innerHTML = contextPanel(page, state) +
        '<div class="reader"><h3>' + plain(page.entries[state.entry].title) + '</h3>' +
        navButton('main','Return to '+current.name) + '</div>'
      panel.oncancel = e => {
        e.preventDefault()
        panel.querySelector('[data-view=main]').click()
      }
      scene.append(panel)
      panel.showModal()
    }
  } else {
    scene.innerHTML = renderWorkspace(current, state)
    if (state.view === 'main') showCheckpoint(scene.querySelector('.task-surface'), current, state)
    prepareTools(scene, state)
  }
  updateHint()
  for (const input of scene.querySelectorAll('[data-field]')) {
    if (drafts.has(input.dataset.field)) input.value = drafts.get(input.dataset.field)
  }
  if (origin && !dedicated) {
    const buttons = [...scene.querySelectorAll('button')]
    const target = buttons.find((node) => node.textContent === origin) ||
      scene.querySelector('.work [data-to], .reader button') || scene.querySelector('.work button') || scene.querySelector('h2')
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
      (!pilotsOnly || journeys.has(item.id)) &&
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
    'https://github.com/Billy775326/frontend-md/blob/main/ux/' +
    current.group +
    '/' +
    current.id +
    '/UX.md'
  find('#profile').textContent = current.name + ' · UX.md · 体验设计与取舍 ↗'
  document.title = current.name + ' · frontend-md'
  find('#task').textContent = current.task + ' · ' + current.zh
  const route = journeys.get(current.id)
  find('#step').textContent = route ? route.journey + ' ' + route.journeyZh : routes.get(current.id).exercise + '　' + routes.get(current.id).steps.map(([action]) => action).join(' → ')
  const page = pageSpecs.get(current.id)
  find('#issue').textContent = pageDifference(current.id).join(' ')
  find('#rule').textContent = 'UX.md · ' + String(page.rule).padStart(2, '0')
  find('#decision').textContent = current.summary
  drafts.clear()
  state = { ...fresh(), ux: state.ux }
  draw()
  filter()
  const link = list.querySelector('[aria-current]')
  if (link) link.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  window.scrollTo(0, 0)
}
let pilotsOnly = false
find('#pilots').onclick = () => {
  pilotsOnly = !pilotsOnly
  find('#pilots').setAttribute('aria-pressed', String(pilotsOnly))
  if (pilotsOnly) {
    search.value = category.value = ''
    if (!journeys.has(current.id)) location.hash = 'anthropic'
  }
  filter()
}
category.add(new Option('All · 全部', ''))
for (const group of new Set(catalog.map((item) => item.group))) category.add(new Option(group, group))
category.onchange = search.oninput = filter
function switchMode(ux) {
  state.ux = ux
  draw()
}
find('#before').onclick = () => switchMode(false)
find('#after').onclick = () => switchMode(true)
function fullPage(active) {
  document.body.classList.toggle('full', active)
  find('#result').textContent = active ? 'Exit · 返回目录' : 'Full page · 整页查看'
  window.scrollTo(0, 0)
}
find('#result').onclick = () => fullPage(!document.body.classList.contains('full'))
find('#reset').onclick = () => {
  drafts.clear()
  state = { ...fresh(), ux: state.ux }
  draw()
}
scene.oncompositionend = (e) => runJourneyEvent('input', e)
scene.oninput = (e) => {
  if (runJourneyEvent('input', e)) return
  if (!e.target.dataset.field) return
  drafts.set(e.target.dataset.field, e.target.value)
  if (current.id === 'supabase') {
    const pending = scene.querySelector('.revision ins')
    if (pending) pending.textContent = e.target.value || 'Empty city'
  }
  if (state.alternate && ['slack','supabase'].includes(current.id)) {
    state.alternate = false
    scene.querySelector('[data-preview]')?.remove()
    if (state.ux) scene.querySelector('[data-alternate]').textContent = interactions.get(current.id).action
    updateHint()
  }
}
scene.onkeydown = event => {
  if (event.isComposing || event.keyCode === 229 || runJourneyEvent('key', event)) return
  if (current.id !== 'deepseek' || !state.ux || !event.target.matches('[data-field]')) return
  if (event.key === 'Enter' && state.step === 0) {
    event.preventDefault()
    scene.querySelector('.work [data-to]').click()
  }
}
scene.onclick = (e) => {
  const control = e.target.closest('button')
  if (!control) return
  if (control.hasAttribute('data-intent') && runJourneyEvent('act', e, control.dataset.intent)) return
  const { to, view, entry, expand } = control.dataset
  if (control.hasAttribute('data-top')) {
    scene.querySelector('button').focus()
    scene.scrollIntoView({block: 'start'})
    return
  }
  if (control.hasAttribute('data-alternate')) {
    if (current.id === 'deepseek') state.snapshot = state.alternate ? '' : scene.querySelector('[data-field]').value
    state.alternate = !state.alternate
    if (current.id === 'character') {
      if (state.alternate) state.tips.add(state.topic)
      else state.tips.delete(state.topic)
    }
    draw()
    scene.querySelector('[data-alternate]').focus()
    return
  }
  if (view) {
    state.view = view
  } else if (entry !== undefined) {
    if (state.view === 'main' && current.id === 'character') {
      state.topic = Number(entry)
      state.alternate = state.tips.has(state.topic)
    } else {
      state.entry = Number(entry)
      state.view = 'info'
    }
  } else if (expand !== undefined) {
    state.expanded = !state.expanded
    draw()
    scene.querySelector('[data-expand]').focus({preventScroll: true})
    return
  } else if (to !== undefined) {
    if (current.id === 'framer' && Number(to) === 0) delete state.flow.width
    if (current.id === 'ollama' && state.step !== Number(to)) state.alternate = false
    if (['gemini','slack'].includes(current.id)) state.alternate = false
    state.step = Number(to)
  } else return
  draw(control.textContent)
  if (to !== undefined && state.ux && ['character','perplexity'].includes(current.id))
    scene.querySelector('.work [data-to]')?.focus()
  if (entry !== undefined) scene.querySelector('[data-entry="'+entry+'"]').focus()
  if (view === 'info') scene.querySelector('.reader button').focus()
  if (view === 'main') scene.querySelector(journeys.has(current.id) ? '[data-view=info]' : '[data-view=main]').focus()
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.isComposing || e.defaultPrevented || scene.querySelector('dialog[open]')) return
  if (state.view !== 'main') {
    const view = state.view
    state.view = 'main'
    draw()
    scene.querySelector('[data-view="' + view + '"]').focus()
  } else if (document.body.classList.contains('full')) {
    fullPage(false)
    find('#result').focus()
  }
})
window.onhashchange = openExample
openExample()
