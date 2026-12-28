function incidentQueue(state,labels) {
  const {flow:f,ux} = state
  const compare = ux&&state.alternate
  const metric = state.step?'users':'events'
  const issues = {
    login:{name:'Login',code:'WEB-24',events:420,users:6,event:'E01',title:'Session expired',stack:'auth.ts:87   refreshSession\nlogin.ts:41  onSubmit'},
    upload:{name:'Upload',code:'WEB-31',events:53,users:42,event:'E12',title:'Upload failed',stack:'upload.ts:65  sendFile\nform.ts:28    onSubmit'},
    timeout:{name:'Timeout',code:'WEB-32',events:32,users:27,event:'E12',title:'Upload timed out',stack:'upload.ts:65  sendFile\nform.ts:28    onSubmit'},
    format:{name:'Format',code:'WEB-33',events:21,users:16,event:'E28',title:'Unsupported format',stack:'type.ts:20  parseFile\nform.ts:25  onSubmit'},
    search:{name:'Search',code:'WEB-15',events:74,users:19,event:'E07',title:'No search index',stack:'search.ts:38  findItems\nbox.ts:17     onInput'},
  }
  f.selected ??= 'login'
  const ids = [...(f.refreshed?[]:['login']),'search',...(f.split?['timeout','format']:['upload'])]
  ids.sort((a,b)=>issues[b][metric]-issues[a][metric])
  const selected = issues[f.selected]
  const needsEvent = f.split&&f.selected==='upload'
  const historical = f.refreshed&&f.selected==='login'||!f.split&&['timeout','format'].includes(f.selected)
  const leader = key=>issues[ids.reduce((a,b)=>issues[a][key]>issues[b][key]?a:b)]
  const topEvents = leader('events')
  const topUsers = leader('users')
  function value(issue,key) {
    return `<div class="se-total"><span>${issue[key]} ${key}</span>${ux?`<div class="se-meter" aria-hidden="true"><i style="width:${issue[key]/leader(key)[key]*100}%"></i></div>`:''}</div>`
  }
  function row(id) {
    const item = issues[id]
    return `<li class="se-row" data-active="${id===f.selected}">
      <button data-issue="${id}" aria-pressed="${id===f.selected}">${item.name}<small>${item.code}${f.split&&['format','timeout'].includes(id)?' · '+item.event:''}</small></button>
      ${value(item,'events')}${value(item,'users')}
    </li>`
  }
  function detail() {
    if (needsEvent) return `<div class="se-split">
      <h3>Upload split into two issues</h3>
      <p>Choose a sample event to open its stack.</p>
      <div class="se-buttons">${['timeout','format'].map(id=>`<button data-event="${id}">${issues[id].event} · ${issues[id].name}</button>`).join('')}</div>
    </div>`
    return `<div class="se-stack">
      <div><span>${historical?'Historical stack · outside this snapshot':'Selected issue · '+selected.code}</span>
      <h3>${selected.name} / ${selected.title}</h3></div>
      <pre>Event ${selected.event}\n${selected.stack}</pre>
    </div>`
  }
  return `<section class="work se-night">
    <div class="brandbar"><strong>SENTRY</strong><span>Production / Web</span><button data-view="info">Tracking window</button></div>
    <div class="se-shell">
      <div class="se-heading">
        <div><small>PRODUCTION · LAST 24 HOURS</small><h2>Error triage</h2></div>
        <svg width="104" height="90" viewBox="0 0 104 90" aria-hidden="true" fill="#c2ef4e" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" stroke="#150f23">
          <g transform="rotate(12 52 45)"><path d="M20 27 8 22 9 37l-6 7 10 7-3 19 17-3 6 14 13-7 20 7 9-12 17-1-2-13 10-9-11-12 5-14-19 4L65 8 51 20 35 7 30 22Z" stroke="#fff" stroke-width="6"/>
          <ellipse cx="39" cy="39" rx="13" ry="16" fill="#fff"/><ellipse cx="65" cy="39" rx="13" ry="16" fill="#fff"/>
          <path d="M34 38v6m27-6v6m-20 16q12 11 23-1" fill="none" stroke-width="6"/></g>
        </svg>
      </div>
      <div class="se-board">
        <div class="se-tools"><b role="status">${state.step?'Most users first':'Most events first'}</b>
          <div class="se-buttons"><button data-sort>${state.step?'Sort by events':'Sort by users'}</button>
          ${ux?`<button data-alternate aria-expanded="${compare}">${compare?labels.undo:labels.action}</button>`:''}</div>
        </div>
        ${compare?`<div class="se-impact"><div>Most frequent<b>${topEvents.name} · ${topEvents.events} events</b></div>
          <div>Widest reach<b>${topUsers.name} · ${topUsers.users} users</b></div></div>`:''}
        <div class="se-row se-labels"><span>Issue</span><span>Events</span><span>Users</span></div>
        <ol aria-label="Issues by ${metric}">${ids.map(row).join('')}</ol>
        ${ux?`<p class="se-scale">Each bar compares issues within its column. ${f.split?'The two upload groups share one user.':'A user counts once per issue.'}</p>`:''}
      </div>
      <section class="se-detail" aria-label="Event details" aria-live="polite">${detail()}</section>
      <div class="se-tools se-footer"><span>Sample snapshots</span><div class="se-buttons">
        <button data-refresh>${f.refreshed?'Restore Login':'Refresh without Login'}</button>
        <button data-split>${f.split?'Merge Upload':'Split Upload'}</button>
      </div></div>
    </div>
  </section>`
}

function bindIncidentQueue(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.se-night')
  root.onkeydown = e=>{
    if (e.key==='Escape'&&state.ux&&state.alternate&&!e.isComposing) {
      e.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    let control
    if ('sort' in d) {
      state.step = state.step?0:1
      control = '[data-sort]'
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      control = '[data-alternate]'
    } else if ('refresh' in d) {
      f.refreshed = !f.refreshed
      control = '[data-refresh]'
    } else if ('split' in d) {
      f.split = !f.split
      control = f.split&&f.selected==='upload'?'[data-event]':'[data-split]'
    } else {
      f.selected = d.issue||d.event
      control = '[data-issue="'+f.selected+'"]'
    }
    draw()
    const target = scene.querySelector(control)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
}
