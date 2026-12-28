const shippingOrders = {
  order_190:[
    {city:'Bergen',quantity:3,'zone/id~local':'NO-1'},
    {city:'Oslo',quantity:2,'zone/id~local':'NO-2'},
  ],
  order_191:[
    {city:'Lyon',quantity:1,'zone/id~local':'FR-1'},
    {city:'Paris',quantity:4,'zone/id~local':'FR-2'},
  ],
}
function documentExplorer(state,labels) {
  const {flow:f,ux} = state
  f.order ??= 'order_190'
  if (f.index===undefined) f.index = 1
  const items = shippingOrders[f.order].slice(0,f.latest?1:2)
  const item = items[f.index]
  const pointer = ux && state.alternate
  const segments = ['items']
  if (item) segments.push(String(f.index))
  if (f.field) segments.push(f.field)
  const suffix = !f.field?'':/^\w+$/.test(f.field)?'.'+f.field:'['+JSON.stringify(f.field)+']'
  const address = pointer?'/'+segments.map(s=>s.replaceAll('~','~0').replaceAll('/','~1')).join('/'):
    'items'+(item?'['+f.index+']':'')+suffix
  const value = f.field?item[f.field]:null
  const type = v=>typeof v==='string'?'String':'Number'
  function branch(record,i) {
    const expanded = f.index===i && !!f.field
    return `<div class="mg-branch">
      <button data-index="${i}" aria-label="${expanded?'Collapse':'Expand item '+i}" aria-expanded="${expanded}">
        <span>${expanded?'▾':'▸'} [${i}]</span><span>Object</span>
      </button>
      ${expanded?`<div class="mg-fields">${Object.entries(record).map(([name,val])=>`
        <button data-key="${name}" aria-pressed="${f.field===name}">
          <b>${name}</b><code>${JSON.stringify(val)}</code><small>${type(val)}</small>
        </button>`).join('')}</div>`:''}
    </div>`
  }
  return `<section class="work mg-explorer">
    <div class="brandbar"><strong><svg viewBox="0 0 24 34" width="24" height="34" aria-hidden="true"><path fill="#00ed64" d="M12 0C9 7-6 16 11 30l1-21 1 21C28 17 16 9 12 0Z"/><path stroke="#00ed64" d="m12 24 1 10"/></svg>MongoDB</strong>
      <button data-view="info">Collection</button></div>
    <div class="mg-top"><small>Studio / Shipping orders</small><h2>Document explorer</h2>
      <div role="group" aria-label="Order">${Object.keys(shippingOrders).map(id=>`<button data-order="${id}" aria-pressed="${id===f.order}">${id}</button>`).join('')}</div>
    </div>
    <div class="mg-body">
      <div class="mg-tree">
        <div class="mg-heading"><h3>items</h3><code>Array[${items.length}]</code></div>
        ${ux&&items.length>1?'<p>Indexes start at 0. Expand [1] for the second item.</p>':''}
        ${items.map(branch).join('')}
      </div>
      <div class="mg-selection">
        <div class="mg-heading"><h3>Selected path</h3>${ux?`<button data-alternate>${pointer?labels.undo:labels.action}</button>`:''}</div>
        <div class="mg-location" role="status">
          <small>${f.order} · ${pointer?'JSON Pointer':'Dot path'}</small>
          <pre tabindex="0">${address}</pre>
          ${f.field?`<div class="mg-value"><strong>${JSON.stringify(value)}</strong><span>${type(value)}</span></div>`:
            `<p>${item?'Expand the object to choose a field.':'Select a field in an available item.'}</p>`}
        </div>
        ${ux&&item?`<div class="mg-context">Item ${f.index+1} of ${items.length} · Array index ${f.index}</div>`:''}
        <button data-copy ${f.field&&!f.pending?'':'disabled'}>Copy path</button>
        <span data-feedback role="status"></span>
      </div>
    </div>
    <div class="mg-version">
      <span role="status">${f.missing?'Item [1] disappeared. Selection returned to items.':f.latest?'Latest sample · One item':'Original sample · Two items'}</span>
      <button data-sample>${f.latest?'Restore original sample':'Load latest sample'}</button>
    </div>
  </section>`
}
function bindDocumentExplorer(scene,state,draw) {
  const root = scene.querySelector('.mg-explorer')
  const f = state.flow
  root.orderFlow = f
  function update(selector) {
    state.step = Number(!!f.field)
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function select(i) {
    f.field = f.index===i&&f.field?null:'city'
    f.index = i
    f.missing = false
    update('[data-index="'+i+'"]')
  }
  root.onkeydown = e=>{
    if (e.isComposing) return
    const {index,key} = e.target.dataset
    if (e.key==='ArrowRight'&&index!==undefined) {
      e.preventDefault()
      if (f.field&&f.index===Number(index)) root.querySelector('[data-key][aria-pressed=true]').focus()
      else select(Number(index))
    }
    if ((e.key==='ArrowLeft'||e.key==='Escape')&&f.field&&(key||Number(index)===f.index)) {
      e.preventDefault()
      select(f.index)
    }
  }
  root.onclick = async e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('index' in d) return select(Number(d.index))
    if ('key' in d) {
      f.field = d.key
      return update('[data-key][aria-pressed=true]')
    }
    if ('order' in d) {
      if (f.order!==d.order) {
        f.order = d.order
        f.field = f.index = null
        f.missing = f.latest = false
        update('[data-order="'+d.order+'"]')
      }
      return
    }
    if ('sample' in d) {
      f.latest = !f.latest
      f.missing = f.latest&&f.index===1
      if (f.missing) f.field = f.index = null
      return update('[data-sample]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return update('[data-alternate]')
    }
    if (!('copy' in d)||!f.field||f.pending) return
    const path = root.querySelector('pre')
    const feedback = root.querySelector('[data-feedback]')
    f.pending = true
    b.setAttribute('aria-disabled','true')
    feedback.textContent = 'Copying…'
    try {
      await navigator.clipboard.writeText(path.textContent)
      feedback.textContent = 'Copied '+path.textContent
    } catch {
      if (!root.isConnected) return
      path.focus()
      const range = document.createRange()
      range.selectNodeContents(path)
      const selection = getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      feedback.textContent = 'Copy blocked. Copy the selected path manually.'
    } finally {
      f.pending = false
      const active = scene.querySelector('.mg-explorer')
      if (active?.orderFlow===f) {
        const copy = active.querySelector('[data-copy]')
        copy.removeAttribute('aria-disabled')
        copy.disabled = !f.field
      }
    }
  }
}
