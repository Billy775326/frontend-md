const ticketRequests = [
  {id:91,from:'Evan Park',purpose:'Studio supplies',amount:'48.00 USD'},
  {id:92,from:'Rina Patel',purpose:'Train tickets',amount:'48.00 USD'},
]
const tripRecord = {id:92,from:'Rina Patel',purpose:'Train tickets',amount:'48.00 USD'}

function requestReview(state,labels) {
  const {flow:f,step,alternate,ux} = state
  f.status ??= ['Open','Open']
  const item = ticketRequests[step]
  const fields = [['from','Requester'],['id','Request ID'],['purpose','Purpose'],['amount','Amount']]
  const matches = fields.every(([key])=>item[key]===tripRecord[key])
  const status = f.status[step]
  const summary = status==='Changed'?'Reload to check status':status==='Withdrawn'?'No longer available':matches?'Matches the trip record':'Only the amount matches'
  const available = status==='Open'||status==='Reviewed'
  const ticket = step===1
  const graphic = ticket?`<rect x="27" y="13" width="66" height="75" rx="15"/>
    <path d="M27 57H93M60 57V28M27 28H93M43 88L30 105M77 88L90 105M36 97H84M42 72H44M76 72H78"/>`:
    `<path d="M18 87H101V102H18ZM29 87V35H46V87M63 87L79 14 96 18 81 87M29 35L37 15 46 35M29 44H46M75 31L92 35M72 44L89 48"/>`
  return `<section class="work pp-requests">
    <div class="brandbar"><strong>PayPal</strong><button data-view="info">Request details</button></div>
    <div class="pp-band"><div class="pp-width">
      <div class="pp-info">
        <span>Activity　/　Sample requests</span>
        <h2>Requests for $48</h2>
        <div class="pp-pick" role="group" aria-label="Choose request">
          ${ticketRequests.map((r,i)=>`<button data-select="${i}" aria-pressed="${step===i}">Request ${r.id}</button>`).join('')}
        </div>
      </div>
      <div class="pp-stub">
        <div class="pp-id"><strong>#${item.id}</strong><span>${status}</span></div>
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${graphic}</svg>
        <div class="pp-owner"><h3>${item.from}</h3><p>${item.purpose}</p></div>
        <div class="pp-amount">${item.amount.split(' ')[0]} <span>${item.amount.split(' ')[1]}</span></div>
      </div>
    </div></div>
    <div class="pp-width pp-check">
      <div class="pp-title"><div>
        <h3>Trip record</h3>
        <p>R. Patel · #${tripRecord.id} · ${tripRecord.purpose} · <span class="pp-keep">${tripRecord.amount}</span></p>
      </div>
      ${ux?`<button data-alternate aria-controls="pp-evidence" aria-expanded="${alternate}">${alternate?labels.undo:labels.action}</button>`:''}
      </div>
      ${ux?`<div class="decision-note" role="status">${summary} · <span class="pp-keep">Request ${item.id}</span></div>
        <section id="pp-evidence" ${alternate?'':'hidden'}>
          <h4>${item.from} · #${item.id}</h4>
          ${available?`<p>Compared with your saved trip. This checks the record only.</p>
          <div class="pp-fields">${fields.map(([k,name])=>`<div>
            <span>${name}</span><strong>${k==='id'?'#':''}${item[k]}</strong>
            <span>${tripRecord[k]===item[k]?'Matches':'Different'}</span>
          </div>`).join('')}</div>`:
            `<p>${status==='Changed'?'Verification paused. Reload this request to check its status.':'The requester withdrew this request. Review is closed.'}</p>`}
        </section>`:''}
      <div class="pp-actions">
        ${status==='Reviewed'?`<strong role="status">Review saved for #${item.id}</strong><button data-undo>Undo review</button>`:
          status==='Withdrawn'?`<strong role="status">Request #${item.id} was withdrawn.</strong><button data-replay>Restore sample</button>`:
          status==='Changed'?`<strong role="alert">Status changed for #${item.id}. Reload before review.</strong><button data-reload>Reload request</button>`:
          `<button class="pp-primary" data-review aria-haspopup="dialog">Review request</button>`}
        <span>No money moves in this example.</span>
      </div>
    </div>
    ${status==='Open'?`<dialog aria-labelledby="pp-dialog-title">
      <h3 id="pp-dialog-title">Review #${item.id}</h3>
      <p>${item.from} · ${item.purpose}</p>
      <strong>${item.amount}</strong>
      <p>${matches?'This request matches the trip record. Save a local review only.':'The trip record names a different requester, purpose and ID.'}</p>
      <div class="pp-actions">
        <button autofocus data-cancel>Cancel</button>
        ${matches?'<button class="pp-primary" data-save>Save review</button>':'<button data-trip>View request 92</button>'}
      </div>
      <button data-change>Simulate withdrawal</button>
    </dialog>`:''}
  </section>`
}

function bindRequestReview(scene,state,draw) {
  const root = scene.querySelector('.pp-requests')
  const dialog = root.querySelector('dialog')
  const {flow:f,step} = state
  function render(selector) {
    if (dialog?.open) dialog.close()
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight||target.ariaExpanded==='true') target.scrollIntoView({block:'center'})
  }
  root.onkeydown = event=>{
    if (event.key==='Escape'&&!dialog?.open&&state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('select' in d||'trip' in d) {
      state.step = 'trip' in d?ticketRequests.findIndex(item=>item.id===tripRecord.id):Number(d.select)
      return render('[data-select="'+state.step+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('review' in d) return dialog.showModal()
    if ('cancel' in d) return dialog.close()
    if ('change' in d) {
      f.status[step] = 'Changed'
      return render('[data-reload]')
    }
    if ('reload' in d) {
      f.status[step] = 'Withdrawn'
      return render('[data-replay]')
    }
    if ('save' in d&&dialog.open&&f.status[step]==='Open') {
      f.status[step] = 'Reviewed'
      return render('[data-undo]')
    }
    if ('undo' in d||'replay' in d) {
      f.status[step] = 'Open'
      render('[data-review]')
    }
  }
}
