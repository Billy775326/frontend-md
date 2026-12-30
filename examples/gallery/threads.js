function riversideThread(state,labels) {
  const heart = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21C7 17 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-5 9-10 13Z"/></svg>`
  const question = 'How did the walk go? Is the riverside trail open again?'
  const post = (name,age,text,count,first=false)=>`<div class="river-post" data-author="${name}">
    <span class="river-avatar" aria-hidden="true">${name[0]}</span>
    <div><div class="river-name"><strong>${name}${first?'':' replied'}</strong> ${age}</div>
      ${state.ux && name==='Robin'?`<button data-original><strong>↖ Eli</strong> ${question}</button>`:''}
      <div class="river-body">${text}</div>
      ${first?`<button data-photo aria-label="View footbridge photo" aria-haspopup="dialog"></button>`:''}
      <div class="river-actions">
        <button data-like="${name}" aria-label="Like ${name}’s post" data-count="${count}">${heart}<span></span></button>
        ${state.ux && first?'<button data-return>Go to Robin’s reply</button>':''}
        ${state.ux && name==='Robin'?`<button data-alternate data-open="${labels.action}" data-hide="${labels.undo}" aria-controls="river-draft"></button>`:''}
      </div>
    </div>
  </div>`
  return `<section class="work river-thread">
    <div class="brandbar"><strong>Threads</strong><button data-view="info">Conversation details</button></div>
    <div class="river-column">
      <div class="river-title"><h2>Thread</h2><span>Walking</span></div>
      ${post('Eli','2h',question,18,true)}
      <div id="river-history">
        ${post('Nora','1h','Took the east path. The steps by the mill are still muddy.',6)}
        ${post('Lee','48m','Perfect weather. We made it to the lock before lunch.',4)}
      </div>
      <button data-earlier aria-controls="river-history"></button>
      ${post('Robin','12m','The bridge was finally open. You can cross all the way to the west bank now.',9)}
      ${state.ux?`<div class="decision-note">
        <div id="river-sent" role="status"></div>
        <div id="river-draft">
          <label for="river-text">Draft for Robin</label>
          <textarea id="river-text" rows="3" placeholder="Add a reply…" aria-describedby="river-hint"></textarea>
          <div id="river-hint" role="status"></div>
          <div class="river-actions"><button data-missing></button><button data-post>Post locally</button></div>
        </div>
      </div>`:''}
    </div>
    <dialog aria-label="Footbridge photo"><div role="img" aria-label="A wooden footbridge crosses a sunlit river"></div><button data-close autofocus>Close photo</button></dialog>
  </section>`
}

function bindRiversideThread(scene,state) {
  const root = scene.querySelector('.river-thread')
  const find = css=>root.querySelector(css)
  const f = state.flow
  f.likes ??= {}
  f.replies ??= []
  const history = find('#river-history')
  const earlier = find('[data-earlier]')
  const robin = find('[data-author=Robin]')
  const body = robin.querySelector('.river-body')
  const original = body.textContent
  const reply = find('[data-alternate]')
  const text = find('#river-text')
  const photo = find('dialog')
  const updateLikes = button=>{
    const pressed = Boolean(f.likes[button.dataset.like])
    button.setAttribute('aria-pressed',pressed)
    button.querySelector('span').textContent = Number(button.dataset.count)+Number(pressed)
  }
  function showHistory() {
    history.hidden = !state.step
    earlier.textContent = state.step?'Hide earlier replies':'Show earlier replies'
    earlier.setAttribute('aria-label',earlier.textContent)
    earlier.setAttribute('aria-expanded',Boolean(state.step))
  }
  function checkDraft() {
    const empty = !text.value.trim()
    find('[data-post]').disabled = f.missing || empty
    find('#river-hint').textContent = f.missing?'Robin’s post is unavailable. Your draft is still here.':
      empty?'Enter a reply to post locally.':'Only visible in this example.'
  }
  function updatePost() {
    body.textContent = f.missing?'Post unavailable':original
    robin.querySelector('[data-like]').hidden = Boolean(f.missing)
  }
  function compose() {
    reply.textContent = state.alternate?reply.dataset.hide:reply.dataset.open
    reply.setAttribute('aria-expanded',state.alternate)
    find('#river-draft').hidden = !state.alternate
    find('[data-missing]').textContent = f.missing?'Restore post':'Simulate removal'
    updatePost()
    checkDraft()
  }
  function showReply(value) {
    const row = document.createElement('div')
    const author = document.createElement('strong')
    author.textContent = 'You replied to Robin · Local'
    row.append(author,document.createTextNode(value))
    find('#river-sent').append(row)
  }
  showHistory()
  updatePost()
  root.querySelectorAll('[data-like]').forEach(updateLikes)
  if (reply) {
    text.value = f.draft || ''
    text.oninput = ()=>{
      f.draft = text.value
      f.start = text.selectionStart
      f.end = text.selectionEnd
      checkDraft()
    }
    text.onblur = ()=>{
      f.start = text.selectionStart
      f.end = text.selectionEnd
    }
    text.onkeydown = event=>{
      if (event.key==='Escape' && !event.isComposing) {
        event.stopPropagation()
        reply.click()
      }
    }
    f.replies.forEach(showReply)
    compose()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.like) {
      f.likes[d.like] = !f.likes[d.like]
      updateLikes(button)
    } else if (button===earlier) {
      const top = robin.getBoundingClientRect().top
      state.step = 1-state.step
      showHistory()
      if (reply && state.alternate) {
        // Keep the composer at its reading position, even when replies wrap.
        window.scrollBy({top:robin.getBoundingClientRect().top-top,behavior:'instant'})
      }
      earlier.focus({preventScroll:true})
    } else if ('original' in d || 'return' in d) {
      const originalPost = 'original' in d
      const target = originalPost?find('[data-author=Eli]'):robin
      target.scrollIntoView({block:'start'})
      find(originalPost?'[data-return]':'[data-original]').focus()
    } else if ('photo' in d) {
      photo.onclose = ()=>button.focus()
      photo.showModal()
    } else if ('close' in d) photo.close()
    else if (button===reply) {
      state.alternate = !state.alternate
      compose()
      reply.focus()
      if (state.alternate) {
        text.setSelectionRange(f.start??text.value.length,f.end??text.value.length)
        find('#river-draft').scrollIntoView({block:'nearest'})
      }
    } else if ('missing' in d) {
      f.missing = !f.missing
      compose()
      button.focus()
    } else if ('post' in d && !f.missing && text.value.trim()) {
      f.replies.push(text.value)
      showReply(text.value)
      text.value = f.draft = ''
      f.start = f.end = 0
      state.alternate = false
      compose()
      reply.focus()
    }
  }
}
