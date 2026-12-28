const find = selector => document.querySelector(selector)
const nav = find('nav')
const menu = find('#menu')
const drawer = find('#drawer')
const toggle = find('#toggle')
const hint = find('#hint')
const links = [...nav.querySelectorAll('a')]
const desktop = matchMedia('(width >= 1056px)')
const preference = 'frontend-md.navigation.compact'
let compact = false
let timer
let hintOwner

for (const link of links) link.setAttribute('aria-label', link.textContent.trim())
for (const icon of document.querySelectorAll('svg')) icon.setAttribute('aria-hidden', 'true')

function storageNotice() {
  find('#notice').textContent = 'Storage unavailable. Your sidebar choice applies to this page only.'
}
try {
  compact = localStorage.getItem(preference) === 'true'
} catch {
  storageNotice()
}
function syncLayout() {
  document.body.classList.toggle('compact', compact)
  toggle.setAttribute('aria-expanded', String(!compact))
  toggle.setAttribute('aria-label', compact ? 'Expand sidebar' : 'Collapse sidebar')
  find(compact ? '[value=rail]' : '[value=full]').checked = true
}
function choose(value) {
  compact = value
  syncLayout()
  try {
    localStorage.setItem(preference, String(compact))
  } catch {
    storageNotice()
  }
}
syncLayout()
find('fieldset').onchange = event => choose(event.target.value === 'rail')
toggle.onclick = () => {
  choose(!compact)
  toggle.focus({ preventScroll: true })
  if (toggle.matches(':focus-visible')) showHint(toggle, 0)
  else hideHint()
}

function hideHint() {
  hintOwner = null
  clearTimeout(timer)
  hint.hidden = true
}
function showHint(target, delay) {
  hideHint()
  if (!desktop.matches || (target !== toggle && !compact)) return
  hintOwner = target
  function reveal() {
    const box = target.getBoundingClientRect()
    hint.textContent = target.getAttribute('aria-label')
    hint.hidden = false
    hint.style.left = box.right + 'px'
    hint.style.top = Math.max(0, Math.min(innerHeight - hint.offsetHeight,
      box.top + (box.height - hint.offsetHeight) / 2)) + 'px'
  }
  if (delay) timer = setTimeout(reveal, delay)
  else reveal()
}
for (const target of [toggle, ...links]) {
  target.onpointerenter = event => {
    if (event.pointerType === 'mouse') showHint(target, 350)
  }
  target.onpointerleave = event => {
    if (hintOwner === target && event.relatedTarget !== hint && !target.matches(':focus-visible')) hideHint()
  }
  target.onfocus = () => { if (target.matches(':focus-visible')) showHint(target, 0) }
  target.onblur = hideHint
}
hint.onpointerleave = () => {
  if (!hintOwner?.matches(':focus-visible')) hideHint()
}
const destinations = find('#destinations')
function repositionHint() {
  const active = document.activeElement
  if (!hint.hidden && desktop.matches && hintOwner === active && active.matches(':focus-visible')) {
    const box = active.getBoundingClientRect()
    const viewport = destinations.contains(active)
      ? destinations.getBoundingClientRect() : { top: 0, bottom: innerHeight }
    if (box.bottom > viewport.top && box.top < viewport.bottom) {
      showHint(active, 0)
      return
    }
  }
  hideHint()
}
destinations.onscroll = repositionHint
window.addEventListener('resize', repositionHint)
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideHint()
})

function closeDrawer() {
  if (drawer.open) drawer.close()
  menu.setAttribute('aria-expanded', 'false')
}
menu.onclick = () => {
  drawer.showModal()
  menu.setAttribute('aria-expanded', 'true')
}
drawer.oncancel = closeDrawer
find('#close').onclick = closeDrawer
drawer.onclick = event => {
  if (event.target === drawer && event.clientX >= drawer.getBoundingClientRect().right) closeDrawer()
}
function placeNav() {
  const inNav = nav.contains(document.activeElement) || document.activeElement === menu
  closeDrawer()
  const host = desktop.matches ? find('aside') : drawer
  host.append(nav)
  if (inNav) (desktop.matches ? toggle : menu).focus()
}
desktop.onchange = placeNav
placeNav()

function visit(focus) {
  const current = links.find(link => link.hash === location.hash) || links[0]
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
    find(link.hash).hidden = link !== current
  }
  closeDrawer()
  find('h1').textContent = current.textContent
  document.title = current.textContent + ' · Fieldwork'
  find('main').scrollTop = 0
  if (focus) find('h1').focus()
}
for (const link of [...links, find('#brand')]) {
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    visit(true)
  }
}
window.onpopstate = () => visit(true)
visit(false)

function filter() {
  const query = find('input[type=search]').value.trim().toLowerCase()
  const rows = [...document.querySelectorAll('tbody tr')]
  for (const row of rows) row.hidden = !row.cells[0].textContent.toLowerCase().includes(query)
  const count = rows.filter(row => !row.hidden).length
  find('#count').textContent = count ? count + ' of ' + rows.length + ' projects' : 'No projects match. Clear the filter to see all projects.'
}
find('input[type=search]').oninput = filter
filter()
