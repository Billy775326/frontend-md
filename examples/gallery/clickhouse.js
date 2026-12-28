const queryRuns = [
  {id:'q71',age:46,seconds:2.1,rows:31,sql:'SELECT region, uniqExact(user_id)\nFROM orders\nGROUP BY region'},
  {id:'q58',age:12,seconds:1.4,rows:24,sql:'SELECT product, sum(amount)\nFROM orders\nGROUP BY product'},
  {id:'q12',age:23,seconds:0.8,rows:48,sql:'SELECT countIf(status = 200)\nFROM requests'},
  {id:'q93',age:3,seconds:0.4,rows:98,sql:'SELECT sum(bytes)\nFROM requests'},
]
function queryResults(state) {
  const f = state.flow
  const metric = state.step ? 'rows' : 'seconds'
  return queryRuns.filter(q=>q.age<=f.minutes && q.id.includes(f.filter.toLowerCase().trim()))
    .sort((a,b)=>b[metric]-a[metric])
}
function queryActivity(state,labels) {
  const {flow:f,ux,step} = state
  f.minutes ??= 60
  f.id ??= 'q71'
  f.filter ??= ''
  const selected = queryRuns.find(q=>q.id===f.id)
  const runs = queryResults(state)
  const other = runs.filter(q=>q!==selected)
  const key = f.id==='q93'?'seconds':'rows'
  const peer = other.sort((a,b)=>b[key]-a[key])[0]
  const canCompare = !f.historical && peer
  const open = ux && canCompare && state.alternate
  const metric = step?'rows':'seconds'
  const format = (q,k)=>k==='rows'?q.rows+' M':q.seconds+' s'
  const title = step?'Rows scanned':'Elapsed time'
  const leader = runs[0]
  const summary = leader?format(leader,metric):'—'
  function cell(q,k) {
    const value = format(q,k)
    if (!ux) return '<span>'+value+'</span>'
    const max = Math.max(...runs.map(row=>row[k]))
    return `<span class="ch-meter">${value}<i aria-hidden="true" style="width:${q[k]/max*100}%"></i></span>`
  }
  function difference() {
    const rows = peer.rows-selected.rows
    const seconds = peer.seconds-selected.seconds
    return `<div id="ch-comparison" role="status">
      <strong>${peer.id} vs ${f.id}</strong>
      <span>${Math.abs(rows)} M ${rows>0?'more':'fewer'} rows</span>
      <span>${Math.abs(seconds).toFixed(1)} s ${seconds>0?'slower':'faster'}</span>
      ${[selected,peer].map(q=>`<div class="ch-bars">
        <b>${q.id}</b>${['rows','seconds'].map(k=>`<div>${format(q,k)} ${k==='rows'?'rows':'elapsed'}
        <i style="width:${100*q[k]/Math.max(selected[k],peer[k])}%"></i></div>`).join('')}
      </div>`).join('')}
    </div>`
  }
  return `<section class="work ch-log">
    <div class="brandbar"><strong><svg width="26" height="28" viewBox="0 0 26 28" aria-hidden="true"><path stroke="#faff69" stroke-width="3" d="M2 0v28M8 0v28M14 0v28M20 0v28M25 12v5"/></svg>ClickHouse</strong><button data-view="info">Query window</button></div>
    <div class="ch-body">
      <div class="ch-hero">
        <div><small>Sample cluster / Read queries</small><h2>Query activity</h2></div>
        <div class="ch-stat" role="status"><small>${title} · ${leader?leader.id:'No results'}</small><b>${summary}</b></div>
      </div>
      <div class="ch-tools">
        <div role="group" aria-label="Time window">${[60,15,1].map(n=>`<button data-window="${n}" aria-pressed="${n===f.minutes}">Last ${n} min</button>`).join('')}</div>
        <div class="ch-filter"><input type="text" data-filter placeholder="Filter by ID" aria-label="Filter by ID" maxlength="24" autocomplete="off"><button data-clear ${f.filter?'':'disabled'}>Clear</button></div>
        <button class="ch-sort" data-sort>Sort by ${step?'time':'rows'}</button>
      </div>
      <div class="ch-order"><b>${step?'Largest scan first':'Longest first'}</b><span role="status">${runs.length} ${runs.length===1?'query':'queries'}</span></div>
      <div class="ch-grid">
        <div class="ch-list" role="group" aria-label="Read queries">
          ${runs.map(q=>`<span hidden id="ch-data-${q.id}">${q.age} minutes ago, ${q.seconds} seconds, ${q.rows} million rows</span>`).join('')}
          <div class="ch-cols"><span>Query</span><span>Age</span><span>Time${step?'':' ↓'}</span><span>Rows${step?' ↓':''}</span></div>
          ${runs.map(q=>`<button data-query="${q.id}" aria-label="Inspect ${q.id}" aria-describedby="ch-data-${q.id}" aria-pressed="${!f.historical&&q===selected}">
            <b>${q.id}</b><span>${q.age}m</span>${cell(q,'seconds')}${cell(q,'rows')}
          </button>`).join('')||'<div class="ch-empty">No matching reads.<button data-reset-log>Show all reads</button></div>'}
        </div>
        <div class="ch-sql">
          <div role="status"><strong>${f.historical?'Historical':'Selected'} ${f.id}</strong> · ${selected.seconds} s · ${selected.rows} M rows</div>
          ${f.historical?'<p>Previous selection. Choose a visible query to resume inspection.</p>':''}
          <pre>${selected.sql.replace(/SELECT|FROM|GROUP BY/g,word=>'<b>'+word+'</b>')}</pre>
          ${ux?`<div class="ch-action">${!f.historical&&leader&&leader!==selected?`<span>${leader.id} leads by ${step?'rows':'time'}. Still inspecting ${f.id}.</span>`:''}
            <button data-alternate aria-expanded="${!!open}" ${canCompare?'':'disabled'}>${open?labels.undo:canCompare?'Compare with '+peer.id:f.historical?'Choose a query first':'Two reads needed'}</button></div>
            ${open?difference():''}`:''}
        </div>
      </div>
    </div>
  </section>`
}
function bindQueryActivity(scene,state,draw) {
  const root = scene.querySelector('.ch-log')
  const f = state.flow
  const filter = root.querySelector('[data-filter]')
  function update(selector) {
    draw()
    const next = scene.querySelector(selector)
    next.focus({preventScroll:true})
    next.scrollIntoView({block:'nearest'})
  }
  function reviewSelection() {
    if (!queryResults(state).some(q=>q.id===f.id)) f.historical = true
    state.alternate = false
  }
  function limit(selector) {
    reviewSelection()
    update(selector)
  }
  if (filter) {
    filter.value = f.filter
    // Keep the live input mounted so that filtering never dismisses a touch keyboard.
    filter.oninput = event=>{
      if (event.isComposing) return
      if (f.filter===filter.value) return
      f.filter = filter.value
      reviewSelection()
      const preview = document.createElement('template')
      preview.innerHTML = queryActivity(state, null)
      for (const selector of ['.ch-stat','.ch-order','.ch-grid']) {
        root.querySelector(selector).replaceWith(preview.content.querySelector(selector))
      }
      root.querySelector('[data-clear]').disabled = !f.filter
    }
    filter.oncompositionend = ()=>filter.oninput({})
  }
  root.onkeydown = e=>{
    if (e.key!=='Escape'||e.isComposing) return
    if (e.target===filter&&f.filter) return root.querySelector('[data-clear]').click()
    if (state.ux&&state.alternate) root.querySelector('[data-alternate]').click()
  }
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('sort' in d) {
      state.step = state.step?0:1
      return update('[data-sort]')
    }
    if ('window' in d) {
      f.minutes = Number(d.window)
      return limit('[data-window="'+d.window+'"]')
    }
    if ('resetLog' in d||'clear' in d) {
      f.filter = ''
      if ('resetLog' in d) f.minutes = 60
      return limit('clear' in d?'[data-filter]':'[data-window="60"]')
    }
    if ('query' in d) {
      f.id = d.query
      f.historical = false
      state.alternate = false
      return update('[data-query="'+f.id+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      update('[data-alternate]')
    }
  }
}
