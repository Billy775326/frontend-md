const tripExpenses = [
  {id:'EX-314',name:'Train',amount:'$18',file:'rail.pdf',vendor:'North Rail',detail:'Central to Harbor'},
  {id:'EX-729',name:'Hotel',amount:'$84',file:'stay.pdf',vendor:'Harbor House',detail:'One night'},
]

function receiptQueue(state,labels) {
  const {flow:f,ux,alternate} = state
  f.hotel ??= 'Failed'
  f.attempts ??= 1
  const complete = f.hotel==='Attached'
  const pending = f.hotel==='Paused'
  const unknown = f.hotel==='Unconfirmed'
  const only = ux&&alternate
  const [rail,hotel] = tripExpenses
  const rows = only?(complete?[]:[hotel]):f.newest?[hotel,rail]:[rail,hotel]
  const action = (key,label,primary=false)=>`<button data-${key} class="${primary?'rp-primary':''}">${label}</button>`
  const receipt = exp=>{
    const stay = exp.id===hotel.id
    const stage = stay?f.hotel:'Attached'
    const attempts = stay?f.attempts:1
    const note = !stay?'Accepted on first upload':complete?(f.recovered?'Existing attachment confirmed':'Receipt attached'):
      pending?'60% · Paused before completion':unknown?'Reply lost. Check the expense before retrying.':
      f.cancelled?'Retry cancelled. File kept.':'Connection interrupted. File kept.'
    const controls = !stay||complete?'':pending?
      action('resume','Resume upload',true)+action('cancel','Cancel retry')+action('timeout','Simulate lost reply'):
      unknown?action('check','Check attachment',true):action('retry','Retry hotel',true)
    return `<section class="rp-row" data-expense="${exp.id}">
      <div class="rp-charge"><span>${exp.id}</span><h3>${exp.name} · ${exp.amount}</h3>
        <p>${exp.vendor}</p></div>
      <div class="rp-file"><svg viewBox="0 0 32 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M3 2H21L29 10V37L23 34L16 37L9 34L3 37ZM20 2V11H29M9 17H23M9 23H20"/></svg>
        <div><button data-receipt="${exp.id}" aria-haspopup="dialog">${exp.file}</button>
          <span>${attempts} upload ${attempts===1?'attempt':'attempts'}</span></div>
      </div>
      <div class="rp-state" role="status"><strong>${stage}</strong><p>${note}</p>
        ${stay&&pending?'<progress value="60" max="100" aria-label="Hotel upload">60%</progress>':''}
      </div>
      ${controls?`<div class="rp-actions">${controls}</div>`:''}
    </section>`
  }
  const result = complete?'Hotel receipt attached':pending?'Hotel upload paused':unknown?'Check hotel attachment':only?'1 file needs attention':'Hotel receipt missing'
  return `<section class="work rp-queue">
    <div class="brandbar"><strong>ramp ↗</strong><button data-view="info">Trip report</button></div>
    <div class="rp-body">
      <div class="rp-intro"><div><span>Expenses　/　Harbor trip</span><h2>Missing receipts</h2></div>
        <div class="rp-total"><span>Trip total · USD</span><strong>$102.00</strong></div>
      </div>
      <div class="rp-bar">
        <div class="decision-note" role="status">
          <h3>${result}</h3>
          <p>${complete?'2 of 2 attached · Train unchanged':unknown?'Train verified · Hotel status unknown':'1 of 2 attached · Train accepted'}</p>
        </div>
        ${ux?`<button data-alternate aria-pressed="${alternate}">${alternate?labels.undo:labels.action}</button>`:''}
      </div>
      <div class="rp-list">
        ${rows.map(receipt).join('')}
        ${only&&complete?`<div class="rp-empty"><h3>No failures left</h3>
          <p>stay.pdf is attached to Hotel · <span class="rp-id">EX-729</span>. Both expenses are in the full list.</p></div>`:''}
      </div>
      ${ux&&complete&&!only?`<div class="rp-audit" tabindex="-1">
        <h3>${f.recovered?'Verified without another upload':'Only the hotel file was retried'}</h3>
        <p>stay.pdf · <span class="rp-id">EX-729</span> · ${f.attempts} attempts</p>
        <p>rail.pdf · <span class="rp-id">EX-314</span> · Original attachment kept</p>
      </div>`:''}
      <div class="rp-tools">
        ${action('refresh','Refresh list')}
        <span role="status">${only?(f.newest?'Refreshed · Filter active':'Filter active'):f.newest?'Updated · Hotel first':'Original order · Train first'}</span>
        ${complete?action('replay','Replay upload'):`<label><input type="checkbox" data-slow ${f.slow?'checked':''} ${pending||unknown?'disabled':''}>Pause retry at 60%</label>`}
      </div>
      <p class="rp-foot">Sample files · Uploads and connection changes are simulated locally.</p>
    </div>
    <dialog aria-labelledby="rp-file-name">
      <h3 id="rp-file-name"></h3><p class="rp-vendor"></p><p class="rp-purpose"></p>
      <div class="rp-sum"></div><button autofocus data-close>Close receipt</button>
    </dialog>
  </section>`
}

function bindReceiptQueue(scene,state,draw) {
  const root = scene.querySelector('.rp-queue')
  const {flow:f} = state
  const dialog = root.querySelector('dialog')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  function attached(recovered) {
    state.step = 1
    f.hotel = 'Attached'
    f.recovered = recovered
    render(state.ux?(state.alternate?'[data-alternate]':'.rp-audit'):'[data-replay]')
  }
  root.onchange = event=>{
    event.stopPropagation()
    f.slow = event.target.checked
  }
  root.onkeydown = event=>{
    if (!dialog.open&&event.key==='Escape'&&state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('receipt' in d) {
      const exp = tripExpenses.find(item=>item.id===d.receipt)
      dialog.querySelector('h3').textContent = exp.file
      dialog.querySelector('.rp-vendor').textContent = exp.vendor+' · '+exp.id
      dialog.querySelector('.rp-purpose').textContent = exp.detail
      dialog.querySelector('.rp-sum').textContent = exp.amount+' USD'
      return dialog.showModal()
    }
    if ('close' in d) return dialog.close()
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('refresh' in d) {
      f.newest = !f.newest
      return render('[data-refresh]')
    }
    if ('retry' in d&&f.hotel==='Failed') {
      f.attempts++
      f.cancelled = false
      if (!f.slow) return attached(false)
      f.hotel = 'Paused'
      return render('[data-resume]')
    }
    if ('resume' in d&&f.hotel==='Paused') return attached(false)
    if ('cancel' in d&&f.hotel==='Paused') {
      f.hotel = 'Failed'
      f.cancelled = true
      return render('[data-retry]')
    }
    if ('timeout' in d&&f.hotel==='Paused') {
      // The sample completes on the receiving end, but the reply never arrives.
      f.stored = tripExpenses[1].id
      f.hotel = 'Unconfirmed'
      return render('[data-check]')
    }
    if ('check' in d&&f.hotel==='Unconfirmed'&&f.stored===tripExpenses[1].id) return attached(true)
    if ('replay' in d) {
      state.step = 0
      state.flow = {}
      render('[data-retry]')
    }
  }
}
