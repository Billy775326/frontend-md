// Two local sources contribute different facts to the same project update.
const pilotReport = 'The pilot grew from three stations to five. The team opened docks at Central Library and Riverside Park in May.'
const pilotRides = [1240, 1580, 1860]
const pilotMonths = ['April', 'May', 'June']
const pilotDelay = 1800
function pilotDraft(question = '') {
  return { question, report: Boolean(question), chart: question ? 'failed' : 'absent', format: 'Brief' }
}
function pilotContext(flow) {
  flow.chats ??= [pilotDraft(pilotQuestion())]
  flow.chat ??= 0
  return flow.chats[flow.chat]
}
function pilotIcon(key) {
  const lines = {
    menu: 'M4 6h16M4 12h16M4 18h16',
    new: 'M12 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M10 14l1-4 8-8 3 3-8 8z',
    plus: 'M4 12h16M12 4v16', close: 'M6 6l12 12M6 18 18 6',
    files: 'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
    info: 'M12 11v5M12 7v.6M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
    chat: 'M4 4h16v13H9l-5 4zM8 9h8M8 13h5',
    send: 'M12 20V4M5 11l7-7 7 7', down: 'M6 9l6 6 6-6',
    pdf: 'M6 2h8l5 5v15H6zM14 2v6h5M9 12h7M9 16h5',
    chart: 'M4 4v16h17M8 15l4-5 3 2 5-7',
    check: 'M4 12l5 5L20 6', retry: 'M4 5v6h6M4 11a8 8 0 1 1 2 7',
    paragraph: 'M4 6h16M4 12h16M4 18h10',
    list: 'M4 6h.5M4 12h.5M4 18h.5M9 6h11M9 12h11M9 18h11',
    download: 'M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4',
  }
  return `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${lines[key]}"/></svg>`
}
function pilotStar() {
  return '<span class="gm-star" aria-hidden="true"></span>'
}
function pilotButton(action, label, icon = '', compact = false) {
  return `<button type="button" data-gm="${action}" aria-label="${label}">${icon ? pilotIcon(icon) : ''}${compact ? '' : label}</button>`
}
function pilotChart() {
  return `<div class="gm-chart" aria-label="Weekly rides">${pilotRides.map((n,i) =>
    `<div><span>${pilotMonths[i]}</span><i style="width:${n/20}%"></i><b>${n.toLocaleString('en-US')}</b></div>`
  ).join('')}</div>`
}
function pilotSummary(record) {
  const [a,,b] = pilotRides
  const rides = `Weekly rides rose from ${a.toLocaleString('en-US')} in April to ${b.toLocaleString('en-US')} in June, up ${b-a} (${Math.round((b-a)/a*100)}%).`
  const result = []
  if (record.report) result.push(pilotReport)
  if (record.chart === 'ready') result.push(rides)
  else result.push('The report does not include ride counts. I can’t calculate the change without the chart.')
  return result
}
function pilotNav(flow, mobile = false) {
  return `<div class="gm-navhead">
    ${pilotButton(mobile ? 'dismiss' : 'rail', mobile ? 'Close menu' : flow.compact ? 'Expand sidebar' : 'Collapse sidebar', 'menu',true)}
    <strong>${pilotStar()}Gemini</strong>
  </div>
  ${pilotButton('new','New chat','new')}
  ${pilotButton('files','Project files','files')}
  <div class="gm-recent"><div>Recent</div>${flow.chats.map((c,i) =>
    `<button type="button" data-gm="thread-${i}" aria-current="${i===flow.chat}">${pilotIcon('chat')}<span>${i ? plain(c.question.trim().slice(0,36) || 'New chat') : 'Bike-share pilot'}</span></button>`
  ).join('')}</div>
  <div class="gm-bottom">${pilotButton('help','About this demo','info')}</div>`
}

function pilotPage(state, control = '') {
  const { flow, ux } = state
  const c = pilotContext(flow)
  return `<div class="work gm-lab ${flow.compact ? 'gm-compact' : ''}">
    <div class="gm-rail" role="navigation" aria-label="Chats">${pilotNav(flow)}</div>
    <div class="gm-main">
      <div class="brandbar gm-top">
        <div class="gm-mobile">${pilotButton('drawer','Open menu','menu',true)}<strong>Gemini</strong></div>
        <button type="button" data-view="info">Project brief</button><span class="gm-person" aria-label="Billy">B</span>
      </div>
      <div class="gm-stage">
        <div class="gm-column">
          <h2>Hi, Billy. Where should we start?</h2>
          <div class="gm-answer" tabindex="-1" hidden></div>
          <form class="gm-form">
            <div class="gm-attachments"></div>
            <textarea aria-label="Ask Gemini" placeholder="Ask Gemini" rows="2" maxlength="2000">${plain(c.question)}</textarea>
            <div class="gm-tools">
              ${pilotButton('files','Attach project file','plus',true)}
              ${ux ? control : ''}
              <div class="gm-format">
                <button type="button" class="gm-format-trigger" aria-haspopup="menu" aria-expanded="false"
                  aria-label="Answer format, ${c.format}" aria-controls="gm-formats" popovertarget="gm-formats">
                  <span>${c.format}</span>${pilotIcon('down')}
                </button>
                <div id="gm-formats" role="menu" aria-label="Answer format" popover>
                  <div class="gm-format-title">Answer format</div>
                  ${[['Brief','paragraph','One short paragraph'],['Bullets','list','Key points in a list']].map(([name,icon,description]) =>
                    `<button type="button" role="menuitemradio" tabindex="-1" data-format="${name}" aria-checked="${name === c.format}"
                      aria-label="${name}" aria-describedby="gm-${name}">
                      ${pilotIcon(icon)}<span>${name}<small id="gm-${name}">${description}</small></span>${pilotIcon('check')}
                    </button>`).join('')}
                </div>
              </div>
              <button class="gm-send" type="submit" aria-label="Send question">${pilotIcon('send')}</button>
            </div>
          </form>
          <div class="gm-notice decision-note" role="status"></div>
          <div class="gm-scope" hidden></div>
        </div>
      </div>
      <div class="gm-foot">Local demo · Sample files and answers stay in this tab.</div>
    </div>
    <dialog aria-label="Project files"></dialog>
  </div>`
}

function bindPilotFormat(picker, draft) {
  const trigger = picker.querySelector('.gm-format-trigger')
  const menu = picker.querySelector('[role=menu]')
  const items = [...menu.querySelectorAll('[role=menuitemradio]')]
  const viewport = window.visualViewport
  const isOpen = () => menu.matches(':popover-open')
  function place() {
    if (!isOpen()) return
    const rect = trigger.getBoundingClientRect()
    const edge = 8
    const top = (viewport?.offsetTop ?? 0) + edge
    const left = (viewport?.offsetLeft ?? 0) + edge
    const bottom = top + (viewport?.height ?? innerHeight) - 2 * edge
    const right = left + (viewport?.width ?? innerWidth) - 2 * edge
    const above = rect.top - edge - top
    const below = bottom - rect.bottom - edge
    if (rect.bottom < top || rect.top > bottom) return menu.hidePopover()
    menu.style.maxHeight = Math.max(above, below) + 'px'
    menu.style.maxWidth = (right - left) + 'px'
    const up = below < menu.scrollHeight && above > below
    menu.style.top = (up ? rect.top - edge - menu.offsetHeight : rect.bottom + edge) + 'px'
    menu.style.left = Math.max(left, Math.min(rect.right, right) - menu.offsetWidth) + 'px'
  }
  function open() {
    menu.showPopover()
    place()
    items.find(item => item.dataset.format === draft.format).focus({preventScroll:true})
  }
  function close() {
    menu.hidePopover()
    trigger.focus({preventScroll:true})
  }
  menu.onbeforetoggle = e => trigger.setAttribute('aria-expanded', e.newState === 'open')
  picker.onclick = e => {
    e.stopPropagation()
    e.preventDefault()
    if (trigger.contains(e.target)) return isOpen() ? close() : open()
    const option = e.target.closest('[role=menuitemradio]')
    if (!option) return
    draft.format = option.dataset.format
    trigger.querySelector('span').textContent = draft.format
    trigger.setAttribute('aria-label', 'Answer format, ' + draft.format)
    for (const item of items) item.setAttribute('aria-checked', item === option)
    close()
  }
  picker.onkeydown = e => {
    if (!isOpen()) {
      if (['ArrowDown','ArrowUp'].includes(e.key)) {
        e.preventDefault()
        open()
      }
      return
    }
    if (e.key === 'Tab') return close()
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      return close()
    }
    const index = items.indexOf(document.activeElement)
    const next = {ArrowDown:index+1, ArrowUp:index-1, Home:0, End:items.length-1}[e.key]
    if (next !== undefined) {
      e.preventDefault()
      items[(next + items.length) % items.length].focus()
    }
  }
  // The browser handles outside clicks. Keep the top-layer menu anchored
  // when scrolling the gallery or resizing the mobile visual viewport.
  const events = new AbortController()
  const options = { capture:true, signal:events.signal }
  window.addEventListener('scroll',place,options)
  window.addEventListener('resize',place,options)
  viewport?.addEventListener('resize',place,options)
  viewport?.addEventListener('scroll',place,options)
  return () => events.abort()
}

function bindPilot(scene, state, draw, refreshHint) {
  const { flow, ux } = state
  const root = scene.querySelector('.gm-lab')
  const get = s => root.querySelector(s)
  const form = get('form')
  const question = get('textarea')
  const answer = get('.gm-answer')
  const dialog = get('dialog')
  const check = get('[data-alternate]')
  const c = pilotContext(flow)
  const ready = () => (c.report || c.chart === 'ready') && !['failed','pending'].includes(c.chart)
  const focus = node => node?.focus({preventScroll:true})
  let timer

  function attachment(chart) {
    const name = chart ? 'chart.png' : 'report.pdf'
    const status = chart ? c.chart : 'ready'
    const failed = status === 'failed'
    const pending = status === 'pending'
    const note = failed ? 'Failed' : pending ? 'Uploading' : 'Ready'
    const kind = chart ? 'chart' : 'pdf'
    return `<div class="gm-file ${failed?'gm-failed':''}">
      <button type="button" data-gm="preview-${kind}" aria-label="Preview ${name}">
        <span class="gm-symbol">${pilotIcon(kind)}</span>
        <span>${name} · ${note}${pending ? '<progress aria-label="Chart upload" max="100"></progress>' : ''}</span>
      </button>
      ${failed && ux ? '<button type="button" data-gm="retry" aria-label="Retry chart.png">Retry</button>' : ''}
      ${pilotButton('remove-'+kind,'Remove '+name,'close',true)}
    </div>`
  }

  function scope() {
    const panel = get('.gm-scope')
    panel.hidden = !ux || !state.alternate
    if (panel.hidden) return
    panel.innerHTML = `<strong>What the answer can cover</strong>
      <p>${c.report ? 'report.pdf · Project milestones and new locations.' : 'No report · Project milestones unavailable.'}</p>
      <p>${c.chart === 'ready' ? 'chart.png · Weekly rides and growth from April to June.' : 'No chart data · Ride counts and growth unavailable.'}</p>`
  }
  function validate() {
    get('.gm-send').disabled = !ready() || !c.question.trim()
    const status = get('.gm-notice')
    let note = ''
    if (c.chart === 'failed') note = ux
      ? (c.report ? 'Retry the chart for ride counts, or remove it for a report-only answer.' : 'Chart upload timed out. Retry the chart to continue.')
      : 'Upload failed. Remove chart.png and attach it again.'
    else if (c.chart === 'pending') note = 'Uploading chart.png…'
    else if (!ready()) note = 'Attach a project file to start.'
    else if (!c.question.trim()) note = 'Type a question to continue.'
    else if (c.report && c.chart === 'ready') note = 'Ready to send · 2 files'
    else note = 'Ready to send · ' + (c.report ? 'report.pdf only' : 'chart.png only')
    if (ux && c.report && c.chart === 'absent') note += ' · No ride counts'
    if (ux && c.removed && c.chart === 'absent') note += pilotButton('restore','Undo removal')
    if (status.innerHTML !== note) status.innerHTML = note
  }
  function sync() {
    clearInterval(timer)
    if (c.chart === 'pending' && performance.now() >= c.until) c.chart = 'ready'
    get('.gm-attachments').innerHTML = (c.report ? attachment(false) : '') + (c.chart === 'absent' ? '' : attachment(true))
    if (check) {
      check.textContent = state.alternate ? 'Hide source check' : 'Check sources'
      check.setAttribute('aria-expanded', state.alternate)
    }
    scope()
    validate()
    if (c.chart === 'pending') {
      timer = setInterval(() => {
        const remaining = c.until - performance.now()
        if (remaining <= 0) {
          const focused = get('.gm-file :focus')?.dataset.gm
          c.chart = 'ready'
          sync()
          if (focused) focus(get(`[data-gm="${focused}"]`))
        } else get('progress').value = 100 * (1 - remaining / pilotDelay)
      }, 75)
    }
  }
  function upload() {
    if (c.chart === 'pending' || c.chart === 'ready') return
    c.removed = false
    c.chart = 'pending'
    c.until = performance.now() + pilotDelay
    sync()
    focus(question)
  }
  function modal(kind) {
    let title, body
    dialog.classList.toggle('gm-drawer',kind === 'drawer')
    if (kind === 'drawer') {
      title = 'Menu'
      body = pilotNav(flow,true)
    } else if (kind === 'help') {
      title = 'About this demo'
      body = '<p>Ask about the bike-share pilot using the two project files. A local template summarizes the attached sources. Uploads are simulated and no files leave this tab.</p><p>New chat keeps this draft in Recent. Reloading clears the session.</p>'
    } else if (kind === 'files') {
      title = 'Project files'
      body = `<p>Bike-share pilot · April to June</p>${['pdf','chart'].map((type,i) => {
        const attached = i ? c.chart !== 'absent' : c.report
        const name = i ? 'chart.png' : 'report.pdf'
        return `<div class="gm-library">${pilotButton('preview-'+type,name,type)}${attached ? '<span>Attached</span>' : pilotButton('add-'+type,'Attach '+name)}</div>`
      }).join('')}`
    } else {
      const chart = kind === 'preview-chart'
      title = chart ? 'chart.png' : 'report.pdf'
      body = chart ? '<p>Weekly rides · April to June</p>'+pilotChart() : '<p>Bike-share pilot · Quarterly report</p><p>'+pilotReport+'</p>'
      body += pilotButton('files','Project files','files')
    }
    dialog.setAttribute('aria-label',title)
    dialog.innerHTML = kind === 'drawer' ? body :
      `<div class="gm-dialoghead"><strong>${title}</strong>${pilotButton('dismiss','Close','close',true)}</div>${body}`
    if (!dialog.open) dialog.showModal()
    focus(dialog.querySelector('button'))
  }
  function sourceNames() {
    return [c.sent.report && 'report.pdf', c.sent.chart === 'ready' && 'chart.png'].filter(Boolean)
  }
  function showAnswer() {
    const result = c.sent
    form.hidden = get('.gm-notice').hidden = get('h2').hidden = Boolean(result)
    answer.hidden = !result
    if (!result) return
    get('.gm-scope').hidden = true
    const lines = pilotSummary(result)
    const sources = sourceNames()
    const text = result.format === 'Bullets' ? '<ul>'+lines.map(s=>'<li>'+s+'</li>').join('')+'</ul>' : '<p>'+lines.join(' ')+'</p>'
    answer.innerHTML = `<div class="gm-query">${plain(result.question)}</div>
      <h3>${pilotStar()}Bike-share pilot</h3>${text}
      ${ux && result.chart === 'ready' ? pilotChart() : ''}
      <div class="gm-sources">Used ${sources.map(n=>pilotButton(n==='report.pdf'?'preview-pdf':'preview-chart',n)).join('')}</div>
      <div class="gm-actions">${ux && result.chart === 'absent' ? pilotButton('revise','Add chart & revise','retry') : ''}
        ${pilotButton('edit','Edit question','new')}${pilotButton('save','Save answer','download')}</div>`
  }
  function changeChat(index) {
    if (dialog.open) dialog.close()
    flow.chat = index
    state.alternate = false
    draw()
    scene.querySelector('.gm-lab .gm-answer:not([hidden]), .gm-lab form:not([hidden]) textarea')?.focus()
  }
  form.onsubmit = e => {
    e.preventDefault()
    if (c.sent || !ready() || !c.question.trim()) return
    c.sent = { question: c.question, report: c.report, chart: c.chart, format: c.format }
    showAnswer()
    answer.focus()
  }
  question.oninput = () => {
    c.question = question.value
    if (flow.chat) get('.gm-rail [aria-current=true] span').textContent = c.question.trim().slice(0,36) || 'New chat'
    validate()
  }
  question.onkeydown = e => {
    if (e.key === 'Enter' && !e.isComposing && !e.shiftKey && e.keyCode !== 229) {
      e.preventDefault()
      if (!e.repeat) form.requestSubmit()
    }
  }
  const disposeFormat = bindPilotFormat(get('.gm-format'), c)
  root.onclick = e => {
    const b = e.target.closest('button')
    if (!b || b.dataset.view || b.type === 'submit') return
    e.stopPropagation()
    const key = b.dataset.gm
    if (b === check) {
      state.alternate = !state.alternate
      sync()
      refreshHint?.()
    } else if (key === 'rail') {
      flow.compact = !flow.compact
      root.classList.toggle('gm-compact',flow.compact)
      b.setAttribute('aria-label',flow.compact ? 'Expand sidebar' : 'Collapse sidebar')
    } else if (key === 'dismiss') dialog.close()
    else if (key === 'new') {
      flow.chats.push(pilotDraft())
      changeChat(flow.chats.length - 1)
    } else if (key.startsWith('thread-')) changeChat(Number(key.slice(7)))
    else if (key === 'remove-chart') {
      c.removed = c.chart === 'failed' || c.chart === 'pending'
      c.chart = 'absent'
      sync()
      focus(get('[data-gm="restore"]') || question)
    } else if (key === 'restore') {
      c.chart = 'failed'
      c.removed = false
      sync()
      focus(get('[data-gm="retry"]'))
    } else if (key === 'remove-pdf') {
      c.report = false
      sync()
      focus(question)
    } else if (key === 'retry') upload()
    else if (key.startsWith('add-')) {
      dialog.close()
      if (c.sent) {
        delete c.sent
        showAnswer()
      }
      if (key === 'add-chart') upload()
      else {
        c.report = true
        sync()
        focus(question)
      }
    } else if (key === 'edit' || key === 'revise') {
      delete c.sent
      showAnswer()
      if (key === 'revise') upload()
      else sync()
      question.focus()
    } else if (key === 'save') {
      const a = document.createElement('a')
      a.download = 'bike-share-update.txt'
      const names = sourceNames()
      const lines = pilotSummary(c.sent)
      const summary = c.sent.format === 'Bullets' ? lines.map(s => '• ' + s).join('\n') : lines.join(' ')
      a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent([c.sent.question,summary,'Sources · '+names.join(', ')].join('\n\n'))
      a.click()
    } else modal(key)
  }
  sync()
  showAnswer()
  return () => {
    clearInterval(timer)
    disposeFormat()
  }
}
