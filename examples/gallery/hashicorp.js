const planChanges = {
  Staging:[
    ['Add','subnet.preview','Absent','10.8.2.0/24'],
    ['Edit','route.private','Gateway A','Gateway B'],
    ['Delete','cache.legacy','2 GiB','Absent'],
  ],
  Sandbox:[
    ['Edit','cache.legacy','1 GiB','2 GiB'],
    ['Add','subnet.preview','Absent','10.9.4.0/24'],
  ],
}
function infrastructurePlan(state,labels) {
  const {flow:f,ux,step} = state
  f.environment ??= 'Staging'
  f.number ??= 18
  const plan = f.environment+' / Plan '+f.number
  const items = planChanges[f.environment]
  const removals = items.filter(([op])=>op==='Delete')
  const visible = step?removals:items
  const counts = ['Add','Edit','Delete'].map(name=>items.filter(([op])=>op===name).length)
  const review = ux&&state.alternate
  const available = !f.stale && removals.length
  function row([operation,name,before,after]) {
    const symbol = {Add:'+',Edit:'~',Delete:'−'}[operation]
    return `<div class="hc-line" data-change="${operation}">
      <strong>${symbol} ${operation}</strong><code>${name}</code>
      <span><small>Current</small>${before}</span><span><small>Planned</small>${after}</span>
    </div>`
  }
  return `<section class="work hc-plan">
    <div class="brandbar"><strong><svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true"><path stroke="white" fill="none" stroke-width="2.5" d="M2 21V9L13 2l11 7v12l-11 7ZM9 9v12M17 9v12M9 15h8"/></svg>HashiCorp</strong><button data-view="info">Workspace</button></div>
    <div class="hc-title">
      <small><svg width="20" height="22" viewBox="0 0 20 22" fill="#ad7af0" aria-hidden="true"><path d="M0 0l6 3v7l-6-3zm7 3l6 3v7l-6-3zm7 3l6-3v7l-6 3zm-7 5l6 3v7l-6-3z"/></svg>Terraform</small>
      <h2>Infrastructure plan</h2>
      <div class="hc-env" role="group" aria-label="Workspace">${Object.keys(planChanges).map(env=>`<button data-env="${env}" aria-pressed="${env===f.environment}">${env}</button>`).join('')}</div>
    </div>
    <div class="hc-body">
      <div class="hc-summary" role="status">
        <strong>${plan}</strong>
        ${f.stale?'<span>Out of date</span>':`<span>${items.length} changes · ${counts[2]} to delete</span>
          ${ux?`<div class="hc-counts"><span>+ ${counts[0]} add</span><span>~ ${counts[1]} edit</span><span>− ${counts[2]} delete</span></div>`:''}`}
      </div>
      ${f.stale?`<div class="hc-stale" role="alert"><h3>Plan expired</h3>
        <p>The workspace changed. Generate a new plan and check its resources again.</p>
        <button class="hc-primary" data-refresh>Generate new plan</button></div>`:
      `<div class="hc-tools">
        <b role="status">${step?"Removals · ":""}${visible.length} of ${items.length} changes</b>
        <button data-filter>${step?'All changes':'Removals only'}</button>
        ${ux?`<button class="hc-primary" data-alternate aria-expanded="${review}" ${available?'':'disabled'}>${available?review?labels.undo:labels.action:'No removal to review'}</button>`:''}
      </div>
      ${review?`<div class="hc-review">
        <h3>Delete · ${removals[0][1]}</h3>
        <span>${plan} · ${counts[0]} add · ${counts[1]} edit · ${counts[2]} delete</span>
        <p>The cache and its stored entries would be removed. The plan has not been applied.</p>
        <button data-mark>${f.marked?'Undo review mark':'Mark removal reviewed'}</button>
      </div>`:''}
      ${visible.length?`<div class="hc-list">
        <div class="hc-line hc-labels"><span>Action</span><span>Resource</span><span>Current</span><span>Planned</span></div>
        ${visible.map(row).join('')}
      </div>`:'<div class="hc-empty">No resources would be deleted. Select All changes to inspect edits and additions.</div>'}
      ${ux?`<div class="decision-note" role="status">${f.marked?'Reviewed · '+plan+' · cache.legacy':available?'Removal not reviewed':'No pending removals'} · Nothing applied</div>`:''}`}
      <div class="hc-local">Local preview · No infrastructure connection
        ${f.stale?'':'<button data-expire>Simulate workspace change</button>'}
      </div>
    </div>
  </section>`
}
function bindInfrastructurePlan(scene,state,draw) {
  const root = scene.querySelector('.hc-plan')
  const f = state.flow
  const header = document.querySelector('body > header')
  function alignSummary() {
    const offset = header && getComputedStyle(header).position==='sticky'?header.offsetHeight:0
    root.style.setProperty('--hc-top',offset+'px')
    root.style.setProperty('--hc-scroll',offset+root.querySelector('.hc-summary').offsetHeight+12+'px')
  }
  const observer = new ResizeObserver(alignSummary)
  if (header) observer.observe(header)
  observer.observe(root.querySelector('.hc-summary'))
  alignSummary()
  function update(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function invalidate(stale) {
    f.marked = false
    state.step = 0
    state.alternate = false
    f.stale = stale
    if (!stale) f.number++
  }
  root.onkeydown = e=>{
    if (e.key==='Escape'&&!e.isComposing&&state.ux&&state.alternate) {
      e.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('env' in d) {
      if (d.env===f.environment) return
      f.environment = d.env
      invalidate(false)
      return update('[data-env="'+d.env+'"]')
    }
    if ('filter' in d) {
      state.step = state.step?0:1
      return update('[data-filter]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return update('[data-alternate]')
    }
    if ('mark' in d) {
      f.marked = !f.marked
      return update('[data-mark]')
    }
    if ('expire' in d) {
      invalidate(true)
      return update('[data-refresh]')
    }
    if ('refresh' in d) {
      invalidate(false)
      update('[data-filter]')
    }
  }
  return ()=>observer.disconnect()
}
