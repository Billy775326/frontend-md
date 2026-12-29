const walletReceipts = [
  {id:'TR-907',amount:3,received:'09:45',completed:'09:48'},
  {id:'TR-906',amount:3,received:'09:28',completed:'09:30'},
]

function walletActivity(state,labels) {
  const {flow:f,ux,alternate} = state
  f.settled ??= new Set(['TR-906'])
  // The fixture is newest first. Reconcile in settlement order.
  const entries = new Map()
  let balance = 2
  for (const item of walletReceipts.toReversed()) {
    if (!f.settled.has(item.id)) continue
    const before = balance
    balance += item.amount
    entries.set(item.id,before+' + '+item.amount+' = '+balance+' AUR')
  }
  const current = walletReceipts[0]
  const done = f.settled.has(current.id)
  const time = done?current.completed:walletReceipts[1].completed
  function row(item) {
    const paid = f.settled.has(item.id)
    const latest = item===current
    const unknown = latest&&f.unknown
    const visible = ux&&(latest?alternate:f.earlier)
    const receipt = 'receipt-'+item.id
    const button = latest?(visible?labels?.undo:labels?.action):(visible?'Close earlier receipt':'View TR-906 receipt')
    return `<section class="cb-record" data-record="${item.id}">
      <div class="cb-entry">
        <div><strong>${item.id}</strong><span>${paid?'Settled':'Incoming'} · ${paid?item.completed:item.received} UTC</span></div>
        <div><strong>+${item.amount} AUR</strong><span>${unknown?'Status unknown':paid?'Complete':'Pending'}</span></div>
        ${ux?`<button data-receipt="${item.id}" ${latest?'data-alternate':''} aria-expanded="${!!visible}" aria-controls="${receipt}">${button}</button>`:''}
      </div>
      ${ux?`<div class="cb-receipt" id="${receipt}" tabindex="-1" ${visible?'':'hidden'}>
        <h3>${item.id} · Wallet 19</h3>
        <div class="cb-line"><span>${item.received} UTC · Incoming</span><strong>+${item.amount} AUR</strong></div>
        ${paid?`<div class="cb-line"><span>${item.completed} UTC · Settled</span><strong>${entries.get(item.id)}</strong></div>`:
          `<p>${unknown?'Awaiting verification · 3 AUR':'Pending · 3 AUR'} · Excluded from settled balance</p>`}
        ${latest&&f.duplicates?`<p>Duplicate completions ignored · ${f.duplicates}</p>`:''}
        ${latest&&f.late?`<p>Earlier event ignored · 09:45 UTC · Pending · 3 AUR</p>`:''}
      </div>`:''}
    </section>`
  }
  return `<section class="work cb-wallet">
    <div class="brandbar"><strong>coinbase</strong><span>Portfolio / Wallet 19</span>
      <button data-view="info">Wallet details</button></div>
    <div class="cb-body">
      <h2>Asset activity</h2>
      <div class="cb-hero">
        <div>
          <div class="cb-asset"><span class="cb-token" aria-hidden="true">A</span> AUR · Fictional asset</div>
          <div class="cb-balance">Settled balance · <b>${balance} AUR</b></div>
          <p>Last confirmed at ${time} UTC</p>
        </div>
        <svg viewBox="0 0 300 164" aria-hidden="true">
          <path d="M12 143H287" stroke="#cfd6e0" stroke-width="2"/>
          <g fill="#0052ff">
            <path d="M33 90h84v38a42 15 0 1 1-84 0Z"/>
            <path d="M109 43h84v85a42 15 0 1 1-84 0Z" fill="#003ecc"/>
            <path d="M186 70h84v58a42 15 0 1 1-84 0Z" fill="#0052ff"/>
          </g>
          <g fill="#8cb4ff"><ellipse cx="75" cy="90" rx="42" ry="15"/><ellipse cx="151" cy="43" rx="42" ry="15"/><ellipse cx="228" cy="70" rx="42" ry="15"/></g>
          <g fill="none" stroke="#fff" stroke-width="2">
            <path d="M33 109a42 15 0 0 0 84 0M109 65a42 15 0 0 0 84 0M109 86a42 15 0 0 0 84 0M186 91a42 15 0 0 0 84 0M186 110a42 15 0 0 0 84 0"/>
          </g>
        </svg>
      </div>
      <div class="cb-line cb-heading"><h3>Transfers</h3>
        ${ux?`<span>${f.unknown?'Unverified amount': 'Pending amount'} · ${done?0:3} AUR</span>`:'<span>Wallet 19 · UTC</span>'}
      </div>
      ${walletReceipts.map(row).join('')}
      <div class="cb-controls">
        <div class="cb-line"><strong>Simulate TR-907</strong><span>Local example · No funds move</span></div>
        <div class="decision-note" role="status">${f.message||'Only confirmed transfers contribute to the balance.'}</div>
        <div class="cb-actions">
          ${f.unknown?'<button class="cb-primary" data-refresh>Refresh status</button>':
          done?`<button class="cb-primary" data-again>Repeat completion</button>
            <button data-stale>Replay pending status</button>`:
          `<button class="cb-primary" data-settle>Complete transfer</button>
            <button data-lost>Lose confirmation</button>`}
          <button data-start ${f.unknown||!done?'disabled':''}>Restart simulation</button>
        </div>
      </div>
    </div>
  </section>`
}

function bindWalletActivity(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.cb-wallet')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<100||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  function applyCompletion(id) {
    const duplicate = f.settled.has(id)
    if (duplicate) f.duplicates = (f.duplicates??0)+1
    f.settled.add(id)
    f.unknown = false
    state.step = 1
    f.message = duplicate?'Already recorded · TR-907 did not change the balance.':
      'TR-907 settled once at 09:48 UTC. The balance includes this transfer.'
    render('[data-again]')
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing) return
    const trigger = event.target.closest('[data-record]')?.querySelector('[aria-expanded=true]')
    if (trigger) {
      event.preventDefault()
      trigger.click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.receipt) {
      if (d.receipt==='TR-907') state.alternate = !state.alternate
      else f.earlier = !f.earlier
      return render('[data-receipt="'+d.receipt+'"]')
    }
    if ('lost' in d) {
      f.unknown = true
      f.message = 'Confirmation unavailable. Refresh TR-907 before continuing.'
      return render('[data-refresh]')
    }
    if ('again' in d||'settle' in d||'refresh' in d) return applyCompletion('TR-907')
    if ('stale' in d) {
      f.late = true
      f.message = 'Earlier event ignored. TR-907 stays complete.'
      return render('[data-stale]')
    }
    if ('start' in d) {
      state.flow = {}
      state.step = 0
      state.alternate = false
      render('[data-settle]')
    }
  }
}
