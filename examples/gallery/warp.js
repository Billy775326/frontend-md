// Each supported command maps to local output. No prompt text is evaluated.
const wpSamples = new Map([
  ['npm test',{atlas:'24 passed',shore:'17 passed · 1 failed — checkout total'}],
  ['npm run lint',{atlas:'3 warnings',shore:'No lint errors'}],
])
const wpFolder = f=>f.atlas?'atlas':'shore'
function commandHistory(state,labels) {
  const {ux,flow:f,step} = state
  const compare = ux&&state.alternate
  const folder = wpFolder(f)
  const review = f.review
  const last = f.last
  const path = key=>`<code>~/projects/<b>${key}</b></code>`
  return `<section class="work wp-terminal">
    <div class="brandbar">
      <strong><svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5h8v18H3zM14 5l10 4v10l-10 4z"/></svg>Warp</strong>
      <button data-view="info">Session details</button>
    </div>
    <div class="wp-body">
      <h2>Command <em>history</em></h2>
      <div class="wp-window">
        <div class="wp-row wp-strip"><span>Local terminal</span><small>Simulation · No shell access</small></div>
        <div class="wp-block wp-history">
          <div class="wp-row"><strong>History · 09:14</strong>${path('atlas')}</div>
          <div class="wp-command"><span>$</span> npm test</div>
          <div class="wp-row"><code>24 passed</code>${!step?'<button data-recall>Recall command</button>':''}</div>
        </div>
        ${last?`<div class="wp-block wp-last" role="status"><div class="wp-row"><strong>Simulation #${f.runs}</strong>${path(last.folder)}</div>
          <div class="wp-command"><span>$</span> ${last.command}</div><code>${last.output}</code></div>`:''}
        <div class="wp-block wp-current">
          <div class="wp-row"><div class="wp-path">Current &nbsp; ${path(folder)}</div>
            ${ux?`<button data-alternate aria-expanded="${!!compare}">${compare?labels.undo:labels.action}</button>`:''}</div>
          ${compare?`<div class="wp-diff">
            <strong>${f.atlas?'Same directory':'Directory changed'}</strong>
            <div>History ${path('atlas')}</div><div>Current ${path(folder)}</div>
            <button data-switch ${f.missing?'disabled':''}>${f.atlas?'Use Shore':'Use Atlas'}</button>
          </div>`:''}
          ${f.missing?`<p role="alert">Atlas is unavailable. The saved command can still be edited in Shore.</p>`:''}
          ${ux&&step?`<div class="wp-scope"><strong>${f.atlas?'Using the history folder':'From Atlas → Run in Shore'}</strong>
            <span>The 24 passing tests belong to Atlas.</span></div>`:''}
          ${step?`<div class="wp-entry">
            <label for="wp-line">Editable prompt</label>
            <div class="wp-input"><span aria-hidden="true">$</span>
              <input id="wp-line" spellcheck="false" autocomplete="off" autocapitalize="off" aria-describedby="wp-help wp-error">
            </div>
            <small id="wp-help">Sample commands · npm test or npm run lint</small>
            <div id="wp-error" role="alert"></div>
            <div class="wp-row wp-controls">
              <button data-clear>Clear prompt</button>
              <button data-review class="wp-primary" ${review?'hidden':''}>Review command</button>
            </div>
            ${review?`<div class="wp-review"><strong>Review simulation</strong>
              <div class="wp-command">${path(review.folder)} $ ${review.command}</div>
              <div class="wp-row"><button data-cancel>Cancel review</button><button class="wp-primary" data-run>Run simulation</button></div>
            </div>`:''}
          </div>`:f.cleared!==undefined?'<button data-restore>Restore draft</button>':''}
          <div class="decision-note" role="status">${f.note||(step?(review?'Ready for review':'Awaiting review'):'Select a command from history.')}</div>
        </div>
      </div>
      <div class="wp-row wp-foot"><span>Simulated runs · ${f.runs||0}</span>
        <button data-missing>${f.missing?'Restore Atlas folder':'Simulate missing Atlas folder'}</button></div>
    </div></section>`
}

function bindCommandHistory(scene,state,draw) {
  const root = scene.querySelector('.wp-terminal')
  const q = s=>root.querySelector(s)
  const f = state.flow
  const editor = q('#wp-line')
  function show(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    if (target.tagName==='INPUT') target.setSelectionRange(target.value.length,target.value.length)
    target.scrollIntoView({block:'nearest'})
  }
  function review() {
    const command = editor.value.trim()
    if (!wpSamples.has(command)) {
      f.error = command?'Unsupported sample. Use npm test or npm run lint.':'Enter a sample command.'
      q('#wp-error').textContent = f.error
      editor.setAttribute('aria-invalid','true')
      editor.focus()
      return
    }
    f.review = {folder:wpFolder(f),command}
    f.note = ''
    show('[data-cancel]')
  }
  if (editor) {
    editor.value = f.draft
    if (f.error) {
      q('#wp-error').textContent = f.error
      editor.setAttribute('aria-invalid','true')
    }
    editor.oninput = ()=>{
      f.draft = editor.value
      f.review = null
      f.note = 'Awaiting review'
      q('.wp-review')?.remove()
      q('[data-review]').hidden = false
      q('.decision-note').textContent = f.note
      f.error = ''
      q('#wp-error').textContent = ''
      editor.removeAttribute('aria-invalid')
    }
  }
  root.onkeydown = e=>{
    if (e.isComposing||e.keyCode===229||e.repeat) return
    if (e.key==='Enter'&&e.target===editor) {
      e.preventDefault()
      review()
    }
    if (e.key==='Escape'&&(f.review||(state.ux&&state.alternate))) {
      e.preventDefault()
      q(f.review?'[data-cancel]':'[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return show('[data-alternate]')
    }
    if ('switch' in d||'missing' in d) {
      if ('switch' in d) f.atlas = !f.atlas
      else {
        f.missing = !f.missing
        if (f.missing) f.atlas = false
      }
      f.note = f.review?'Review cleared. Verify the current folder.':''
      f.review = null
      return show('switch' in d?'[data-switch]':'[data-missing]')
    }
    if ('review' in d) return review()
    if ('run' in d) {
      const plan = f.review
      if (!plan||plan.folder!==wpFolder(f)||plan.command!==editor.value.trim()) return
      f.last = {...plan,output:wpSamples.get(plan.command)[plan.folder]}
      f.runs = (f.runs||0)+1
      f.note = 'Simulation complete. Review again to repeat.'
      f.review = null
      return show('#wp-line')
    }
    f.review = null
    if ('clear' in d) {
      f.cleared = f.draft
      state.step = 0
      f.note = 'Prompt cleared. Draft available.'
      return show('[data-restore]')
    }
    if ('recall' in d||'restore' in d) {
      if ('recall' in d) f.error = ''
      state.step = 1
      f.draft = 'restore' in d?f.cleared:'npm test'
      delete f.cleared
    }
    f.note = 'Awaiting review'
    show('#wp-line')
  }
}
