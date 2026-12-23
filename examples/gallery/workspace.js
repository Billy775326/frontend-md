// The visual reference supplies the palette and type treatment. Both versions
// use the same scene renderer and the same records. Differences belong here.
const layouts = {
  read: ['Article', '阅读', 'Change the text size and keep the passage in view while checking references.', '切换阅读字号，在正文旁查阅资料，保留阅读位置。'],
  studio: ['Editor', '编辑', 'Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space.', '在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。'],
  chat: ['Conversation', '会话', 'Keep context beside the conversation. Return from details without replacing the active draft.', '会话旁保留相关资料，查看后回来仍能继续当前对话。'],
  desk: ['Workspace', '工作区', 'Compare records and inspect the relevant detail together. Keep the selected item when returning.', '把对照数据和详情放在同一视野，返回时保留选择。'],
  flow: ['Review', '核对', 'Check conditions before acting. Show the result beside the same requirements.', '先核对操作条件，执行后可回看相同条件。'],
  market: ['Overview', '概览', 'Keep the current configuration visible while comparing specifications. Return without reselecting options.', '比较规格时保留当前配置，返回时无需重新选择。'],
}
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

function travelPage(step, ux, entry) {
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
    step ? signIn : row(button('Keep conversation'), ux ? label('Sign in to save · Free to explore') : ''),
  ) + '</div>'
  return ux ? stack(art, conversation) : cols(art, conversation)
}
function renderWorkspace(item, state) {
  const sample = demos.get(item.id)
  const page = pageSpecs.get(item.id)
  const { kind, section, brief, reference, entries } = page
  const { ux, entry, step, view } = state
  const [space, area] = section.split(' / ')
  const [tab] = layouts[kind]
  const focus = view === 'focus'
  const showInfo = view === 'info'
  const status = '<div class="identity">' + plain(item.name) + '</div>'
  const mast = '<div class="brandbar">' + status + '<span class="location">' + plain(space) + ' / ' + plain(area) +
    '</span><div class="worknav">' + navButton('main',tab,view==='main') +
    navButton('info',reference,showInfo) + (ux ? navButton('focus',focus ? 'Exit focus' : 'Focus',focus) : '') + '</div></div>'
  const title = '<div class="intro"><div class="eyebrow">' + plain(area) + '</div><h2>' + plain(sample.title) +
    '</h2><p>' + plain(brief) + '</p></div>'
  const context = contextPanel(page, state)
  const selected = entries[entry]
  const tools = '<div class="selected-info"><strong>' + plain(selected.title) + '</strong><span>' + plain(selected.content) + '</span></div>'
  const body = '<section class="work" aria-label="' + plain(item.task) + '">' +
    (ux && !focus && kind==='flow' ? tools : '') +
    '<div class="task-surface" aria-live="polite">' + sample.render(step, ux, entry) + '</div>' +
    '</section>'
  const notes = '<section class="reader"><div class="section-label">' + plain(reference) + '</div>' +
    '<h3>' + plain(selected.title) + '</h3><p>' + plain(selected.content) + '</p>' +
    '<div class="row">' + navButton('main','Return to ' + tab.toLowerCase()) + '</div></section>'
  const foot = '<div class="pagefoot"><span>' + plain(item.name) + '　/　' + plain(area) +
    '</span><button data-top>Back to top ↑</button></div>'
  const onLeft = ['chat', 'studio', 'flow'].includes(kind)
  const layout = showInfo ? '<div class="info-view">' + context + notes + '</div>' :
    '<div class="page-layout">' + (focus ? body : ux && onLeft ? context + body : body + context) + '</div>'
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
  if (kind === 'read' || kind === 'studio') {
    const action = kind === 'read' ? 'Large text' : 'Zoom in'
    const update = button => {
      surface.classList.toggle('magnified', state.zoom)
      button.setAttribute('aria-pressed', String(state.zoom))
      button.textContent = state.zoom ? (kind === 'read' ? 'Default text' : 'Actual size') : action
    }
    update(tool(action, button => {
      state.zoom = !state.zoom
      update(button)
    }))
  }
  if (kind === 'desk') {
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
  if (kind === 'market' || kind === 'studio') {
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

function pageDifference(id) {
  const { kind, reference } = pageSpecs.get(id)
  const examples = {
    character: [
      'Move the topics beside the chat. Choose Local flavors, open the save prompt and dismiss it. The tea conversation stays selected.',
      '把话题移到对话旁。选 Local flavors，打开保存提示后关闭，核对茶馆话题是否保留。',
    ],
    ibm: [
      'Filter by Orion and inspect its run with the sampling plan still available. Clear an unmatched filter to recover the list.',
      '按 Orion 筛选，打开任务核对进度和采样计划。输入无匹配的条件，再清除筛选恢复列表。',
    ],
    slack: [
      'The wide layout places the channel, two threads and the active reply together. Check the recipient and draft when switching threads.',
      '宽屏并列频道、讨论和回复。切换两条讨论，核对收件人和各自的草稿。',
    ],
    sap: [
      'Put the approval limit above the request. Compare the amount with the limit before opening the review.',
      '审批额度前移到申请上方，打开审批详情前即可比较申请金额和个人权限。',
    ],
  }
  if (examples[id]) return examples[id]
  if (kind === 'desk' || kind === 'market') {
    const sample = document.createElement('div')
    sample.innerHTML = demos.get(id).render(0, true, 0)
    if (kind === 'desk' && sample.querySelectorAll('[role=row]').length > 2)
      return ['Filter rows while keeping ' + reference + ' nearby. Clear an unmatched query to restore the table.',
        '在表格中筛选记录，同时核对 ' + reference + '。无匹配时可清除条件，恢复原列表。']
    if (kind === 'market' && sample.querySelector('.art'))
      return ['Enlarge an image, then press Esc. Check that the current options and focus survive the preview.',
        '点开商品图，按 Esc 关闭，核对当前选项和焦点是否保留。']
  }
  return layouts[kind].slice(2)
}
