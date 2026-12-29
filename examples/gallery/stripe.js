const sampleInvoiceEvent = 'evt_demo_412'

function deliveryConsole(state,labels) {
  const {flow:f,ux,alternate} = state
  f.billing ??= [{number:1,time:'09:41:02',code:503,status:'Failed'}]
  f.open ??= [false,false]
  const current = f.billing.at(-1)
  const last = f.billing.findLast(a=>a.code)
  const pending = current.status==='Queued'
  const uncertain = current.status==='Unconfirmed'
  const allowed = current.status==='Failed'
  const summary = pending?'Billing retry queued':uncertain?'Billing response unknown':allowed?'Billing delivery failed':'Billing delivery confirmed'
  const orders = [{number:1,time:'09:41:01',code:200,status:'Delivered'}]
  const response = attempt=>attempt.code?attempt.code+' · '+attempt.time+' UTC':'No reply · '+attempt.time+' UTC'
  const row = (attempts,index)=>{
    const name = index?'billing':'orders'
    const latest = attempts.at(-1)
    const previous = index?last:orders[0]
    return `<section class="st-destination" data-domain="${name}">
      <div class="st-row">
        <div><span>Destination</span><strong>/${name}</strong></div>
        <div><span>Attempt ${latest.number}</span><strong data-state="${latest.status}">${latest.status}</strong></div>
        <div><span>Last HTTP · Attempt ${previous.number}</span><strong>${response(previous)}</strong></div>
        <div class="st-controls">
          <button data-history="${index}" aria-expanded="${f.open[index]}" aria-controls="st-log-${index}">${f.open[index]?'Hide':'Show'} /${name} log</button>
          ${index&&allowed?'<button data-queue class="st-primary">Retry /billing</button>':''}
          ${index&&uncertain?'<button data-reconcile class="st-primary">Check delivery log</button>':''}
        </div>
      </div>
      <div id="st-log-${index}" class="st-log" ${f.open[index]?'':'hidden'}>
        <h4>${sampleInvoiceEvent} → /${name}</h4>
        ${attempts.map(a=>`<p><span>#${a.number} · ${a.status}</span><span>${response(a)}${a.checked?' · Reconciled':''}</span></p>`).join('')}
      </div>
    </section>`
  }
  return `<section class="work st-event">
    <div class="st-sky">
      <div class="brandbar"><strong>stripe</strong><button data-view="info">Event payload</button></div>
      <div class="st-body"><span>Developers　/　Test mode</span>
        <h2>Webhook delivery</h2><p>invoice.created　·　${sampleInvoiceEvent}</p>
      </div>
    </div>
    <div class="st-body">
      <div class="st-stats">
        <div class="decision-note" role="status" tabindex="-1">
          <h3>${summary}</h3>
          <p>${pending?'Attempt '+current.number+' awaits a response.':uncertain?'Check for a recorded response before another send.':allowed?'HTTP 503 · Only /billing can be retried.':'Both destinations accepted this event.'}</p>
        </div>
        ${ux?`<button data-alternate aria-expanded="${alternate}" aria-controls="st-scope">${alternate?labels.undo:labels.action}</button>`:''}
      </div>
      ${ux?`<div id="st-scope" ${alternate?'':'hidden'}>
        <h4>Retry scope · ${sampleInvoiceEvent}</h4>
        <div class="st-pair">
          <div><strong>Excluded · /orders</strong><p>HTTP 200 on attempt 1.</p></div>
          <div><strong>${allowed?'Eligible':pending?'In queue':uncertain?'Check required':'Complete'} · /billing</strong>
          <p>${allowed?'Only this endpoint will receive attempt '+(current.number+1)+'.':pending?'Sending again is blocked while queued.':uncertain?'The last HTTP code is from an earlier attempt.':'No outstanding delivery.'}</p></div>
        </div>
      </div>`:''}
      <div class="st-list">${row(orders,0)}${row(f.billing,1)}</div>
      <div class="st-simulation">
        <h4>Local event simulator</h4>
        <p>No network requests. Times follow the sample event clock.</p>
        <div class="st-controls">
          ${pending?`<button data-result="200">Receive 200</button><button data-result="503">Receive 503</button>
            <button data-result="timeout">Simulate timeout</button>
            <button data-late>Replay previous response</button>`:''}
          ${current.number>1?'<button data-reset>Replay failure</button>':''}
        </div>
        <p role="status">${f.notice||''}</p>
      </div>
    </div>
  </section>`
}

function bindDeliveryConsole(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.st-event')
  const current = f.billing.at(-1)
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight||target.ariaExpanded==='true') target.scrollIntoView({block:'center'})
  }
  const clock = tick=>new Date(Date.UTC(2026,0,1,9,41,tick)).toISOString().slice(11,19)
  function resolve(number,result,checked=false) {
    if (number!==current.number) {
      f.notice = 'Ignored reply to attempt '+number+'. Attempt '+current.number+' is still queued.'
      return render('[data-late]')
    }
    const code = Number(result)||null
    Object.assign(current,{code,checked,time:clock(number*3),status:code===200?'Delivered':code===503?'Failed':'Unconfirmed'})
    f.notice = ''
    render(code===200?'[data-history="1"]':code===503?'[data-queue]':'[data-reconcile]')
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    const control = event.target.closest('button[aria-expanded=true]')||root.querySelector('button[aria-expanded=true]')
    if (control) {
      event.preventDefault()
      control.click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('history' in d) {
      f.open[d.history] = !f.open[d.history]
      return render('[data-history="'+d.history+'"]')
    }
    if ('queue' in d&&current.status==='Failed') {
      const number = current.number+1
      f.billing.push({number,status:'Queued',time:clock(number*3-1)})
      if (state.ux) f.open[1] = true
      state.step = 1
      return render('.decision-note')
    }
    if ('late' in d&&current.status==='Queued') return resolve(current.number-1,503)
    if ('result' in d&&current.status==='Queued') {
      if (d.result==='timeout') f.log = {number:current.number,code:200}
      return resolve(current.number,d.result)
    }
    if ('reconcile' in d&&current.status==='Unconfirmed') return resolve(f.log.number,f.log.code,true)
    if ('reset' in d) {
      state.step = 0
      state.flow = {}
      render('[data-queue]')
    }
  }
}
