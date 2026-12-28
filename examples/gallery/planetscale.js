function schemaComparison(state,labels) {
  const {flow:f,ux} = state
  const removing = !!state.step
  const before = removing?'feature':'main'
  const after = removing?'main':'feature'
  const open = ux && state.alternate
  const samples = [['1001','West'],['1002','East'],['1003',null],['1004','North']]
  const count = samples.filter(([,region])=>region!==null).length
  const blocked = removing && (!f.values&&!f.reviewed||f.unavailable)
  const direction = before+' → '+after
  function branch(name,role) {
    return `<section><b>${role} / ${name}</b>
      <pre>orders
|-- id BIGINT
|-- total DECIMAL
+-- ${name==='feature'?'region TEXT':'region absent'}</pre></section>`
  }
  function values() {
    if (f.unavailable) return `<div class="ps-failure" role="alert">
      The feature snapshot is unavailable. Affected counts are unknown.
      <button data-retry>Retry lookup</button>
    </div>`
    return `<div class="ps-values">
      <p>feature.orders · ${count} populated values in ${samples.length} sample rows</p>
      <div class="ps-pair"><b>Order ID</b><b>region</b></div>
      ${samples.map(([id,region])=>`<div class="ps-pair"><span>${id}</span><span>${region??'NULL'}</span></div>`).join('')}
    </div>`
  }
  return `<section class="work ps-manual">
    <div class="brandbar"><strong><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12A11 11 0 0 1 20 4L4 20A11 11 0 0 1 1 12ZM7 21 22 6v5L12 22ZM16 22l6-6v6Z"/></svg>PlanetScale</strong><button data-view="info">Schema notes</button></div>
    <div class="ps-body">
      <h2>Schema comparison</h2>
      <div class="ps-boundary">
        <div>Source / before<strong>${before}</strong></div>
        <button data-swap>${removing?'Reset branches':'Swap branches'}</button>
        <div>Target / after<strong>${after}</strong></div>
      </div>
      <div class="ps-toolbar"><b>01 / orders</b>
        ${ux?`<button data-alternate aria-expanded="${open}">${open?labels.undo:labels.action}</button>`:''}
      </div>
      ${open?`<div class="ps-schemas">${branch(before,'Before')}${branch(after,'After')}</div>`:''}
      <div class="ps-diff" data-removal="${removing}" role="status">
        <span>${direction} · ${removing?'1 removal':'1 addition'}</span>
        <pre>${removing?'− DROP COLUMN region':'+ ADD COLUMN region TEXT'}</pre>
        <p>${removing?'Matching feature to main would remove all stored region values from feature.':'Matching main to feature would add an empty region column to main.'}</p>
      </div>
      ${removing?`<div class="ps-impact">
        ${ux?`<p role="status">${f.unavailable?'Affected row count unknown':count+' of '+samples.length+' sample orders would lose their region'} · feature.orders</p>`:''}
        <button data-impact aria-expanded="${!!f.values}">${f.values?'Hide affected rows':'Inspect affected rows'}</button>
        ${f.values?values():''}
      </div>`:''}
      ${ux?`<div class="ps-review">
        <span role="status">${f.reviewed?'Reviewed locally · '+direction:f.unavailable?'Snapshot unavailable · Restore it to review the affected rows.':blocked?'Inspect affected rows before marking this removal reviewed.':'Awaiting review · '+direction}</span>
        <button data-mark ${blocked?'disabled':''}>${f.reviewed?'Undo review':'Mark reviewed'}</button>
      </div>`:''}
      <div class="ps-local"><span>Sample snapshots · No migration runs</span>
        ${removing?`<button data-availability>${f.unavailable?'Restore snapshot':'Simulate unavailable snapshot'}</button>`:''}
      </div>
    </div>
  </section>`
}
function bindSchemaComparison(scene,state,draw) {
  const root = scene.querySelector('.ps-manual')
  const f = state.flow
  const header = document.querySelector('body > header')
  const boundary = root.querySelector('.ps-boundary')
  function align() {
    const top = header&&getComputedStyle(header).position==='sticky'?header.offsetHeight:0
    root.style.setProperty('--ps-top',top+'px')
    root.style.setProperty('--ps-scroll',top+boundary.offsetHeight+12+'px')
  }
  const observer = new ResizeObserver(align)
  if (header) observer.observe(header)
  observer.observe(boundary)
  align()
  function update(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.key!=='Escape'||e.isComposing) return
    const control = f.values?'[data-impact]':state.ux&&state.alternate?'[data-alternate]':null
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
    if ('swap' in d) {
      state.step = state.step?0:1
      f.values = f.reviewed = f.unavailable = false
      update('[data-swap]')
      scene.querySelector('.ps-boundary').scrollIntoView({block:'nearest'})
      return
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return update('[data-alternate]')
    }
    if ('impact' in d) {
      f.values = !f.values
      return update('[data-impact]')
    }
    if ('mark' in d) {
      f.reviewed = !f.reviewed
      return update('[data-mark]')
    }
    if ('availability' in d||'retry' in d) {
      f.unavailable = 'availability' in d&&!f.unavailable
      f.values = true
      f.reviewed = false
      return update(f.unavailable?'[data-retry]':'[data-impact]')
    }
  }
  return ()=>observer.disconnect()
}
