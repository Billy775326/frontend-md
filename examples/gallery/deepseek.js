// The entire lesson runs locally. Each sample has a prompt, a short answer,
// an optional classroom explanation and a single supporting observation.
const oceanNotes = [
  {
    topic: 'Tides',
    icon: 'tides',
    match: /tidal|tide|潮汐|涨潮|退潮/i,
    question: 'Why do many coasts have two high tides a day?',
    answer:
      'The Moon’s gravity pulls unevenly on Earth. In a simple model, this creates two broad regions of high water, one facing the Moon and one on the opposite side. A rotating coast can pass through both in a lunar day.',
    detail:
      'Earth takes about 24 hours and 50 minutes to turn back toward the Moon. Where two high tides occur, they are often about 12 hours and 25 minutes apart. Local geography can change that pattern.',
    note: 'At our bay, the water reached the top marker twice between one moonrise and the next.',
  },
  {
    topic: 'Waves',
    icon: 'waves',
    match: /wave|swell|wind|海浪|波浪/i,
    question: 'Why do waves break close to shore?',
    answer:
      'As a wave enters shallow water, it slows down. Its wavelength shortens and it can grow steeper until the crest tips forward.',
    detail:
      'The water under the crest can move forward faster than the slowing wave. A gently sloping beach gives the wave more room to spill, while a steep slope can make the crest curl.',
    note: 'The first line of white foam appeared above a shallow sandbar beyond the beach.',
  },
  {
    topic: 'Moon phases',
    icon: 'moon',
    match: /moon|lunar|月亮|月相/i,
    question: 'Why does the Moon look different each night?',
    answer:
      'Sunlight illuminates half of the Moon. As the Moon orbits Earth, we see different amounts of that sunlit half.',
    detail:
      'At a new moon, the lit side mostly faces away from us. At a full moon, it faces us. Between them, we see crescents and half moons.',
    note: 'In our evening sketches, the bright crescent grew wider over several nights.',
  },
]

function oceanIcon(name) {
  const paths = {
    send: 'M12 20V4m-7 7 7-7 7 7',
    notes: 'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14',
    wifi: 'M2 8q10-9 20 0M5 12q7-6 14 0m-11 4q4-4 8 0m-4 4h.01',
    down: 'M3 3l18 18M2 8q1-1 2-1m4-2q8-2 14 3M5 12q2-2 4-2m5 0q3 0 5 2M8 16q4-4 8 0m-4 4h.01',
    think: 'M4 5C7 2 21 14 20 18S5 15 4 5Zm16 0C17 2 3 14 4 18S19 15 20 5Zm-8 6v2',
    search: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Zm-18 0h18M12 3Q4 12 12 21 20 12 12 3Z',
    tides: 'M2 15h20M5 15a7 7 0 0 1 14 0M4 19h16M12 2v2M2 5l2 2m18-2-2 2',
    waves: 'M2 7q2.5-3 5 0t5 0 5 0 5 0M2 12q2.5-3 5 0t5 0 5 0 5 0M2 17q2.5-3 5 0t5 0 5 0 5 0',
    moon: 'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
    saved: 'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5Z',
    check: 'M4 12l5 5L20 6',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
    download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
    retry: 'M3 11a9 9 0 1 1 2 7M3 5v6h6',
  }
  return `<svg aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`
}

function oceanLogo() {
  return `<svg viewBox="0 0 52 36" aria-hidden="true" fill="currentColor"><path d="M2 13C8 20 11 7 23 9c9 1 11 11 18 8C39 11 42 5 51 4c-1 4-2 7-6 10 3 0 5 1 7 4-5 3-8 3-11 2-3 12-16 15-25 11C10 29 4 23 2 13Z"/><path d="M17 11Q15 6 11 5q10-2 15 7M28 29q6 6 12 5l-6-7"/><path d="M10 18q7-13 17-2c5 5 7 6 10 6-6 4-11-4-16-6q-7-3-11 2" fill="#eaf4ff"/><circle cx="16" cy="21" r="1.8" fill="#fff"/></svg>`
}

function oceanAnswer(sent) {
  const lesson = oceanNotes.find((item) => item.match.test(sent.text))
  if (!lesson)
    return [
      'This classroom sample covers tides, breaking waves and Moon phases. Try one of those topics in a new question.',
    ]
  return [
    lesson.answer,
    ...(sent.think ? [lesson.detail] : []),
    ...(sent.search ? ['Field note · ' + lesson.note] : []),
  ]
}

function oceanDraft(flow) {
  return (flow.draft ??= { text: oceanNotes[0].question, think: false, search: true, sample: true })
}

function oceanPage(state, control = '') {
  const { flow, step } = state
  const ux = Boolean(control)
  const draft = oceanDraft(flow)
  const locked = step === 2
  const current = step === 3 ? flow.sent : locked ? flow.queued : draft
  const button = (key, label, icon = '', attrs = '') =>
    `<button type="button" data-ocean="${key}" ${attrs}>${icon ? oceanIcon(icon) : ''}${label}</button>`
  const toggles = [
    ['think', 'DeepThink'],
    ['search', 'Search notes'],
  ]
    .map(([key, label]) =>
      button(key, label, key, `aria-pressed="${current[key]}" ${locked ? 'disabled' : ''}`),
    )
    .join('')
  const previous = flow.saved ?? flow.attempt
  const replacement = flow.replaced && !locked
    ? `<div class="ds-previous">
      <div id="ds-previous"><strong>${flow.replaced.swap ? 'Previous edit' : 'Before sample'}</strong>
      <span dir="auto">${plain(flow.replaced.draft.text)}</span></div>
      ${button('back', flow.replaced.swap ? 'Swap back' : 'Undo sample', 'retry', 'aria-describedby="ds-previous"')}
    </div>`
    : ''
  const saved =
    ux && previous && !locked
      ? `<div class="ds-copy" data-history>
    <div>${oceanIcon('saved')}<strong>${flow.saved ? 'Saved in this preview' : 'Last attempt'}</strong>
    ${button('restore', 'Restore draft')}${flow.undo ? button('undo', 'Undo restore') : ''}</div>
    <p dir="auto">${plain(previous.text)}</p>
    <small>${previous.think ? 'DeepThink' : 'Short answer'} · ${previous.search ? 'Search notes on' : 'Search notes off'}</small></div>`
      : ''
  const notice =
    step === 1
      ? `<div class="ds-alert decision-note" role="status" tabindex="-1">
      ${oceanIcon('down')}<div><strong>Offline</strong><span>${ux ? 'Nothing was sent. Edit your question or retry to queue one copy.' : 'Your question could not be sent.'}</span></div>
      ${button('retry', 'Retry', 'retry')}</div>`
      : locked
        ? `<div class="ds-alert pending" role="status" tabindex="-1">
      ${oceanIcon('clock')}<div><strong>Queued locally · 1 question</strong><span>${ux ? 'Not sent. Reconnect to send the wording above once.' : 'Waiting for a connection.'}</span></div>
      </div>
      <div class="ds-deliver">${ux ? button('cancel', 'Cancel send') : ''}${button('connect', 'Reconnect &amp; send', 'wifi')}</div>`
        : ''
  const starter = `<div class="ds-topics" role="group" aria-label="Sample questions">${oceanNotes.map(({ topic, icon }, i) => button('topic-' + i, topic, icon)).join('')}</div>`
  const composer = `<div class="ds-glass">
      <textarea rows="3" maxlength="1600" aria-label="Question" data-ocean-field dir="auto" placeholder="Ask anything, explore together" ${locked ? 'readonly' : ''} ${replacement ? 'aria-describedby="ds-previous"' : ''}>${plain(current.text)}</textarea>
      <div class="ds-tools">${toggles}
      ${!step ? button('send', '', 'send', 'aria-label="Send question" title="Send question"') : ''}
      ${step === 1 && ux ? '<span class="ds-unsent">Unsent</span>' : ''}
      ${locked && ux ? button('edit', 'Edit queued question') : ''}
      </div>
      <span class="ds-limit" role="status" hidden></span>
      ${replacement}
      ${notice}
    </div>
    ${
      ux && !locked
        ? `<div class="ds-options">
      ${control}
      <span>${step === 1 ? 'Retry uses your latest wording' : 'Enter to send · Shift + Enter for a new line'}</span>
    </div>`
        : ''
    }
    ${saved}
    ${step === 0 ? starter : ''}`
  const received = () => {
    const reply = oceanAnswer(current)
    const text = [current.text, ...reply].join('\n\n') + '\n'
    return `<div class="ds-glass ds-chat">
      <div role="status" tabindex="-1" class="ds-receipt">${oceanIcon('check')}${ux ? 'Sent once · 1 reply received' : 'Reply received'}</div>
      <p class="ds-message" dir="auto">${plain(current.text)}</p>
      <div class="ds-response">${oceanLogo()}<div>${reply.map((s) => '<p>' + plain(s) + '</p>').join('')}</div></div>
      <div class="ds-again">${button('new', 'New question')}<a download="ocean-question.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(text.toWellFormed())}">${oceanIcon('download')}Download Q&amp;A</a></div>
    </div>`
  }
  return `<div class="work ds-cloud" data-phase="${step}">
    <div class="imprint ds-nav"><strong>${oceanLogo()}deepseek</strong>
      <span>${oceanIcon(flow.disconnected ? 'down' : 'wifi')}${flow.disconnected ? 'Disconnected' : flow.online ? 'Connected' : 'Train Wi-Fi'}</span>
      <button type="button" data-view="info">${oceanIcon('notes')}Research notes</button>
    </div>
    <div class="ds-stage">
      <div class="ds-intro"><svg viewBox="0 0 22 22" aria-hidden="true" fill="currentColor"><path d="M10 2Q11 11 20 12 11 13 10 22 9 13 0 12 9 11 10 2ZM18 0Q18 4 22 4 18 4 18 8 18 4 14 4 18 4 18 0"/></svg>Ocean science · Classroom Q&amp;A</div>
      <h2>Into the Unknown</h2>
      ${step === 3 ? received() : composer}
    </div>
    <div class="ds-footer">Sample chat · Replies and connection changes are simulated locally.</div>
  </div>`
}
function bindOcean(scene, state, draw) {
  const root = scene.querySelector('.ds-cloud')
  const { flow } = state
  const field = root.querySelector('[data-ocean-field]')
  const draft = oceanDraft(flow)
  const refresh = (selector) => {
    draw()
    const el = scene.querySelector(selector)
    el.focus({ preventScroll: true })
    if (el.matches('textarea')) {
      const [start, end] = flow.selection ?? [el.value.length, el.value.length]
      el.setSelectionRange(start, end)
    }
    el.scrollIntoView({ block: 'nearest' })
  }
  const focusInput = () => refresh('[data-ocean-field]')
  const snapshot = () => ({ draft: { ...draft }, selection: flow.selection })
  const resume = (copy) => {
    flow.draft = { ...copy.draft }
    flow.selection = copy.selection
    focusInput()
  }
  const matches = (copy) =>
    copy?.text === draft.text && copy.think === draft.think && copy.search === draft.search
  const hasEdit = () => draft.text.trim() && !draft.sample && !matches(flow.saved)
  const repaint = () => {
    const empty = !draft.text.trim()
    const limit = root.querySelector('.ds-limit')
    limit.hidden = !empty && draft.text.length < 1500
    limit.textContent = empty ? 'Enter a question to send.' : draft.text.length + ' / 1,600 characters'
    for (const el of root.querySelectorAll('[data-ocean="send"],[data-ocean="retry"]')) el.disabled = empty
    const save = root.querySelector('[data-alternate]')
    if (save) save.disabled = empty && !state.alternate
    const history = root.querySelector('[data-history]')
    if (history) {
      const same = matches(flow.saved ?? flow.attempt)
      history.hidden = same && !flow.saved && !flow.undo
      history.querySelector('[data-ocean="restore"]').hidden = same
    }
  }
  const submit = () => {
    if (!draft.text.trim()) return
    if (state.step === 0 && flow.online) {
      flow.sent = { ...draft }
      state.step = 3
      refresh('.ds-receipt')
    } else if (state.step === 0) {
      if (!flow.saved) delete flow.undo
      flow.disconnected = true
      flow.attempt = { ...draft }
      state.step = 1
      focusInput()
    } else if (state.step === 1) {
      flow.queued = { ...draft }
      state.step = 2
      refresh('.ds-alert')
    }
  }
  if (field && state.step === 2) field.value = flow.queued.text
  if (field && state.step < 2) {
    field.value = draft.text
    const remember = () => {
      flow.selection = [field.selectionStart, field.selectionEnd]
    }
    field.onselect = field.onblur = remember
    field.oninput = () => {
      if (draft.text !== field.value) draft.sample = false
      draft.text = field.value
      remember()
      repaint()
    }
    let composing = false
    field.addEventListener('compositionstart', () => {
      composing = true
    })
    field.addEventListener('compositionend', () => {
      composing = false
      field.oninput()
    })
    field.onkeydown = (event) => {
      if (event.key !== 'Enter' || event.shiftKey || event.isComposing || composing || event.keyCode === 229)
        return
      event.preventDefault()
      if (!event.repeat) {
        remember()
        submit()
      }
    }
    repaint()
  }
  root.onclick = (event) => {
    const button = event.target.closest('button')
    if (!button || button.dataset.view || button.disabled || !root.isConnected) return
    event.stopPropagation()
    const key = button.dataset.ocean
    // A rapid Restore → Undo is intentional. Protect delivery transitions from
    // a second tap landing on a different button as the composer changes height.
    if (event.detail > 1 && (!key || ['send', 'retry', 'edit', 'cancel', 'connect', 'new'].includes(key))) return
    if (button.hasAttribute('data-alternate')) {
      if (state.alternate) delete flow.saved
      else flow.saved = { ...draft }
      delete flow.undo
      state.alternate = Boolean(flow.saved)
      refresh('[data-alternate]')
      return
    }
    if (key === 'send' || key === 'retry') return submit()
    if (key === 'think' || key === 'search') {
      draft[key] = !draft[key]
      button.setAttribute('aria-pressed', String(draft[key]))
      repaint()
    } else if (key.startsWith('topic-')) {
      const question = oceanNotes[Number(key.split('-')[1])].question
      if (draft.text === question) return field.focus()
      // Browsing more samples must not overwrite the last authored question.
      if (hasEdit()) flow.replaced = snapshot()
      else if (flow.undo && !flow.undo.draft.sample && matches(flow.saved)) flow.replaced = flow.undo
      delete flow.undo
      resume({ draft: { ...draft, text: question, sample: true } })
    } else if (key === 'back') {
      const previous = flow.replaced
      // If the sample was edited, keep that work recoverable too.
      flow.replaced = hasEdit() ? { ...snapshot(), swap: true } : undefined
      delete flow.undo
      resume(previous)
    } else if (key === 'restore' || key === 'undo') {
      if (key === 'restore') {
        flow.undo = snapshot()
        resume({ draft: flow.saved ?? flow.attempt })
      } else {
        const previous = flow.undo
        delete flow.undo
        resume(previous)
      }
    } else if (key === 'cancel' || key === 'edit') {
      flow.draft = flow.queued
      delete flow.queued
      state.step = key === 'edit' ? 1 : 0
      if (key === 'cancel') {
        delete flow.attempt
        if (!flow.saved) delete flow.undo
      }
      focusInput()
    } else if (key === 'connect' && state.step === 2 && flow.queued) {
      flow.disconnected = false
      flow.online = true
      flow.sent = flow.queued
      delete flow.queued
      state.step = 3
      refresh('.ds-receipt')
    } else if (key === 'new') {
      state.flow = { online: true, draft: { text: '', think: false, search: true } }
      state.alternate = false
      state.step = 0
      focusInput()
    }
  }
}
