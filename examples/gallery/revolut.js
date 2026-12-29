const sampleWallets = [
  {name:'Daily',currency:'GBP',balance:'£310.00',entries:[
    ['Books','−£28.00','Paper & Ink','Card purchase'],
    ['Lunch','−£11.50','Market café','Contactless'],
  ]},
  {name:'Travel',currency:'EUR',balance:'€820.00',entries:[
    ['Rail ticket','−€42.00','Central station','Online purchase'],
    ['Museum','−€14.00','Harbor Gallery','Card purchase'],
  ]},
]

function accountWallet(state,labels) {
  const {flow:f,ux,step,alternate} = state
  f.version ??= 0
  f.snapshot ??= {index:0,version:0}
  const account = sampleWallets[step]
  const ready = f.snapshot.index===step&&f.snapshot.version===f.version
  const pending = f.held?.version===f.version
  const identity = a=>a.name+' · '+a.currency
  const display = value=>alternate?'<span class="rv-mask" role="img" aria-label="Amount hidden">••••</span>':value
  const row = ([title,amount,merchant,method],i)=>{
    const open = f.entry===i
    return `<section class="rv-line">
      <button data-record="${i}" aria-expanded="${open}" aria-controls="rv-detail-${i}">
        <span>${title}</span><strong>${display(amount)}</strong><span aria-hidden="true">${open?'−':'+'}</span>
      </button>
      ${open?`<div class="rv-detail" id="rv-detail-${i}">
        <span>${merchant} · ${method}</span>
        <span>${account.currency} · ${display(amount)}</span>
      </div>`:`<div id="rv-detail-${i}" hidden></div>`}
    </section>`
  }
  return `<section class="work rv-wallet" data-wallet="${step}">
    <div class="brandbar"><strong>Revolut</strong><button data-view="info">Wallet notes</button></div>
    <div class="rv-wrap">
      <div class="rv-top">
        <h2>My accounts</h2>
        ${ux?`<button data-alternate aria-pressed="${alternate}">${alternate?labels.undo:labels.action}</button>`:
          alternate?'<button data-reveal>Reveal amounts</button>':''}
      </div>
      <div class="rv-pick" role="group" aria-label="Choose account">
        ${sampleWallets.map((a,i)=>`<button data-account="${i}" aria-pressed="${i===step}">${identity(a)}</button>`).join('')}
      </div>
      <section class="rv-hero">
        <div class="decision-note" role="status">
          <span>${identity(account)}</span>
          <strong>${ready?display(account.balance):pending?'Loading…':'Unavailable'}</strong>
          <p>${ready?(alternate?'Amounts hidden':'Available balance'):pending?'Waiting for this account.':'Could not load this account.'}</p>
          ${!ready&&!pending?'<button data-retry>Retry account</button>':''}
        </div>
        <div class="rv-card" aria-hidden="true">
          <svg viewBox="0 0 440 272" fill="none" preserveAspectRatio="xMidYMid slice">
            <defs><linearGradient id="rv-wave" x1="0" y1="0" x2="1" y2="1">
              <stop stop-color="#ffffff" stop-opacity=".05"/><stop offset=".5" stop-color="#fff" stop-opacity=".72"/>
              <stop offset="1" stop-color="#fff" stop-opacity=".08"/>
            </linearGradient></defs>
            <g stroke="url(#rv-wave)" stroke-width="1.8">
              ${Array.from({length:42},(_,i)=>`<path d="M-10 ${175+i*4}C150 ${300-i*5} 275 ${-170+i*8} 455 ${84+i*4}"/>`).join('')}
            </g>
            <rect x="33" y="105" width="52" height="40" rx="8" fill="#e2e2e7"/>
            <path stroke="#777a82" d="M33 119H49V105M33 132H49V145M85 119H69V105M85 132H69V145M49 119H69V132H49Z"/>
          </svg>
          <strong>Revolut</strong><span>${account.name} / ${account.currency}</span>
        </div>
      </section>
      <section class="rv-book">
        <h3>Activity · ${account.currency}</h3>
        ${ready?account.entries.map(row).join(''):`<p>${pending?'Loading activity…':'Activity unavailable'}</p>`}
      </section>
      <div class="rv-sim">
        <span>Sample accounts</span>
        <button data-delay aria-pressed="${!!f.delay}" ${f.held?'disabled':''}>Delay next switch</button>
        <button data-fail aria-pressed="${!!f.fail}">Fail next switch</button>
        ${f.held?`<button data-release>Release ${sampleWallets[f.held.index].currency} response</button>`:''}
        <p role="status">${f.notice||''}</p>
      </div>
    </div>
  </section>`
}

function bindAccountWallet(scene,state,draw) {
  const root = scene.querySelector('.rv-wallet')
  const {flow:f} = state
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  function accept(response) {
    if (response.version!==f.version||response.index!==state.step) {
      f.notice = 'Older response ignored. Current account kept.'
    } else {
      f.snapshot = response
      f.notice = ''
    }
  }
  root.onkeydown = event=>{
    if (event.key==='Escape'&&f.entry!=null) {
      event.preventDefault()
      root.querySelector('[data-record][aria-expanded=true]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('account' in d||'retry' in d) {
      const next = Number(d.account??state.step)
      if (next===state.step&&!('retry' in d)) return
      state.step = next
      f.entry = null
      f.notice = ''
      const response = {index:next,version:++f.version}
      if ('retry' in d) accept(response)
      else if (f.delay) {
        f.held = response
        f.delay = false
      } else if (f.fail) f.fail = false
      else accept(response)
      return render('[data-account="'+next+'"]')
    }
    if ('alternate' in d||'reveal' in d) {
      state.alternate = !state.alternate
      return render(state.ux?'[data-alternate]':'[data-account="'+state.step+'"]')
    }
    if ('record' in d) {
      const i = Number(d.record)
      f.entry = f.entry===i?null:i
      return render('[data-record="'+i+'"]')
    }
    if ('release' in d) {
      accept(f.held)
      delete f.held
      return render('[data-account="'+state.step+'"]')
    }
    if ('delay' in d||'fail' in d) {
      const delay = 'delay' in d&&!f.delay
      f.fail = 'fail' in d&&!f.fail
      f.delay = delay
      return render('fail' in d?'[data-fail]':'[data-delay]')
    }
  }
}
