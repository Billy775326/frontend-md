const apps = new Map()
const audiences = [
  ['Employee self-service · 员工自助', ['hrm']],
  ['Operations · 业务后台', ['erp','oa','crm','scm','plm','qms','bi']],
  ['Shop floor & warehouse · 现场作业', ['wms','mes']],
  ['Administration · 系统管理', ['admin']],
]
const main = document.querySelector('main')
const byId = id => document.getElementById(id)
const escapeText = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const action = (id, text, style = '') =>
  `<button type="button" class="${style}" data-act="${id}">${text}</button>`
const submit = label => `<button type="submit" class="primary">${label}</button>`
const field = (name, label, value, mode = 'numeric') =>
  `<label>${label}<input name="${name}" inputmode="${mode}" value="${escapeText(value)}" autocomplete="off"></label>`
const note = text => `<p class="note">${text}</p>`
const whole = value => /^\d+$/.test(value) && Number.isSafeInteger(Number(value))
const fail = (field, message) => ({field, message})
const meter = (value, total, label) =>
  `<div class="meter" aria-hidden="true"><i style="width:${100 * value / total}%"></i></div><small>${label}</small>`
const ledger = (fields, rows) => `<div class="scroll"><table><thead><tr>${fields.map(f => `<th scope="col">${f}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

let current, enhanced = true
const sessions = new Map()
function draw(focus = 'h1') {
  const app = apps.get(current)
  byId('modes').hidden = !app
  byId('workflow').value = current
  main.className = current
  if (!app) {
    main.innerHTML = `<h1>Enterprise workflows</h1><p>Practice one decision in each system. <span lang="zh-CN">选择业务场景，在同一步切换两种实现。</span></p>
      ${audiences.map(([label,keys]) => `<h2>${label}</h2><div class="directory">${keys.map(key =>
        `<a class="${key}" href="#${key}"><b>${key.toUpperCase()} ↗</b>${apps.get(key).title}<span lang="zh-CN">${apps.get(key).zh}</span></a>`).join('')}</div>`).join('')}`
  } else {
    if (!sessions.has(current)) sessions.set(current, app.initial())
    const state = sessions.get(current)
    for (const mode of ['base', 'ux']) byId(mode).setAttribute('aria-pressed', (mode === 'ux') === enhanced)
    main.innerHTML = `<section class="workspace">
      <div class="brand"><strong>${current.toUpperCase()}　 /　 ${app.area}</strong><span>${app.role}</span></div>
      <div class="paper"><h1>${app.title}</h1>
        <form novalidate>${app.view(state, enhanced)}</form>
      </div></section>
      <aside><b lang="zh-CN">${app.zh}</b>　<span lang="zh-CN">${app.task}</span>
      <p>${['DESIGN', 'UX', 'WORKFLOW'].map(file => `<a href="./${current}/${file}.md">${file}.md</a>`).join('　')}</p></aside>`
    const error = state.error
    if (error) {
      const control = main.querySelector('[name="' + error.field + '"]')
      control.setAttribute('aria-invalid', 'true')
      control.setAttribute('aria-describedby', 'error')
      control.closest('label').insertAdjacentHTML('afterend', `<p id="error" role="alert">${escapeText(error.message)}</p>`)
      if (focus) focus = '[aria-invalid]'
    }
  }
  const heading = main.querySelector('h1')
  heading.tabIndex = -1
  document.title = heading.textContent + ' · frontend-md'
  if (focus) (main.querySelector(focus) || heading).focus()
}
function dispatch(id) {
  const state = sessions.get(current)
  state.error = apps.get(current).act(state, id, enhanced)
  const target = main.querySelector('[data-act="' + id + '"]')
  const next = target?.dataset.keep ? '[data-act="' + id + '"]' : 'h1'
  draw(apps.get(current).focus?.(state, id) || next)
}
function start() {
  const select = byId('workflow')
  for (const [name, keys] of audiences) {
    const group = document.createElement('optgroup')
    group.label = name
    for (const key of keys) group.append(new Option(key.toUpperCase() + ' · ' + apps.get(key).zh, key))
    select.append(group)
  }
  select.onchange = () => { location.hash = select.value }
  const route = () => {
    const key = location.hash.slice(1)
    current = apps.has(key) ? key : 'all'
    draw()
  }
  window.addEventListener('hashchange', route)
  for (const mode of ['base', 'ux']) byId(mode).onclick = () => {
    enhanced = mode === 'ux'
    draw(null)
  }
  byId('reset').onclick = () => { sessions.delete(current); draw() }
  main.oninput = event => {
    const control = event.target
    if (!control.name) return
    const state = sessions.get(current)
    state[control.name] = control.value
    if (state.error?.field === control.name) {
      delete state.error
      byId('error').remove()
      control.removeAttribute('aria-invalid')
      control.removeAttribute('aria-describedby')
    }
    const projection = main.querySelector('output')
    if (projection) projection.innerHTML = apps.get(current).project(state)
  }
  main.onsubmit = event => { event.preventDefault(); dispatch('submit') }
  main.onclick = event => {
    const button = event.target.closest('[data-act]')
    if (button) dispatch(button.dataset.act)
  }
  route()
}
