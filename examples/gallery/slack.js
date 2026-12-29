function threadRoom(state,labels) {
  const {flow:f,step,ux} = state
  f.parents ??= [
    {title:'Launch plan',author:'Evan',message:'Any updates on QA before we launch?',draft:'Waiting for QA',posts:[]},
    {title:'Sprint notes',author:'Mina',message:'Any updates on the prototype review?',draft:'Prototype reviewed',posts:[]},
  ]
  const thread = f.parents[step]
  const preview = ux&&state.alternate
  const safe = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const empty = !thread.draft.trim()
  return `<section class="work sl-room">
    <div class="brandbar"><strong>Slack</strong><span>Fieldwork</span><button data-view="info">Channel details</button></div>
    <div class="sl-inner">
      <div class="sl-heading"><span>#product · 3 members</span><h2>Design conversations</h2></div>
      <div class="sl-board">
        <section class="sl-list"><h3>Threads</h3>
          <div role="group" aria-label="Threads">${f.parents.map((parent,i)=>`
          <button data-parent="${i}" aria-label="${parent.title}" aria-pressed="${step===i}">
            <b>${parent.title}</b><span>${parent.author} · ${parent.posts.length} ${parent.posts.length===1?'reply':'replies'}</span>
          </button>`).join('')}</div>
        </section>
        <section class="sl-main">
          <div class="sl-parent">
            <span class="sl-avatar" aria-hidden="true">${thread.author[0]}</span>
            <div><h3>Thread ${step+1} · ${thread.author}</h3><p>${thread.message}</p></div>
          </div>
          ${thread.posts.map(post=>`<div class="sl-post"><b>You</b> · ${post.shared?'Thread and #product':'Thread only'}<p>${safe(post.body)}</p></div>`).join('')}
          <div class="sl-compose">
            <label for="sl-reply">Reply to ${thread.author}</label>
            <textarea rows="4" id="sl-reply" placeholder="Write a reply" aria-describedby="sl-status"></textarea>
            <div role="status" id="sl-status">${preview?'Preview only · Nothing posted yet.':thread.notice||(empty?'Write a reply to continue.':ux?'Channel members can read this thread. No separate channel post.':'Draft saved locally')}</div>
            ${ux?`<div class="decision-note">
              <button data-alternate data-action="${labels.action}" aria-expanded="${!!preview}" ${empty?'disabled':''}>${preview?labels.undo:labels.action}</button>
              ${preview?`<div data-preview>
                <b>${thread.author} → #product</b>
                <p>${safe(thread.draft)}</p>
                <span>Also post to the channel for Evan, Mina and you.</span>
                <button class="sl-main-action" data-share>Reply and share to #product</button>
              </div>`:''}
            </div>`:''}
            <div class="sl-controls" ${preview?'hidden':''}>
              <button class="sl-main-action" data-reply ${empty?'disabled':''}>Reply in thread</button>
              ${ux?'':'<button data-share '+(empty?'disabled':'')+'>Reply and share to #product</button>'}
            </div>
          </div>
        </section>
      </div>
      <div class="sl-tools"><span>Local simulation · No messages leave this page</span>
        <button data-fail aria-pressed="${!!f.fail}">${f.fail?'Restore connection':'Fail next post'}</button>
        <button data-start>Reset example</button>
      </div>
    </div>
  </section>`
}

function bindThreadRoom(scene,state,draw,updateHint) {
  const root = scene.querySelector('.sl-room')
  const {flow:f,step} = state
  const thread = f.parents[step]
  const field = root.querySelector('textarea')
  field.value = thread.draft
  const toggle = root.querySelector('[data-alternate]')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  field.oninput = event=>{
    event.stopPropagation()
    thread.draft = field.value
    thread.notice = ''
    const empty = !field.value.trim()
    if (state.alternate) {
      state.alternate = false
      root.querySelector('[data-preview]')?.remove()
      root.querySelector('.sl-controls').hidden = false
      if (toggle) {
        toggle.setAttribute('aria-expanded','false')
        toggle.textContent = toggle.dataset.action
      }
      updateHint?.()
    }
    root.querySelectorAll('[data-reply],[data-share],[data-alternate]').forEach(btn=>btn.disabled=empty)
    root.querySelector('#sl-status').textContent = empty?'Write a reply to continue.':state.ux?'Channel members can read this thread. No separate channel post.':'Draft saved locally'
  }
  root.onkeydown = event=>{
    if (event.isComposing||event.keyCode===229) return
    if (event.key==='Escape'&&state.ux&&state.alternate) {
      event.preventDefault()
      state.alternate = false
      return render('textarea')
    }
    if (event.target===field&&event.key==='Enter'&&(event.metaKey||event.ctrlKey)&&!event.repeat) {
      event.preventDefault()
      if (!state.ux||!state.alternate) root.querySelector('[data-reply]').click()
    }
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn||btn.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = btn.dataset
    if ('start' in d) {
      state.step = 0
      state.alternate = false
      state.flow = {}
      return render('[data-parent="0"]')
    }
    if ('parent' in d) {
      state.step = Number(d.parent)
      state.alternate = false
      return render('[data-parent="'+state.step+'"]')
    }
    if ('fail' in d) {
      f.fail = !f.fail
      return render('[data-fail]')
    }
    if (!thread.draft.trim()) return
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render(state.alternate?'[data-alternate]':'textarea')
    }
    const shared = 'share' in d
    if (!shared&&!('reply' in d)) return
    if (shared&&state.ux&&!state.alternate) return
    state.alternate = false
    if (f.fail) {
      f.fail = false
      thread.notice = 'Post failed. Draft saved. Choose where to send it again.'
    } else {
      thread.posts.push({body:thread.draft,shared})
      thread.draft = ''
      thread.notice = shared?'Posted in the thread and #product.':'Posted in the thread only.'
    }
    render('textarea')
  }
}
