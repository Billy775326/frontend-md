const lineageSnapshots = {
  8:[
    ['sales_daily',8,'180 stores','Daily totals by store'],
    ['clean_orders',4,'15,000 orders','Group revenue by store',28],
    ['orders_raw',2,'15,540 orders','Remove 540 duplicate orders',12],
    ['batch_0418',1,'15,540 records','Import the nightly batch',6],
  ],
  7:[
    ['sales_daily',7,'178 stores','Daily totals by store'],
    ['clean_orders',3,'14,900 orders','Group revenue by store',26],
    ['orders_raw',1,'15,200 orders','Remove 300 duplicate orders',11],
    ['batch_0417',1,'15,200 records','Import the nightly batch',5],
  ],
}
function datasetLineage(state,labels) {
  const {flow:f,ux} = state
  f.revision ??= 8
  f.depth ??= 1
  const chain = lineageSnapshots[f.revision]
  const current = chain[f.depth]
  const leaf = f.depth===chain.length-1
  const open = ux && state.alternate
  const title = i=>chain[i][0]+' · v'+chain[i][1]
  const key = i=>chain[i][0]+'@v'+chain[i][1]
  const indices = chain.map((_,i)=>i).slice(0,f.depth+1)
  const jobs = indices.slice(1).reverse()
  const nextLabel = f.depth===0?'Inspect clean orders':leaf?'Check source access':'Trace upstream'
  const previous = f.depth?'Back to '+title(f.depth-1):''
  const hideMiddle = ux && leaf && !f.expanded
  function segment(i) {
    if (hideMiddle && i===1) return '<button data-middle aria-expanded="false">2 middle datasets</button>'
    if (hideMiddle && i===2) return ''
    return i===f.depth?`<span aria-current="page">${title(i)}</span>`:
      `<button aria-label="Return to ${title(i)}" data-hop="${i}">${title(i)}</button>`
  }
  return `<section class="work db-lineage">
    <div class="brandbar"><strong><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path stroke="#eb1600" stroke-width="2.5" fill="none" d="M2 9 16 2l14 7-14 7ZM2 14v3l14 7 14-7v-3M2 22v2l14 7 14-7v-2"/></svg>databricks</strong><button data-view="info">Data catalogue</button></div>
    <div class="db-overview">
      <small>Commerce analytics / Warehouse</small>
      <h2>Dataset lineage</h2>
      <div class="db-target"><strong>Report snapshot</strong>
        <div role="group" aria-label="Report snapshot">${[8,7].map(v=>`<button data-snapshot="${v}" aria-pressed="${v===f.revision}">sales_daily · v${v}</button>`).join('')}</div>
      </div>
    </div>
    <div class="db-trace db-heading"><strong>Upstream from ${title(0)}</strong>${ux?`<button data-alternate aria-expanded="${open}">${open?labels.undo:labels.action}</button>`:''}</div>
    <div class="db-trace">
      <div class="db-chain" role="navigation" aria-label="Dataset ancestry">${indices.map(segment).join('')}
        ${ux&&leaf&&f.expanded?'<button data-middle aria-expanded="true">Collapse middle</button>':''}
      </div>
      ${open?`<div class="db-jobs"><small>Data flow · source to report</small>
        ${jobs.map(i=>'<pre>'+key(i)+' → '+chain[i][4]+' → '+key(i-1)+'</pre>').join('')||'<pre>At the report. Inspect clean orders to see the first job.</pre>'}
      </div>`:''}
    </div>
    <div class="db-detail">
      <div class="db-record" role="status">
        <div><small>Inspecting</small><h3>${title(f.depth)}</h3><span>${current[2]}</span></div>
        <div><small>${f.depth?'Job '+current[4]:'Report output'}</small><h4>${current[3]}</h4>
          ${f.depth?`<span>Output · ${title(f.depth-1)}</span>`:''}
        </div>
      </div>
      ${ux&&f.depth?`<div class="decision-note"><b>Job ${current[4]}</b> takes ${current[2]} from ${key(f.depth)} and writes ${chain[f.depth-1][2]} to ${key(f.depth-1)}.</div>`:''}
      ${f.blocked?`<div class="db-denied" role="alert"><b>Source access restricted</b><span>Access stops at ${title(f.depth)}. The previous catalogue requires separate permission.</span><button data-dismiss>Stay on this batch</button></div>`:''}
      <div class="db-actions">
        ${!f.blocked?`<button data-next>${nextLabel}</button>`:''}
        ${previous?`<button data-back>${previous}</button>`:''}
      </div>
    </div>
  </section>`
}
function bindDatasetLineage(scene,state,draw) {
  const root = scene.querySelector('.db-lineage')
  const f = state.flow
  const header = document.querySelector('body > header')
  function alignHeading() {
    const offset = header && getComputedStyle(header).position==='sticky' ? header.offsetHeight : 0
    root.style.setProperty('--db-offset',offset+'px')
    root.style.setProperty('--db-scroll',offset+root.querySelector('.db-heading').offsetHeight+10+'px')
  }
  const observer = new ResizeObserver(alignHeading)
  if (header) observer.observe(header)
  observer.observe(root.querySelector('.db-heading'))
  alignHeading()
  function update(selector) {
    state.step = Math.max(0,f.depth-1)
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
    if (selector==='[data-alternate]'&&state.alternate) {
      scene.querySelector('.db-jobs').scrollIntoView({block:'nearest'})
    }
  }
  function visit(depth,selector='[data-next]') {
    f.depth = depth
    f.expanded = false
    f.blocked = false
    update(selector)
  }
  root.onkeydown = e=>{
    if (e.key!=='Escape'||e.isComposing) return
    const control = f.blocked?'[data-dismiss]':state.ux&&f.expanded?'[data-middle]':state.ux&&state.alternate?'[data-alternate]':null
    if (control) {
      e.preventDefault()
      root.querySelector(control).click()
    }
  }
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('snapshot' in d) {
      if (f.revision===Number(d.snapshot)) return
      f.revision = Number(d.snapshot)
      state.alternate = false
      return visit(1,'[data-snapshot="'+f.revision+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return update('[data-alternate]')
    }
    if ('middle' in d) {
      f.expanded = !f.expanded
      return update('[data-middle]')
    }
    if ('hop' in d) return visit(Number(d.hop))
    if ('back' in d) return visit(f.depth-1)
    if ('dismiss' in d) {
      f.blocked = false
      return update('[data-next]')
    }
    if ('next' in d) {
      if (f.depth<lineageSnapshots[f.revision].length-1) return visit(f.depth+1)
      f.blocked = true
      update('[data-dismiss]')
    }
  }
  return ()=>observer.disconnect()
}
