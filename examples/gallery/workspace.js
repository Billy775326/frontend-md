// The visual reference supplies the palette and type treatment. Both versions
// use the same scene renderer and the same records. Differences belong here.
const layouts = { read: 'Article', studio: 'Editor', chat: 'Conversation', desk: 'Workspace', flow: 'Review', market: 'Overview' }
const plain = escapeText
function navButton(key, text, active = false) {
  return '<button type="button" data-view="' + key + '" aria-pressed="' + active + '">' + plain(text) + '</button>'
}
function detailButton(index, title, active) {
  return '<button type="button" data-entry="' + index + '" aria-pressed="' + active + '">' +
    '<span class="serial">0' + (index + 1) + '</span>' + plain(title) + '</button>'
}
function contextPanel(page, state) {
  const { entries, reference } = page
  const { entry, ux, expanded } = state
  const more = expanded && ux
  return '<section class="context" aria-label="' + plain(reference) + '">' +
    '<div class="section-label">' + plain(reference) + '</div>' +
    '<div class="entries">' + entries.map(({title, content}, i) =>
      '<div class="entry">' + detailButton(i, title, i === entry) +
      ((!ux || i === entry || more) ? '<p>' + plain(content) + '</p>' : '') + '</div>',
    ).join('') + '</div>' +
    (ux ? '<button class="expand" data-expand aria-expanded="' + more + '">' + (more ? 'Selected only' : 'Show all') + '</button>' : '') +
    '</section>'
}
function kyotoScene() {
  return `<svg class="kyoto" viewBox="0 0 740 370" role="img" aria-label="Hills, pagoda and the river in Kyoto at dusk" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#aaa9cc"/><stop offset=".7" stop-color="#f7ceb5"/><stop offset="1" stop-color="#ec9b87"/></linearGradient>
      <linearGradient id="water" x2="1" y2="0"><stop stop-color="#bba4b4"/><stop offset=".52" stop-color="#ffcfad"/><stop offset="1" stop-color="#9796b1"/></linearGradient>
      <g id="roof"><path d="M-49 2 Q-20 1 0 -14 Q20 1 49 2 L43 6 H-43Z" fill="#302b43"/><path d="M-25 6h50v12h-50z" fill="#664055"/><path stroke="#ffca8d" stroke-width="4" d="M-15 8v6m10 -6v6m10 -6v6m10 -6v6"/></g>
    </defs>
    <rect width="740" height="370" fill="url(#sky)"/><circle cx="452" cy="139" r="68" fill="#fff0c9"/>
    <path fill="#8a7d98" d="M0 127l83 41 80-23 41 12 65-29 178 74 118-41 68-45 107 28v190H0"/>
    <path fill="#625978" d="M0 146L133 202 198 163 313 218 425 192 503 217 643 161 740 144V310H0"/>
    <path fill="#39344f" d="M0 196L70 219 177 201 265 237 353 232 404 251 496 244 610 213 697 206 740 187V300H0"/>
    <g transform="translate(202,102)"><path stroke="#35273c" stroke-width="4" d="M0 -54V145"/><path stroke="#35273c" stroke-width="11" stroke-dasharray="4 3" d="M0 -40V0"/>
    <use href="#roof" transform="scale(.74)"/><use href="#roof" transform="translate(0 20) scale(.84)"/><use href="#roof" transform="translate(0 41) scale(.94)"/><use href="#roof" transform="translate(0 63) scale(1.04)"/><use href="#roof" transform="translate(0 88) scale(1.21)"/></g>
    <rect y="255" width="740" height="115" fill="url(#water)"/><path fill="#29283d" d="M0 236L345 264 165 283 272 309 72 370H0M740 215L488 271 644 297 493 370H740"/>
    <path d="M307 296h116m-65 16h174m-270 36h152m-45-68h76" stroke="#ffe2ba" stroke-width="4"/>
    <path d="M0 20Q107 12 161 82M0 16L63 177M740 24L642 159" fill="none" stroke="#362d46" stroke-width="12"/>
    ${Array.from({length:66},(_,i)=>'<circle cx="'+(i%2?740-i*2:i*2)+'" cy="'+(12+Math.sin(i*8)*41+i*.84)+'" r="'+(11+i%12)+'" fill="'+['#a95a79','#d57b8f','#f2a49e','#ed99a5'][i%4]+'"/>').join('')}
    </svg>`
}

function travelPage(step, ux, entry, followUp = '') {
  const topics = [
    ['What should we see before the crowds?', 'Start at the river. The first bakery opens at six.'],
    ['Where should we stop for tea?', 'Try the small tea house behind the market.'],
    ['Can we take an evening walk?', 'Follow the lanterns towards the station.'],
  ]
  const [question, reply] = topics[entry]
  const art = '<div class="destination">' + kyotoScene() + '<span>Kyoto　京都</span></div>'
  const signIn = box(heading('Sign in to keep this chat'), 'Your sample is still here.', back('Keep exploring'))
  const conversation = '<div class="conversation">' + stack(
    row('<span class="person">M</span>', stack(heading('Mika'), label('Local guide · Kyoto'))),
    '<p class="bubble visitor">' + question + '</p>',
    '<p class="bubble">' + reply + '</p>',
    followUp,
    step ? signIn : row(button('Keep conversation'), ux ? label('Sign in to save · Free to explore') : ''),
  ) + '</div>'
  const topicsNav = row(...pageSpecs.get('character').entries.map(({title}, i) =>
    '<button data-entry="' + i + '" aria-pressed="' + (i === entry) + '">' + title + '</button>'))
  return cols(art, ux ? stack(topicsNav, conversation) : conversation)
}
function renderWorkspace(item, state) {
  const sample = demos.get(item.id)
  const page = pageSpecs.get(item.id)
  const { kind, section, brief, reference, entries } = page
  const { ux, entry, step, view } = state
  const [space, area] = section.split(' / ')
  const tab = layouts[kind]
  const showInfo = view === 'info'
  const status = '<div class="identity">' + plain(item.name) + '</div>'
  const mast = '<div class="brandbar">' + status + '<span class="location">' + plain(space) + ' / ' + plain(area) +
    '</span><div class="worknav">' + navButton('main',tab,view==='main') +
    navButton('info',reference,showInfo) + '</div></div>'
  const title = '<div class="intro"><div class="eyebrow">' + plain(area) + '</div><h2>' + plain(sample.title) +
    '</h2><p>' + plain(brief) + '</p></div>'
  const context = contextPanel(page, state)
  const selected = entries[entry]
  const body = '<section class="work" aria-label="' + plain(item.task) + '">' +
    '<div class="task-surface" aria-live="polite">' + taskContent(item.id, state) + '</div></section>'
  const notes = '<section class="reader"><div class="section-label">' + plain(reference) + '</div>' +
    '<h3>' + plain(selected.title) + '</h3><p>' + plain(selected.content) + '</p>' +
    '<div class="row">' + navButton('main','Return to ' + tab.toLowerCase()) + '</div></section>'
  const foot = '<div class="pagefoot"><span>' + plain(item.name) + '　/　' + plain(area) +
    '</span><button data-top>Back to top ↑</button></div>'
  const layout = showInfo ? '<div class="info-view">' + context + notes + '</div>' :
    '<div class="page-layout">' + body + (ux ? '' : context) + '</div>'
  return mast + '<div class="body">' + title + layout + '</div>' + foot
}

// Scope each tool to content that can use it. Changes here affect only the UX version.
function prepareTools(root, state) {
  if (!state.ux) return
  const surface = root.querySelector('.task-surface')
  if (!surface) return
  const kind = root.dataset.kind
  const toolbar = document.createElement('div')
  toolbar.className = 'workspace-tools'
  const tool = (label, click) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = label
    button.onclick = () => click(button)
    toolbar.append(button)
    return button
  }
  if (kind === 'read' || root.dataset.profile === 'claude') {
    const action = 'Large text'
    const update = button => {
      surface.classList.toggle('magnified', state.zoom)
      button.setAttribute('aria-pressed', String(state.zoom))
      button.textContent = state.zoom ? 'Default text' : action
    }
    update(tool(action, button => {
      state.zoom = !state.zoom
      update(button)
    }))
  }
  if (['ibm', 'clickhouse', 'sentry', 'supabase', 'algolia'].includes(root.dataset.profile)) {
    const table = surface.querySelector('[role=table]')
    const rows = [...(table?.querySelectorAll('[role=row]') ?? [])].slice(1)
    if (rows.length > 1) {
      const search = document.createElement('input')
      search.type = 'search'
      search.placeholder = 'Filter rows'
      search.setAttribute('aria-label', 'Filter rows')
      search.value = state.query
      const count = document.createElement('span')
      count.setAttribute('role', 'status')
      const filterRows = () => {
        state.query = search.value
        const q = state.query.trim().toLowerCase()
        for (const r of rows) r.hidden = !r.textContent.toLowerCase().includes(q)
        const n = rows.filter(r => !r.hidden).length
        count.textContent = n ? n + ' / ' + rows.length : 'No matches'
        clear.hidden = !q
      }
      toolbar.append(search, count)
      const clear = tool('Clear filter', () => {
        search.value = ''
        filterRows()
        search.focus()
      })
      search.oninput = filterRows
      filterRows()
      table.before(toolbar)
      return
    }
  }
  if ((kind === 'market' || kind === 'studio') && root.dataset.profile !== 'midjourney') {
    const images = surface.querySelectorAll('.art')
    images.forEach((art, i) => {
      const title = art.innerText.trim() || ('Image ' + (i + 1))
      const enlarge = () => {
        const dialog = document.createElement('dialog')
        dialog.setAttribute('aria-label',title)
        dialog.className = 'lightbox'
        const close = document.createElement('button')
        close.textContent = 'Close preview'
        close.onclick = () => dialog.close()
        const copy = art.cloneNode(true)
        copy.removeAttribute('tabindex')
        copy.removeAttribute('role')
        dialog.append(copy, close)
        root.append(dialog)
        dialog.onclose = () => {
          dialog.remove()
          art.focus()
        }
        dialog.showModal()
      }
      art.tabIndex = 0
      art.setAttribute('role','button')
      art.setAttribute('aria-label','Enlarge ' + title)
      art.onclick = enlarge
      art.onkeydown = event => {
        if (['Enter',' '].includes(event.key)) {
          event.preventDefault()
          enlarge()
        }
      }
      art.insertAdjacentHTML('beforeend','<span class="zoom-mark" aria-hidden="true">⤢</span>')
    })
  }
  if (toolbar.childElementCount) surface.prepend(toolbar)
}
