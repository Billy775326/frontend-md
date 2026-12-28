function relationExplorer(state,labels) {
  const {flow:f,ux} = state
  const users = [
    {id:24,name:'Billy',team:'Support',manager:117},
    {id:117,name:'Kai',team:'Operations',manager:302},
    {id:302,name:'Morgan',team:'Logistics',manager:541},
    {id:541,name:'Kai',team:'Regional planning',manager:117},
  ]
  const byId = id=>users.find(user=>user.id===id)
  const path = f.path??=[users[0].manager]
  const depth = path.length
  const current = byId(path.at(-1))
  const manager = byId(current.manager)
  const revisit = path.indexOf(current.manager)
  const namesake = path.map(byId).find(row=>row.name===manager.name&&row.id!==manager.id)
  const reports = users.filter(row=>row.manager===current.id)
  const identity = row=>row.name+' #'+row.id
  const trace = ux&&state.alternate
  const query = 'user'+'<wbr>.manager'.repeat(depth)
  const summary = revisit>=0?'Cycle detected':f.missing?'Record unavailable':'Related record'
  function fields(row) {
    return `<dl><div><dt>id</dt><dd>${row.id}</dd></div>
      <div><dt>team</dt><dd>${row.team}</dd></div>
      <div><dt>managerId</dt><dd>${row.manager}</dd></div></dl>`
  }
  return `<section class="work pr-canvas">
    <div class="brandbar"><strong><svg width="24" height="28" viewBox="0 0 24 28" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M13 0 24 23 7 28 0 20ZM13 5 9 25l12-4Z"/></svg>Prisma</strong><span>Directory / Models</span><button data-view="info">Model fields</button></div>
    <div class="pr-page">
      <div class="pr-title"><div><span class="pr-source">User · Billy #24</span><h2>Model relations</h2></div>
        ${ux?`<button data-alternate aria-expanded="${trace}">${trace?labels.undo:labels.action}</button>`:''}
      </div>
      <div class="pr-query">
        <pre>${query}</pre>
        ${ux?`<b>Depth ${depth} / ${identity(current)}</b>`:''}
      </div>
      ${trace?`<ol class="pr-path" aria-label="Manager path">${path.map((id,i)=>{
        const text = 'Depth '+(i+1)+' · '+identity(byId(id))
        return '<li>'+(i===depth-1?`<span aria-current="step">${text}</span>`:`<button data-depth="${i}">${text}</button>`)+'</li>'
      }).join('')}</ol>`:''}
      <div class="pr-graph">
        <section class="pr-card">
          <div class="pr-cap">User <span>Current record</span></div>
          <div class="pr-details">
            <h3 tabindex="-1" data-current>${identity(current)}</h3>${fields(current)}
            <button data-reports aria-expanded="${!!f.reports}">${f.reports?'Hide reports':'Direct reports ('+reports.length+')'}</button>
            ${f.reports?`<ul>${reports.map(user=>`<li>${identity(user)} · ${user.team}</li>`).join('')}</ul>`:''}
          </div>
        </section>
        <div class="pr-edge"><code>manager</code><svg aria-hidden="true" width="80" height="20" viewBox="0 0 80 20"><path d="M2 10H78M69 2l9 8-9 8" stroke="#646567" stroke-width="1.5" fill="none"/><circle cx="3" cy="10" r="3" fill="#006772"/></svg></div>
        <section class="pr-card" data-state="${revisit>=0?'cycle':f.missing?'missing':'found'}">
          <div class="pr-cap">User <span>${summary}</span></div>
          <div class="pr-details">
            ${f.missing?`<h3>User #${current.manager}</h3><p role="alert">No record returned for managerId ${current.manager}. Still viewing ${identity(current)}.</p>
              <button class="pr-primary" data-recover>Restore record</button>`:
              `<h3>${identity(manager)}</h3>${fields(manager)}
              ${revisit>=0?`<p role="status">Already visited ${identity(manager)}${ux?' at depth '+(revisit+1):''}. The path stops here.</p>
              <button class="pr-primary" data-revisit="${revisit}">Return to ${identity(manager)}</button>`:
              `${ux&&namesake?`<p class="pr-warning">Two people named ${manager.name} · #${namesake.id} and #${manager.id}</p>`:''}<button class="pr-primary" data-follow="${current.manager}">Follow manager</button>`}`}
          </div>
        </section>
      </div>
      <div class="pr-foot">
        ${depth>1?`<button data-back>Back to ${byId(path.at(-2)).name}</button>`:''}
        ${revisit<0&&!f.missing?'<button data-missing>Simulate missing record</button>':''}
      </div>
    </div>
  </section>`
}

function bindRelationExplorer(scene,state,draw) {
  const root = scene.querySelector('.pr-canvas')
  const f = state.flow
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.key!=='Escape'||e.isComposing) return
    const control = f.reports?'[data-reports]':state.ux&&state.alternate?'[data-alternate]':null
    if (control) {
      e.preventDefault()
      root.querySelector(control).click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('reports' in d) {
      f.reports = !f.reports
      return render('[data-reports]')
    }
    if ('missing' in d||'recover' in d) {
      f.missing = 'missing' in d
      return render(f.missing?'[data-recover]':'[data-follow]')
    }
    if ('follow' in d) f.path.push(Number(d.follow))
    else if ('back' in d) f.path.pop()
    else if ('depth' in d) f.path.length = Number(d.depth)+1
    else if ('revisit' in d) f.path.length = Number(d.revisit)+1
    state.step = f.path.length-1
    f.missing = f.reports = false
    render('[data-current]')
  }
}
