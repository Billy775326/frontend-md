// The lesson accepts two literal types. No learner input runs as JavaScript.
function svLiteral(key,raw) {
  const text = raw.trim()
  if (key==='count') return /^(0|[1-9]\d{0,2})$/.test(text)
    ? {value:Number(text)} : {error:'Enter a whole number from 0 to 999, without leading zeros.'}
  const error = 'Enter text between double quotes, for example "Hello".'
  if (!text.startsWith('"')) return {error}
  try {
    const value = JSON.parse(text)
    return value.trim()?{value}:{error:'Write a greeting inside the quotes.'}
  } catch {
    return {error}
  }
}

function liveLesson(state,labels) {
  const {flow:f,ux,step} = state
  f.count ??= {raw:'7',clicks:0}
  f.greeting ??= {raw:'"Hello, Billy"'}
  const preview = ux&&state.alternate
  function example(key,filename,description,action) {
    const counter = key==='count'
    const starter = counter?!!step:preview
    return `<div class="sv-example" data-cell="${key}">
      <div class="sv-pane">
        <div class="sv-bar"><span>${filename}</span><span>${starter?'Starter':'Your code'}</span></div>
        <div class="sv-code">
          <label for="sv-${key}">let ${key} = $state(</label>
          <input type="text" id="sv-${key}" aria-label="${counter?'Counter initial value':'Greeting string'}" autocomplete="off"
            spellcheck="false" autocapitalize="off" aria-describedby="sv-${key}-help sv-${key}-error" ${starter?'readonly':''}>
          <span>);</span>
          <code>${description}</code>
        </div>
        <span class="sv-help" id="sv-${key}-help">${starter?'Starter code · Read only':counter?'Integer · 0 to 999':'String · Use double quotes'}</span>
        <div id="sv-${key}-error" role="alert"></div>
        ${ux?'<button data-repair hidden>Use last valid value</button>':''}
      </div>
      <div class="sv-pane">
        <div class="sv-bar">Result</div>
        <div class="sv-result">
          <output for="sv-${key}"></output>
          ${counter?'<button data-add>Add one</button>':''}
        </div>
      </div>
      <div class="sv-actions">
        ${action}
        ${ux?`<span class="decision-note" role="status"></span>`:''}
      </div>
    </div>`
  }
  return `<div class="work sv-lesson">
    <div class="brandbar">
      <strong><svg width="29" height="35" viewBox="0 0 32 38" aria-hidden="true"><g transform="rotate(-29 16 19)" fill="none" stroke-width="6" stroke="#ff3e00"><rect x="4" y="3" width="24" height="18" rx="9"/><rect x="4" y="17" width="24" height="18" rx="9"/></g></svg>Svelte</strong>
      <span>Tutorial &nbsp; / &nbsp; Reactivity</span><button data-view="info">Lesson plan</button>
    </div>
    <div class="sv-page">
      <div class="sv-lead"><span>01 &nbsp; / &nbsp; BASIC SVELTE</span><h2>A lesson in state</h2>
        <p>The <code>$state</code> rune makes a value reactive. Change a starting value below and watch its result update.</p>
      </div>
      <h3>Counting clicks</h3>
      <p>Set the initial count, then click <strong>Add one</strong>. Each click changes the running count while the code keeps its starting value.</p>
      ${example('count','Counter.svelte','onclick={() => count++}',`<button data-reset data-to="${step?0:1}">${step?'Restore local edits':'Reset counter'}</button>`)}
      <h3>A greeting of your own</h3>
      <p>Replace the string with a greeting. The braces in the paragraph display its value.</p>
      ${example('greeting','Greeting.svelte','&lt;p&gt;{greeting}&lt;/p&gt;',ux?`<button data-alternate>${preview?labels.undo:labels.action}</button>`:'<span>Edit the quoted text to try another greeting.</span>')}
      <p class="sv-foot">Local exercise · Only the two literals are editable. Reload to start over.</p>
    </div></div>`
}

function bindLesson(scene,state,draw) {
  const root = scene.querySelector('.sv-lesson')
  const f = state.flow
  const preview = state.ux&&state.alternate
  const starter = !!state.step
  for (const cell of root.querySelectorAll('[data-cell]')) {
    const key = cell.dataset.cell
    const count = key==='count'
    const editor = cell.querySelector('input')
    const output = cell.querySelector('output')
    const error = cell.querySelector('[role=alert]')
    const note = cell.querySelector('[role=status]')
    const repair = cell.querySelector('[data-repair]')
    const add = cell.querySelector('[data-add]')
    const draft = f[key]
    editor.value = editor.readOnly?(count?'0':'"Good morning"'):draft.raw
    function paint() {
      const result = svLiteral(key,editor.value)
      editor.setAttribute('aria-invalid',String(!!result.error))
      error.textContent = result.error||''
      if (repair) repair.hidden = !result.error
      if (add) add.disabled = !!result.error
      if (result.error) output.textContent = 'Preview paused'
      else if (count) output.textContent = 'Count · '+(result.value+(starter?f.starterClicks:draft.clicks))
      else output.textContent = (preview?'Starter · ':'')+result.value
      if (!note) return
      const saved = svLiteral(key,draft.raw)
      if (count&&starter) note.textContent = saved.error?'Your invalid counter draft is kept.':
        'Your counter is kept at '+(saved.value+draft.clicks)+' · Greeting unchanged'
      else if (!count&&preview) note.textContent = saved.error?'Your original text and error are kept.':'Your draft · '+saved.value
      else note.textContent = count?'Reset affects this counter only.':'Preview keeps your text and running count.'
    }
    function edit(event) {
      if (editor.readOnly||event.isComposing) return
      if (!svLiteral(key,draft.raw).error) draft.previous = {raw:draft.raw,clicks:draft.clicks}
      draft.raw = editor.value
      if (count) draft.clicks = 0
      paint()
    }
    editor.oninput = editor.oncompositionend = edit
    if (repair) repair.onclick = event=>{
      event.stopPropagation()
      Object.assign(draft,draft.previous)
      editor.value = draft.raw
      paint()
      editor.focus()
      editor.select()
    }
    if (add) add.onclick = e=>{
      e.stopPropagation()
      if (starter) f.starterClicks++
      else draft.clicks++
      paint()
    }
    paint()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const counter = button.hasAttribute('data-reset')
    if (counter) {
      state.step = starter?0:1
      f.starterClicks = 0
    } else state.alternate = !state.alternate
    draw()
    const target = scene.querySelector(counter?'[data-reset]':'[data-alternate]')
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.isComposing||e.key!=='Escape'||!preview) return
    if (e.target.closest('[data-cell="greeting"]')) {
      e.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
}
