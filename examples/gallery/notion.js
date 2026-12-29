function handbookOutline(state,labels) {
  const {flow:f,ux} = state
  f.tasks ??= [
    {name:'Checklist',note:'Review accessibility and confirm the mobile layout.',done:true},
    {name:'Rollout dates',note:'May 5 · Team preview\nMay 12 · Public rollout',done:false},
  ]
  const nested = !!state.step
  const preview = ux&&state.alternate
  const tree = `<li class="nt-launch">
    <div class="nt-heading">
      <button data-fold="launch" aria-expanded="${!f.launch}" aria-label="${f.launch?'Expand':'Collapse'} Launch"></button>
      <h3 tabindex="-1" data-title>Launch</h3>
      <span>${f.tasks.filter(item=>item.done).length} / 2 done</span>
    </div>
    <div class="nt-tools">
      ${ux?`<button data-alternate aria-expanded="${preview}">${preview?labels.undo:labels.action}</button>`:''}
      <button class="nt-move" data-move ${f.locked?'disabled':''}>${nested?'Undo indent':'Indent launch'}</button>
    </div>
    ${preview?`<div class="nt-proposal">
      <b>${nested?'Applied':'Proposed'} · Planning / Launch</b>
      <ol>${f.tasks.map(t=>`<li>${t.name} · ${t.done?'Done':'Open'}</li>`).join('')}</ol>
      <p>Both notes move with Launch. Use Ctrl or ⌘ with ] to indent and [ to undo.</p>
    </div>`:''}
    <p class="decision-note" role="status">${nested?'Nested under planning · Launch is level 2':'Two top-level sections · Launch is level 1'}</p>
    ${f.launch?'':`<ol class="nt-notes">${f.tasks.map((task,i)=>`
      <li>
        <label><input type="checkbox" data-check="${i}" ${task.done?'checked':''}>${task.name}</label>
        <textarea aria-label="${task.name} note" data-note="${i}" maxlength="500" rows="2"></textarea>
      </li>`).join('')}</ol>`}
  </li>`
  return `<section class="work nt-book">
    <div class="brandbar"><strong>Notion</strong><button data-view="info">Document outline</button></div>
    <div class="nt-intro">
      <div><span>Workspace / Guides</span><h2>Project handbook</h2></div>
      <svg viewBox="0 0 260 150" aria-hidden="true">
        <g stroke="#929dba" fill="none"><path d="M10 107Q51 20 140 78T250 25M5 119Q62 20 132 90T249 36M2 133Q47 39 130 102T245 45"/></g>
        <g transform="rotate(-12 90 60)"><path d="M41 16H144V91L120 118H41Z" fill="#f5d75e"/><path d="M120 118V90H144" fill="#dd5b00"/><path d="M61 44H109M61 61H121M61 78H92" stroke="#523410" stroke-width="5" stroke-linecap="round"/></g>
        <g transform="rotate(12 171 90)"><rect x="125" y="46" width="94" height="92" rx="3" fill="#d6b6f6"/><path d="M147 91l16 16 35-39" fill="none" stroke="#391c57" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>
        <circle cx="75" cy="17" r="8" fill="#ff64c8"/><circle cx="235" cy="112" r="8" fill="#2a9d99"/>
      </svg>
    </div>
    <div class="nt-paper">
      <div class="nt-owner"><span>Editorial team · Local document</span>
        <button data-lock aria-pressed="${!!f.locked}">${f.locked?'Unlock Planning':'Lock Planning'}</button>
      </div>
      ${f.locked?'<p class="nt-locked" role="alert">Planning is locked. Unlock it to change the hierarchy.</p>':''}
      <ol class="nt-outline">
        <li class="nt-planning">
          <div class="nt-heading">
            <button data-fold="planning" aria-expanded="${!f.planning}" aria-label="${f.planning?'Expand':'Collapse'} Planning"></button>
            <h3>Planning</h3><span>${nested?'1 section':'Schedule'}</span>
          </div>
          ${f.planning?'':`<p>Coordinate release dates with the editorial team.</p>
            ${nested?`<ol class="nt-children">${tree}</ol>`:''}`}
        </li>
        ${nested?'':tree}
      </ol>
    </div>
  </section>`
}

function bindHandbookOutline(scene,state,draw) {
  const f = state.flow
  const root = scene.querySelector('.nt-book')
  const el = css=>root.querySelector(css)
  for (const note of root.querySelectorAll('[data-note]')) {
    const task = f.tasks[Number(note.dataset.note)]
    note.value = task.note
    note.oninput = ()=>{task.note = note.value}
  }
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function move(nest) {
    // Only the root and Planning are eligible destinations for Launch.
    if (f.locked||state.step===nest) return
    state.step = nest
    f.planning = false
    if (state.ux) state.alternate = !!nest
    render('[data-title]')
  }
  root.onkeydown = event=>{
    if (event.isComposing||event.target.matches('textarea')) return
    if (event.key==='Escape'&&state.ux&&state.alternate&&el('[data-alternate]')) {
      event.preventDefault()
      el('[data-alternate]').click()
    }
    if (event.target.closest('.nt-launch')&&(event.metaKey||event.ctrlKey)&&['[',']'].includes(event.key)) {
      event.preventDefault()
      move(event.key===']'?1:0)
    }
  }
  root.onchange = event=>{
    const index = event.target.dataset.check
    if (index==null) return
    f.tasks[Number(index)].done = event.target.checked
    render('[data-check="'+index+'"]')
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('lock' in d) {
      f.locked = !f.locked
      return render('[data-lock]')
    }
    if ('fold' in d) {
      f[d.fold] = !f[d.fold]
      return render('[data-fold="'+d.fold+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('move' in d) move(state.step?0:1)
  }
}
