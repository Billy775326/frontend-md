// Fictional replies are local. A thread owns its messages, unsent text and reading position.
const kyotoTopics = [
  {
    name: 'Morning walks',
    question: 'What should we see before the crowds?',
    reply:
      'Meet me at the river just after sunrise. We can watch the boats go by, then follow the smell of fresh bread.',
    tip: 'Cross the little bridge first. The path on the far bank catches the morning sun.',
    short: 'Walk to the first bridge, then turn back along the water. Save the bakery for another morning.',
    quiet: 'Take the willow path on the east bank. It’s quieter than the bridge.',
    rain: 'Let’s watch the river from the bakery window. I’ll get the corner table.',
    prompt: 'Is there a quieter path?',
  },
  {
    name: 'Local flavors',
    question: 'Where should we stop for tea?',
    reply:
      'There’s a little tea house behind the market. I’d order the roasted green tea and sit by the garden.',
    tip: 'Look for the blue curtain beside the flower stall. The tea house is just through it.',
    short:
      'Skip the table service. Pick up a cup of hojicha at the market window and take it to the riverside bench.',
    quiet: 'Ask for the tatami room facing the moss garden. It’s tucked away from the market stalls.',
    rain: 'Take the covered arcade behind the market. It leads right to the tea house door.',
    prompt: 'Somewhere quiet?',
  },
  {
    name: 'Evening routes',
    question: 'Can we take an evening walk?',
    reply:
      'Let’s follow the lanterns along the canal. My favorite spot is the last bridge before the station.',
    tip: 'Pause halfway across the bridge. The lanterns make a second street on the water.',
    short:
      'Stay on the station side of the canal. You can see the lanterns from the first bridge and head straight back.',
    quiet: 'Try the little lane parallel to the canal. The lanterns are just as lovely from there.',
    rain: 'Walk under the shop awnings toward the station. The lanterns look beautiful on the wet pavement.',
    prompt: 'A quiet way back?',
  },
]

function kyotoReply(topic, question) {
  const duration = question.match(/\b(\d{1,3})\s*(?:m\b|min)/i)
  if (duration && Number(duration[1]) <= 30) return topic.short
  if (/rain|wet|umbrella|indoor/i.test(question)) return topic.rain
  if (/quiet|crowd|peace|calm|relax/i.test(question)) return topic.quiet
  if (/tea|matcha|drink|food|hungry|snack/i.test(question))
    return topic === kyotoTopics[1]
      ? 'Try the matcha with a sweet rice cake. I like the contrast between the two.'
      : kyotoTopics[1].reply
  if (/tip|where|route|how|walk|bridge|photo/i.test(question)) return topic.tip
  return 'I know these walks best. Would you like a quiet spot, a rainy-day route, or a short stop?'
}

function kyotoIcon(name) {
  const paths = {
    send: 'M12 20V4m-7 7 7-7 7 7',
    pin: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z',
    back: 'M20 12H4m7-7-7 7 7 7',
    download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  }
  return `<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}

function kyotoThread(state) {
  const { flow, topic } = state
  flow.threads ??= []
  flow.notes ??= []
  return (flow.threads[topic] ??= { turns: [], draft: '', start: 0, end: 0, scroll: 0 })
}

function kyotoDownload(label, file, lines) {
  const text = lines.join('\n\n') + '\n'
  return `<a class="ky-download" href="data:text/plain;charset=utf-8,${encodeURIComponent(text.toWellFormed())}" download="${file}.txt">${kyotoIcon('download')}${label}</a>`
}

function travelPage(state, followUp = '') {
  const { ux, topic, flow, step, alternate } = state
  const thread = kyotoThread(state)
  const route = kyotoTopics[topic]
  const notes = flow.notes
  const turns = [{ question: route.question, reply: route.reply }, ...thread.turns]
  const pin = (id, text) => {
    const kept = notes.some((n) => n.topic === topic && n.id === id)
    return `<button type="button" class="ky-pin" data-pin="${id}" aria-pressed="${kept}" aria-label="${kept ? 'Remove from' : 'Save to'} trip notes · ${plain(text.slice(0, 40))}" title="${kept ? 'Remove from' : 'Save to'} trip notes">${kyotoIcon('pin')}</button>`
  }
  // The same ordered messages drive chat, preview and export. Tip visibility never renumbers bookmarks.
  const messages = turns.flatMap(({ question, reply }, id) => [
    { text: question, author: 'You' },
    { text: reply, author: 'Mika', id },
  ])
  if (ux && alternate)
    messages.splice(thread.tipIndex, 0, { text: route.tip, author: 'Mika suggests', id: 'tip' })
  const bubbles = messages
    .map(({ text, author, id }) => {
      if (author === 'You') return `<div class="ky-me"><span class="ky-hidden">You</span>${plain(text)}</div>`
      const title = id === 'tip' ? '<strong>Mika suggests</strong>' : '<span class="ky-hidden">Mika</span>'
      return `<div class="ky-reply"><p>${title}${plain(text)}</p>${ux ? pin(id, text) : ''}</div>`
    })
    .join('')
  const topics = `<div class="ky-topics" role="group" aria-label="Conversation topics">${kyotoTopics
    .map(({ name }, i) => {
      const draft = ux && topic !== i && flow.threads[i]?.draft.trim()
      return `<button type="button" data-entry="${i}" aria-pressed="${i === topic}" ${draft ? 'class="ky-draft" aria-description="Unsent draft" title="Unsent draft"' : ''}>${name}</button>`
    })
    .join('')}</div>`
  const notesView = ux && flow.notesOpen
  const download = kyotoDownload('Download chat', 'kyoto-' + (topic + 1), [
    'Mika · ' + route.name,
    ...messages.map(({ author, text }) => author + ': ' + text),
  ])
  const savedNotes = () => `<section class="ky-panel" aria-label="Trip notes">
    <h3>Trip notes</h3><p>Only bookmarked replies are included. Download them before leaving this page.</p>
    <div class="ky-notelist">${
      notes
        .map(
          (n, i) => `<div>
      <strong>${kyotoTopics[n.topic].name}</strong><p>${plain(n.text)}</p>
      <button data-jump="${i}">Show in chat</button><button data-remove="${i}">Remove</button></div>`,
        )
        .join('') || '<p>Use the bookmark beside a reply to keep it here.</p>'
    }</div>
    ${flow.removed ? '<button data-undo>Undo removal</button>' : ''}
    ${
      notes.length
        ? kyotoDownload(
            'Download notes',
            'kyoto-notes',
            notes.map((n) => kyotoTopics[n.topic].name + '\n' + n.text),
          )
        : ''
    }
    <button class="ky-back" data-close>${kyotoIcon('back')}Back to chat</button>
  </section>`
  const saveView = () => `<section class="ky-panel" aria-label="Keep conversation">
    <h3>Sign in to keep this chat</h3>
    <p>Account sync is unavailable in this offline sample. You can keep a text copy on this device.</p>
    ${ux ? `<div class="decision-note"><strong>${route.name} · ${messages.length} messages</strong><p>Only this topic is included. Your draft stays in the chat.</p><q>${plain(messages.at(-1).text)}</q></div>` : ''}
    ${download}<button class="ky-back" data-close>${kyotoIcon('back')}Keep exploring</button>
  </section>`
  const chat = `<div class="ky-chat">
    ${ux ? topics : ''}
    <div class="ky-history" role="log" aria-label="Conversation with Mika" tabindex="0">
      ${bubbles}
    </div>
    ${ux ? `<div class="ky-prompts">${followUp}<button data-quick>${route.prompt}</button></div>` : ''}
    <form class="ky-compose">
      <input type="text" autocomplete="off" maxlength="300" aria-label="Message Mika" placeholder="Message Mika…" value="${plain(thread.draft)}">
      <button type="submit" aria-label="Send message" ${thread.draft.trim() ? '' : 'disabled'}>${kyotoIcon('send')}</button>
    </form>
    ${ux ? '' : topics}
  </div>`
  return `<div class="work kyoto">
    <div class="brandbar ky-nav"><strong>(character.ai)</strong>
      <button data-view="info">About Mika</button>
      ${step ? '<button data-close>Close preview</button>' : '<button class="ky-keep" data-keep>Keep conversation</button>'}
    </div>
    <div class="task-surface ky-stage">
      <div class="ky-art" role="img" aria-label="Mika by a Kyoto canal under spring blossoms"></div>
      <section class="ky-card" aria-label="Kyoto guide">
        <div class="ky-name"><span class="ky-face" aria-hidden="true"></span>
          <div><strong>Mika</strong><small>Kyoto guide</small></div>
          ${ux ? `<button data-notes>${kyotoIcon('pin')}Trip notes${notes.length ? ' (' + notes.length + ')' : ''}</button>` : ''}
        </div>
        <h2>A walk through Kyoto</h2>
        ${notesView ? savedNotes() : step ? saveView() : chat}
        <div class="ky-status" role="status">${ux ? flow.notice || 'Guest chat · No account needed' : 'Guest chat'}</div>
      </section>
    </div>
    <div class="ky-footer"><span>Kyoto, Japan</span><span>Fictional guide · Local replies</span></div>
  </div>`
}

function bindKyoto(root, state, redraw) {
  const { flow, topic, ux } = state
  const card = root.querySelector('.kyoto')
  const thread = kyotoThread(state)
  const route = kyotoTopics[topic]
  const history = card.querySelector('.ky-history')
  const composer = card.querySelector('.ky-compose')
  const input = composer?.querySelector('input')
  const remember = () => {
    thread.start = input.selectionStart
    thread.end = input.selectionEnd
    thread.draft = input.value
  }
  const update = (selector, bottom = false) => {
    if (history) thread.scroll = history.scrollTop
    redraw()
    const list = root.querySelector('.ky-history')
    if (list && bottom) {
      list.scrollTop = list.scrollHeight
      list.onscroll()
    }
    const target = root.querySelector(selector)
    if (!target) throw Error('Missing Kyoto focus target ' + selector)
    target.focus({ preventScroll: true })
    if (target.matches('input')) target.setSelectionRange(kyotoThread(state).start, kyotoThread(state).end)
    const rect = target.getBoundingClientRect()
    if (rect.top < 0 || rect.bottom > innerHeight) target.scrollIntoView({ block: 'nearest' })
  }
  const send = (question, quick) => {
    if (!question.trim()) return
    thread.turns.push({ question: question.trim(), reply: kyotoReply(route, question) })
    if (!quick) Object.assign(thread, { draft: '', start: 0, end: 0 })
    flow.notice = ''
    update('.ky-compose input', true)
  }
  if (composer) {
    history.scrollTop = thread.scroll
    history.onscroll = () => {
      if (!history.isConnected) return
      thread.scroll = history.scrollTop
      history.classList.toggle('ky-more', thread.scroll > 6)
    }
    history.onscroll()
    input.oninput = () => {
      remember()
      composer.querySelector('button').disabled = !input.value.trim()
    }
    input.onselect = remember
    input.onkeyup = remember
    input.onblur = remember
    composer.onsubmit = (e) => {
      e.preventDefault()
      send(input.value, false)
    }
  }
  const close = () => {
    flow.notesOpen = false
    state.step = 0
    flow.notice = ''
    update(ux ? '.ky-compose input' : '[data-keep]')
  }
  card.onkeydown = (e) => {
    if (e.key === 'Escape' && !e.isComposing && (state.step || (ux && flow.notesOpen))) {
      e.preventDefault()
      e.stopPropagation()
      close()
    }
  }
  card.onclick = (e) => {
    const button = e.target.closest('button')
    if (!button || button.dataset.view) return
    e.stopPropagation()
    const d = button.dataset
    flow.notice = ''
    if ('entry' in d) {
      state.topic = Number(d.entry)
      state.alternate = state.tips.has(state.topic)
      update(`[data-entry="${state.topic}"]`)
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      if (state.alternate) {
        state.tips.add(topic)
        thread.tipIndex = (thread.turns.length + 1) * 2
      } else state.tips.delete(topic)
      update('[data-alternate]', true)
    } else if ('quick' in d) send(route.prompt, true)
    else if ('keep' in d || 'notes' in d) {
      flow.notesOpen = 'notes' in d
      state.step = flow.notesOpen ? 0 : 1
      update('.ky-panel [data-close]')
    } else if ('close' in d) close()
    else if ('pin' in d) {
      const id = d.pin === 'tip' ? 'tip' : Number(d.pin)
      const index = flow.notes.findIndex((n) => n.topic === topic && n.id === id)
      if (index === -1) {
        const text = id === 'tip' ? route.tip : id === 0 ? route.reply : thread.turns[id - 1].reply
        flow.notes.push({ id, topic, text })
        flow.notice = 'Saved to trip notes · This page only'
      } else {
        flow.notes.splice(index, 1)
        flow.notice = 'Removed from trip notes'
      }
      flow.removed = null
      update(`[data-pin="${id}"]`)
    } else if ('jump' in d) {
      const n = flow.notes[Number(d.jump)]
      state.topic = n.topic
      flow.notesOpen = false
      if (n.id === 'tip') state.tips.add(n.topic)
      state.alternate = state.tips.has(n.topic)
      const selector = `[data-pin="${n.id}"]`
      update(selector)
      root.querySelector(selector).scrollIntoView({ block: 'nearest' })
    } else if ('remove' in d) {
      const index = Number(d.remove)
      flow.removed = { index, note: flow.notes.splice(index, 1)[0] }
      update('[data-undo]')
    } else if ('undo' in d) {
      const { index, note } = flow.removed
      flow.notes.splice(index, 0, note)
      flow.removed = null
      update(`[data-remove="${index}"]`)
    }
  }
}
