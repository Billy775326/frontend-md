const rcCommands = [
  {id:'calendar',name:'Calendar',label:'Open calendar',type:'Application',detail:'Friday · 09:30 Stand-up',icon:'M5 7h22v20H5z M5 13h22 M11 4v6 M21 4v6 M11 19h4v3h-4z'},
  {id:'calculator',name:'Calculator',label:'Open calculator',type:'Application',detail:'Local arithmetic',icon:'M6 3h20v26H6z M11 9h10 M11 16h1m8 0h1m-10 6h1m8 0h1'},
  {id:'remove',name:'Remove calendar shortcut',label:'Review removal',type:'Personal shortcut',detail:'Remove “cal” from personal shortcuts',icon:'M5 9h22 M9 9l2 18h10l2-18 M12 9V5h8v4 M16 14v8'},
]
const rcEscape = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function rcMatches(flow) {
  const q = flow.query.trim().toLowerCase()
  return rcCommands.filter(c=>!(flow.removed&&c.id==='remove')&&c.name.toLowerCase().includes(q))
}
function rcCalculate(expression) {
  const parts = expression.trim().match(/^(-?\d+(?:\.\d+)?)\s*([+*/-])\s*(-?\d+(?:\.\d+)?)$/)
  if (!parts) return 'Use two numbers and +, -, * or /.'
  const a = Number(parts[1]), b = Number(parts[3]), op = parts[2]
  if (op==='/'&&b===0) return 'Choose a nonzero divisor.'
  const result = op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:a/b
  return Number.isFinite(result)?'= '+Number(result.toPrecision(12)):'Use smaller numbers.'
}
function rcResults(state,labels) {
  const {flow:f,ux} = state
  const matches = rcMatches(f)
  const active = matches.find(item=>item.id===f.active)
  return `<div id="rc-list" role="listbox" aria-label="Matching commands">
    ${matches.map(c=>`<button type="button" role="option" id="rc-${c.id}" data-match="${c.id}" tabindex="-1" aria-selected="${c===active}">
      <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${c.icon}"/></svg>
      <span>${c.name}</span><small>${c.type}</small></button>`).join('')}
  </div>
  ${!matches.length?'<p class="rc-empty" role="status">No matching commands. Clear the search to start again.</p>':''}
  ${ux&&active?`<div class="rc-hint decision-note" role="status"><strong>${active.name}</strong><span>${active.detail}</span></div>`:''}
  <div class="rc-actions">
    ${ux&&matches.some(m=>m.id==='calculator')?`<button data-alternate>${labels.action}</button>`:''}
    ${active?`<div><kbd aria-hidden="true">↵</kbd><button data-run class="rc-primary">${active.label}</button></div>`:''}
  </div>`
}
function launcher(state,labels) {
  const {flow:f,ux,step} = state
  f.query ??= 'cal'
  f.active ??= rcMatches(f)[0]?.id
  f.math ??= '12 + 24'
  f.launches ??= 0
  f.labels = labels
  const preview = state.alternate&&ux
  const calc = preview||step===2
  const current = preview?'Calculator · Local':step===1?'Calendar opened':'Calculator opened'
  const form = `<div class="rc-search"><span aria-hidden="true">⌕</span>
    <input id="rc-input" role="combobox" aria-label="Search commands" autocomplete="off" spellcheck="false"
      aria-expanded="true" aria-controls="rc-list" ${f.active?'aria-activedescendant="rc-'+f.active+'"':''}
      placeholder="Search commands" value="${rcEscape(f.query)}">
    <button data-clear aria-label="Clear search">×</button></div>
    <div class="rc-results">${rcResults(state,labels)}</div>`
  const result = `<div class="rc-content">
    <h3 tabindex="-1">${current}</h3>
    ${calc?`<label for="rc-math">Expression</label>
      <input id="rc-math" value="${rcEscape(f.math)}" autocomplete="off" spellcheck="false">
      <output for="rc-math" aria-live="polite">${rcCalculate(f.math)}</output>`:
      '<div class="rc-event"><b>Friday</b><span>09:30 Stand-up</span></div>'}
    ${ux?`<div class="rc-hint decision-note"><strong>${preview?'Preview only':'Launched from “'+rcEscape(f.query||'All commands')+'”'}</strong>
      <span>${preview?(step?'Calendar remains open.':'No application opened.'):f.launches+(f.launches===1?' launch':' launches')+' · Last opened '+rcCommands[step-1]?.name}</span></div>`:''}
    <div class="rc-actions">
      ${preview?`<button data-alternate>${step?'Back to calendar':labels.undo}</button>`:'<button data-return>Return to commands</button>'}
      ${ux&&step===1&&!preview&&rcMatches(f).some(c=>c.id==='calculator')?'<button data-peek>Preview calculator</button>':''}
    </div></div>`
  return `<div class="work rc-launcher">
    <div class="brandbar"><strong><svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="#ff5757"><path d="M2 13L13 2h5L2 18zM4 21L21 4l4 4L8 25zM12 28L28 12v5L17 28z"/></svg>Raycast</strong><span>Personal workspace</span><button data-view="info">Command details</button></div>
    <div class="rc-center"><h2>Quick actions</h2>
      <div class="rc-panel">${step||preview?result:form}</div>
      ${f.removed?`<div class="rc-restored" role="status">Personal shortcut “cal” removed.<button data-undo>Undo removal</button></div>`:''}
      <p class="rc-foot">${step||preview?'Esc to return':'↑ ↓ to choose · Enter to run'}<span>Local simulation</span></p>
    </div>
    <dialog class="rc-confirm" aria-labelledby="rc-question">
      <h3 id="rc-question">Remove the “cal” shortcut?</h3><p>Only the personal shortcut will be removed. Calendar and its events stay intact.</p>
      <div class="rc-actions"><button data-cancel autofocus>Cancel</button><button data-confirm>Remove shortcut</button></div>
    </dialog>
  </div>`
}
function bindLauncher(scene,state,draw) {
  const root = scene.querySelector('.rc-launcher')
  const f = state.flow
  const search = root.querySelector('#rc-input')
  const math = root.querySelector('#rc-math')
  const dialog = root.querySelector('dialog')
  function show(selector) {
    draw()
    const focus = scene.querySelector(selector)
    focus.focus({preventScroll:true})
    focus.scrollIntoView({block:'nearest'})
  }
  function update() {
    const matches = rcMatches(f)
    if (!matches.some(c=>c.id===f.active)) f.active = matches[0]?.id
    root.querySelector('.rc-results').innerHTML = rcResults(state,f.labels)
    if (f.active) search.setAttribute('aria-activedescendant','rc-'+f.active)
    else search.removeAttribute('aria-activedescendant')
    search.focus({preventScroll:true})
  }
  function run() {
    if (!rcMatches(f).some(c=>c.id===f.active)) return
    if (f.active==='remove') return dialog.showModal()
    state.step = f.active==='calendar'?1:2
    state.alternate = false
    f.launches++
    show('.rc-content h3')
  }
  if (search) {
    search.focus({preventScroll:true})
    search.oninput = ()=>{
      f.query = search.value
      f.active = rcMatches(f)[0]?.id
      update()
    }
  }
  if (math) math.oninput = ()=>{
    f.math = math.value
    root.querySelector('output').textContent = rcCalculate(f.math)
  }
  dialog.oncancel = event=>{
    event.preventDefault()
    dialog.close()
    search.focus()
  }
  root.onkeydown = event=>{
    if (event.isComposing||event.keyCode===229||dialog.open) return
    if (event.key==='Escape') {
      const back = root.querySelector('[data-return],.rc-content [data-alternate]')
      if (back) {event.preventDefault();back.click()}
      else if (f.query) {event.preventDefault();root.querySelector('[data-clear]').click()}
    }
    if (event.target!==search) return
    if (event.key==='Enter') {
      event.preventDefault()
      if (!event.repeat) run()
    } else if (['ArrowUp','ArrowDown'].includes(event.key)) {
      event.preventDefault()
      const list = rcMatches(f)
      if (!list.length) return
      const i = list.findIndex(c=>c.id===f.active)
      f.active = list[(i+(event.key==='ArrowDown'?1:-1)+list.length)%list.length].id
      update()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('match' in d) {f.active=d.match;update()}
    else if ('clear' in d) {search.value='';search.oninput()}
    else if ('run' in d) run()
    else if ('alternate' in d || 'peek' in d) {
      state.alternate = !state.alternate
      show(state.alternate?'[data-alternate]':state.step?'[data-peek]':'#rc-input')
    } else if ('return' in d) {
      state.step = 0
      show('#rc-input')
    } else if ('cancel' in d) {
      dialog.close()
      search.focus()
    } else if ('confirm' in d) {
      dialog.close()
      f.removed = true
      f.active = rcMatches(f)[0]?.id
      show('#rc-input')
    } else if ('undo' in d) {
      f.removed = false
      show(search?'#rc-input':'.rc-content h3')
    }
  }
}
