function purchaseLines(later) {
  const delivery = (ref,qty)=>({ref,qty})
  const cables = [delivery('R-12',12)]
  if (later) cables.push(delivery('R-19',4))
  return [
    {id:'01',name:'Cable',ordered:16,billed:16,receipts:cables},
    {id:'02',name:'Stand',ordered:3,billed:3,receipts:[delivery('R-12',3)]},
  ].map(line=>{
    const received = line.receipts.reduce((sum,r)=>sum+r.qty,0)
    return {...line,received,delta:line.billed-received}
  })
}
function purchaseReview(state,labels) {
  const {flow:f,ux} = state
  const filtered = ux&&state.alternate
  const lines = purchaseLines(f.later)
  const exceptions = lines.filter(row=>row.delta!==0||row.ordered!==row.billed)
  const shown = filtered?exceptions:lines
  function evidence(row) {
    const current = row.receipts.find(r=>r.ref===f.ref)
    return `<div class="or-evidence" id="or-evidence" role="region" aria-label="Receiving evidence">
      <div class="or-row">
        <h4>Receipt ${current.ref}</h4><span>PO-804 · Line ${row.id} · ${row.name}</span>
      </div>
      ${row.receipts.length>1?`<div class="or-row" role="group" aria-label="Deliveries">${row.receipts.map(r=>`
        <button data-ref="${r.ref}" aria-pressed="${current===r}">${r.ref} · ${r.qty} units</button>`).join('')}</div>`:''}
      ${f.failed?`<div class="or-problem" role="alert">
        <span>Could not load ${current.ref}. The posted quantity is unchanged.</span>
        <button data-retry>Retry receipt</button>
      </div>`:`<p>North receiving · ${current.qty} ${row.name.toLowerCase()}s posted on ${current.ref}.</p>`}
      ${ux?`<div class="or-sum">${row.receipts.map(r=>r.ref+' ('+r.qty+')').join(' + ')} = ${row.received} received</div>`:''}
    </div>`
  }
  function item(row) {
    const active = f.line===row.id
    const label = row.delta?'Inspect mismatch':'Inspect '+row.name.toLowerCase()+'s'
    return `<div role="row" class="or-line" data-line="${row.id}">
      <div role="rowheader"><span>Line ${row.id}</span><strong>${row.name}</strong></div>
      ${['Ordered','Received','Billed'].map((title,i)=>`<div role="cell">
        <small>${title}</small><b>${[row.ordered,row.received,row.billed][i]}</b></div>`).join('')}
      <div role="cell" class="or-action">
        <span>${row.delta?ux&&filtered?row.delta+' cables outstanding':'Quantity mismatch':'Matched'}</span>
        <button data-inspect="${row.id}" aria-expanded="${active}" ${active?'aria-controls="or-evidence"':''}>${active?'Close receipt':label}</button>
      </div>
    </div>
    ${active?`<div role="row"><div role="cell" class="or-inline" aria-colspan="5">${evidence(row)}</div></div>`:''}`
  }
  return `<section class="work or-book">
    <div class="brandbar"><strong>ORACLE</strong><button data-view="info">Source documents</button></div>
    <div class="or-title"><span>Purchasing / Invoice INV-308</span><h2>Purchase reconciliation</h2></div>
    <div class="or-body">
      <div class="or-row or-order"><h3>Purchase order PO-804</h3>
        ${ux?`<button data-alternate>${filtered?labels.undo:labels.action}</button>`:''}
      </div>
      <div class="or-stats" role="status">${shown.length} of ${lines.length} lines · ${exceptions.length} ${exceptions.length===1?'exception':'exceptions'} · Quantities in units</div>
      ${ux?`<div class="decision-note">${lines[0].delta?
        'Cable · '+lines[0].billed+' billed − '+lines[0].received+' received = '+lines[0].delta+' units to verify':
        'Cable · 12 + 4 received across two deliveries. All 16 billed units are accounted for.'}</div>`:''}
      ${shown.length?`<div role="table" aria-label="Purchase quantities">
        <div class="or-line or-labels" role="row">${['Item','Ordered','Received','Billed','Reconciliation'].map(name=>'<span role="columnheader">'+name+'</span>').join('')}</div>
        ${shown.map(item).join('')}
      </div>`:'<p class="or-empty">All quantities match. Choose All items to review both deliveries.</p>'}
      <div class="or-row or-sample"><span>Local records</span>
        <button data-later>${f.later?'Return to first delivery':'Load later delivery'}</button>
        <button data-fail aria-pressed="${!!f.failNext}">${f.failNext?'Use normal lookup':'Fail next receipt lookup'}</button>
      </div>
    </div>
  </section>`
}
function bindPurchaseReview(scene,state,draw) {
  const root = scene.querySelector('.or-book')
  const f = state.flow
  function update(selector) {
    state.step = Number(!!f.line)
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
    const details = scene.querySelector('.or-evidence')
    if (details&&target.hasAttribute('data-inspect')) details.scrollIntoView({block:'nearest'})
  }
  function lookup(ref) {
    f.ref = ref
    f.failed = f.failNext
    f.failNext = false
  }
  function close() {
    const id = f.line
    f.line = f.ref = null
    f.failed = false
    update('[data-inspect="'+id+'"]')
  }
  root.onkeydown = e=>{
    if (e.key==='Escape'&&!e.isComposing&&f.line) {
      e.preventDefault()
      close()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('inspect' in d) {
      if (f.line===d.inspect) return close()
      f.line = d.inspect
      lookup('R-12')
      return update('[data-inspect="'+d.inspect+'"]')
    }
    if ('ref' in d) {
      lookup(d.ref)
      return update('[data-ref="'+d.ref+'"]')
    }
    if ('retry' in d) {
      lookup(f.ref)
      return update(f.failed?'[data-retry]':'[data-inspect="'+f.line+'"]')
    }
    if ('fail' in d) {
      f.failNext = !f.failNext
      return update('[data-fail]')
    }
    if ('later' in d) {
      f.later = !f.later
      f.line = f.ref = null
      f.failed = false
      return update('[data-later]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      if (state.alternate&&!purchaseLines(f.later).some(row=>row.id===f.line&&row.delta)) {
        f.line = f.ref = null
        f.failed = false
      }
      update('[data-alternate]')
    }
  }
}
