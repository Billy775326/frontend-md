function purchaseInbox(state,labels) {
  const {flow:f,ux,step,alternate} = state
  f.requests ??= [
    {id:48,item:'Studio monitors',qty:2,price:1810,owner:'Studio team'},
    {id:49,item:'Camera bodies',qty:2,price:1000,owner:'Photo team'},
    {id:50,item:'Audio interfaces',qty:4,price:415,owner:'Sound team'},
  ]
  f.index ??= 0
  const order = f.requests[f.index]
  const amount = order.qty*order.price
  const limit = order.reviewedLimit??(f.expired?0:2000)
  const gap = amount-limit
  const money = n=>'$'+n.toLocaleString('en-US')
  const decision = f.expired?'Delegation ended':gap>0?'Outside your limit':'Within your limit'
  const next = gap>0?'Finance':'You'
  const changed = f.stale&&!order.result
  const progress = order.result||'Awaiting review'
  const done = f.requests.filter(o=>o.result).length
  return `<section class="work sp-inbox">
    <div class="brandbar"><div class="sp-wrap sp-row"><strong>SAP</strong><span>Procurement</span>
      <button data-view="info">Request details</button></div></div>
    <div class="sp-wrap">
      <div class="sp-row sp-rail"><b>Purchase requests</b><span>${3-done} pending · ${done} processed</span></div>
      <div class="sp-head"><span>My inbox / PO-${order.id}</span><h2>Purchase approval</h2></div>
      ${!step?`<div class="sp-queue" role="group" aria-label="Requests">${f.requests.map((o,i)=>`
        <button data-order="${i}" aria-pressed="${f.index===i}">
          <span>PO-${o.id} · ${o.owner}</span><b>${money(o.qty*o.price)}</b><span>${o.result||'Awaiting review'}</span>
        </button>`).join('')}</div>`:''}
      <section class="sp-record">
        <div class="sp-row"><h3>PO-${order.id} · ${order.owner}</h3><span>${progress}</span></div>
        <div class="sp-data">${[['Equipment',order.item],['Qty × unit price',order.qty+' × '+money(order.price)],['Total (USD)',money(amount)],[order.result?"Limit at review":"Delegated limit",money(limit)]].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>
        ${ux?`<div class="decision-note">
          <div class="sp-row"><b>${order.result?'Recorded decision':(step?'Review owner':'Next reviewer')+' · '+next}</b>
          <button data-alternate aria-expanded="${!!alternate}">${alternate?labels.undo:labels.action}</button></div>
          ${alternate?`<div class="sp-math">
            <span>PO-${order.id} · ${money(amount)} − ${money(limit)}</span>
            <strong>${gap>0?money(gap)+' over limit':gap===0?'Exactly at limit':money(-gap)+' available after approval'}</strong>
          </div>`:''}
        </div>`:''}
        ${changed?`<div class="sp-change" role="alert">${f.stale}. Review the current request before acting.</div>`:''}
        ${order.result?`<p role="status">${order.result} · PO-${order.id} · ${money(amount)}${gap>0?' · Approval pending':''}</p>`:
          step?`<div class="sp-summary" role="status"><h4 tabindex="-1">${decision}</h4>
            <p>${gap>0?'Finance must review this purchase. Routing leaves approval pending.':'You may approve this purchase under the current delegation.'}</p>
            ${ux&&gap>0?`<b>Finance receives PO-${order.id} for the full ${money(amount)}.</b>`:''}
          </div>`:''}
        <div class="sp-buttons">
          ${!order.result?step?`<button class="sp-primary" data-act ${changed?'disabled':''}>${gap>0?'Route to Finance':'Approve purchase'}</button>
          ${changed?'<button class="sp-primary" data-refresh>Review changes</button>':''}`:'<button class="sp-primary" data-review>Review request</button>':''}
          ${step?'<button data-queue>Return to queue</button>':''}
        </div>
      </section>
      <div class="sp-tools"><span>Local simulation</span>
        ${step&&!order.result&&!changed?`
          ${!order.revised?'<button data-quote>Receive revised quote</button>':''}
          ${!f.expired?'<button data-end>End delegation</button>':''}`:''}
        <button data-start>Reset example</button>
      </div>
    </div>
  </section>`
}

function bindPurchaseInbox(scene,state,draw) {
  const root = scene.querySelector('.sp-inbox')
  const {flow:f} = state
  const order = f.requests[f.index]
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    const close = state.ux&&state.alternate?'[data-alternate]':'[data-queue]'
    if (root.querySelector(close)) {
      event.preventDefault()
      root.querySelector(close).click()
    }
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn||btn.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = btn.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('start' in d) {
      state.flow = {}
      state.step = 0
      state.alternate = false
      return render('[data-order="0"]')
    }
    if ('queue' in d||'order' in d) {
      if ('order' in d) f.index = Number(d.order)
      state.step = 0
      state.alternate = false
      f.stale = ''
      return render('[data-order="'+f.index+'"]')
    }
    if (order.result) return
    if ('review' in d||'refresh' in d) {
      state.step = 1
      f.stale = ''
      return render('.sp-summary h4')
    }
    if (!state.step||f.stale) return
    if ('quote' in d) {
      const before = order.qty*order.price
      order.price += 120
      order.revised = true
      f.stale = 'Quote changed from $'+before.toLocaleString('en-US')+' to $'+(order.qty*order.price).toLocaleString('en-US')
      return render('[data-refresh]')
    }
    if ('end' in d) {
      f.expired = true
      f.stale = 'Your delegation ended. The limit is now $0'
      return render('[data-refresh]')
    }
    if ('act' in d) {
      order.reviewedLimit = f.expired?0:2000
      order.result = order.qty*order.price>order.reviewedLimit?'Routed to Finance':'Approved'
      return render('[data-queue]')
    }
  }
}
