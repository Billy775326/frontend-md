function deliveryTrace(state,labels) {
  const {flow:f,ux} = state
  f.delivery ??= 'Bounced'
  f.events ??= [
    ['09:00:00','a','Attempt 1 queued',1],
    ['09:00:01','b','Attempt 1 queued',1],
    ['09:00:04','a','Delivered',1],
    ['09:00:08','b','Temporary bounce · Mailbox full',1],
  ]
  const eligible = f.delivery==='Bounced'
  const unknown = f.delivery==='Unknown'
  const queued = f.delivery==='Queued'
  const number = state.step?2:1
  const feedback = unknown?'No acknowledgment for #88-b-2. Check the attempt before retrying.':
    queued?'Attempt 2 queued · b@example.org only':
    eligible?'Temporary bounce · Mailbox full. Retry is available.':
    state.step?'Attempt 2 delivered · Receipt #88-b-2':'Late receipt · Attempt 1 delivered. Retry canceled.'
  const rows = [['a','Delivered',1],['b',f.delivery,number]]
  const tracing = ux&&f.inspect
  const selected = tracing?'b':f.filter??'all'
  const events = f.events.filter(([,id])=>selected==='all'||selected===id)
  const current = tracing ? events.filter(([, , , attempt])=>attempt===number) : events
  return `<section class="work re-mail">
    <div class="brandbar"><strong>Resend</strong><button data-view="info">Message details</button></div>
    <div class="re-content">
      <span class="re-kicker">Transactional / Message #88</span>
      <h2>Delivery events</h2>
      <p>Your weekly report · May 5, 2027 · UTC</p>
      <div class="re-split">
        <section class="re-envelope">
          <h3>Recipients</h3>
          <div class="re-directory">
            ${rows.map(([id,status,n])=>`<div class="re-address" data-address="${id}">
              <b>${id}@example.org</b><span data-status="${status}">${status}</span>
              <small>${n} ${n===1?'attempt':'attempts'} · #88-${id}-${n}</small>
            </div>`).join('')}
          </div>
          <div role="status" class="re-feedback">${feedback}</div>
          ${ux?`<div class="decision-note">
            <button data-alternate aria-expanded="${!!state.alternate}">${state.alternate?labels.undo:labels.action}</button>
            ${state.alternate?`<div class="re-scope">
              <b>Message #88</b>
              <p>${eligible?'1 eligible · b@example.org':'0 eligible · '+(queued?'Waiting for delivery':unknown?'Unconfirmed attempt':'All delivered')}</p>
              <small>${eligible?'Next attempt · #88-b-2':'No further retry'}</small>
            </div>`:''}
            ${!eligible?`<button data-inspect>Trace #88-b-${number}</button>`:''}
            ${!eligible?`<p>${queued?'Queue accepted. Delivery is still pending.':unknown?'Do not repeat a request with an unknown result.':'No additional send is needed.'}</p>`:''}
          </div>`:''}
          <div class="re-actions">
            ${eligible?'<button class="re-primary" data-retry>Retry failed recipient</button>':''}
            ${unknown?'<button class="re-primary" data-check>Check attempt #88-b-2</button>':''}
            ${queued?'<button class="re-primary" data-replay>Replay delivery</button>':''}
            ${!unknown&&!eligible&&!queued?'<button data-receipt>Replay receipt</button>':''}
          </div>
          ${f.duplicate?'<p role="status">Duplicate receipt ignored. Attempt counts unchanged.</p>':''}
        </section>
        <section class="re-trail">
          <h3>${tracing?'Attempt #88-b-'+number:'Event history'}</h3>
          ${tracing?'<button data-return-log>Back to recipients</button>':`
          <div class="re-actions" role="group" aria-label="Filter events">
            ${['all','a','b'].map(id=>`<button data-log="${id}" aria-pressed="${id===selected}">${id==='all'?'All events':id+'@example.org'}</button>`).join('')}
          </div>
          `}
          <ol>${current.map(([time,id,title])=>`<li>
            <time>${time}</time><div><b>${title}</b><small>${id}@example.org</small></div>
          </li>`).join('')}</ol>
        </section>
      </div>
      <div class="re-sim">
        <span>Local simulation · No email sent</span>
        ${eligible?`<button data-drop aria-pressed="${!!f.drop}">${f.drop?'Keep acknowledgment':'Lose acknowledgment'}</button>
          <button data-late>Receive late delivery</button>`:''}
        <button data-reset-mail>Reset example</button>
      </div>
    </div>
  </section>`
}

function bindDeliveryTrace(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.re-mail')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function record(delivery,time,title,target) {
    f.delivery = delivery
    f.events.push([time,'b',title,state.step?2:1])
    return render(target)
  }
  root.onkeydown = event=>{
    if (event.key==='Escape'&&state.ux&&f.inspect) {
      event.preventDefault()
      return root.querySelector('[data-return-log]').click()
    }
    if (event.key==='Escape'&&state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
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
    if ('inspect' in d) {
      f.inspect = true
      return render('[data-return-log]')
    }
    if ('returnLog' in d) {
      f.inspect = false
      return render('[data-inspect]')
    }
    if ('log' in d) {
      f.filter = d.log
      return render('[data-log="'+d.log+'"]')
    }
    if ('resetMail' in d) {
      state.step = 0
      state.flow = {}
      state.alternate = false
      return render('[data-retry]')
    }
    if ('drop' in d) {
      f.drop = !f.drop
      return render('[data-drop]')
    }
    if ('late' in d&&f.delivery==='Bounced') {
      return record('Delivered','09:01:00','Delivery confirmed · Attempt 1','[data-receipt]')
    }
    if ('retry' in d&&f.delivery==='Bounced'&&!state.step) {
      state.step = 1
      if (f.drop) return record('Unknown','09:02:00','Acknowledgment lost · #88-b-2','[data-check]')
      return record('Queued','09:02:00','Attempt 2 queued','[data-replay]')
    }
    if ('check' in d&&f.delivery==='Unknown') {
      return record('Queued','09:02:03','Attempt 2 queued · Verified','[data-replay]')
    }
    if ('replay' in d&&f.delivery==='Queued') {
      return record('Delivered','09:02:09','Delivery confirmed · Attempt 2','[data-receipt]')
    }
    if ('receipt' in d&&f.delivery==='Delivered') {
      f.duplicate = true
      return render('[data-receipt]')
    }
  }
}
