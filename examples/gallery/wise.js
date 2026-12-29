function quotePence(value) {
  if (!/^\d{1,4}(?:\.\d{1,2})?$/.test(value)) return null
  const [whole,fraction=''] = value.split('.')
  const pence = Number(whole)*100+Number(fraction.padEnd(2,'0'))
  return pence>=500?pence:null
}

function sampleTerms(f,version) {
  const amount = quotePence(f.amount)
  if (amount===null) return null
  const fee = version%2?400:300
  const net = amount-fee
  return {amount,fee,net,received:Math.round(net*120/100),version}
}

function wiseAmounts(terms) {
  return `£${(terms.amount/100).toFixed(2)} GBP → €${(terms.received/100).toFixed(2)} EUR`
}

function quoteResult(state,labels) {
  const {flow:f,alternate,ux} = state
  const terms = sampleTerms(f,f.version-Number(f.reference))
  if (!terms) return '<p id="ws-error" role="alert">Enter £5 to £9,999.99 using a decimal point and up to two decimals.</p>'
  const prior = f.version?sampleTerms(f,f.version-1):null
  const valid = !f.expired&&!f.reference
  const pounds = n=>'£'+(n/100).toFixed(2).replace(/\.00$/,'')
  const euros = n=>'€'+(n/100).toFixed(2)
  const delta = prior?terms.received-prior.received:0
  return `<div class="ws-terms" role="status">
      <div><span>Fee · GBP</span><strong>${pounds(terms.fee)}</strong></div>
      <div><span>Sample rate</span><strong>£1 = €1.20</strong></div>
      <div><span>Quote Q${terms.version+1}</span><strong class="${valid?'ws-active':'ws-expired'}">${valid?'Ready for review':'Expired'}</strong></div>
    </div>
    <div class="ws-value"><span>Recipient gets · EUR</span><strong>${euros(terms.received)}</strong></div>
    ${ux?`<div class="decision-note">
      ${prior&&!f.reference?`<p>Fee ${pounds(prior.fee)} → ${pounds(terms.fee)} · Rate unchanged</p>
        <strong>Recipient change · ${delta<0?'−':'+'}${euros(Math.abs(delta))}</strong>`:''}
      <button data-alternate aria-expanded="${alternate}" aria-controls="ws-formula">${alternate?labels.undo:labels.action}</button>
      <div id="ws-formula" ${alternate?'':'hidden'}>
        <p>${pounds(terms.amount)} − ${pounds(terms.fee)} = ${pounds(terms.net)}</p>
        <strong>${pounds(terms.net)} × 1.20 = ${euros(terms.received)}</strong>
      </div>
    </div>`:''}
    ${f.reference?'<p>Previous terms · Reference only</p>':f.failed?'<p role="alert">Refresh failed. The quote is still expired. Try again.</p>':
      f.reviewed?'<p role="status">Terms reviewed · No money sent</p>':valid?'<p>Updated terms · Review before continuing.</p>':'<p>Refresh to review current terms.</p>'}
    <div class="ws-actions">
      ${f.reference?`<button data-current>Return to latest quote</button>`:valid?`
        <button data-review class="ws-primary" aria-haspopup="dialog">${f.reviewed?'Review again':'Review updated terms'}</button>
        <button data-previous>View expired quote</button>`:`
        <button data-refresh class="ws-primary">Refresh expired quote</button>
        <button data-review disabled>Review updated terms</button>
        <label><input type="checkbox" ${f.fail?'checked':''}>Fail next refresh</label>`}
    </div>`
}

function transferQuote(state,labels) {
  const {flow:f} = state
  f.amount ??= '100.00'
  f.version ??= 0
  f.expired ??= true
  f.reference ??= false
  if (labels) f.labels = labels
  return `<section class="work ws-quote">
    <div class="brandbar"><strong>Wise</strong><button data-view="info">Quote details</button></div>
    <div class="ws-body">
      <div class="ws-title">
        <h2>Transfer quote</h2>
        <p>British pounds to euros</p>
        <span>Fictional rates · No money sent</span>
      </div>
      <section class="ws-panel">
        <label for="ws-input">You send · GBP</label>
        <div class="ws-in"><span>£</span><input id="ws-input" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="ws-help"></div>
        <p id="ws-help">£5 to £9,999.99 · Up to two decimals</p>
        <div class="ws-result">${quoteResult(state,labels)}</div>
      </section>
    </div>
    <dialog aria-labelledby="ws-title">
      <h3 id="ws-title">Review quote</h3>
      <div class="ws-summary"></div>
      <div class="ws-actions">
        <button autofocus data-cancel>Cancel</button>
        <button class="ws-primary" data-accept>Mark reviewed</button>
        <button data-expire>Simulate expiry</button>
      </div>
    </dialog>
  </section>`
}

function bindTransferQuote(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.ws-quote')
  const dialog = root.querySelector('dialog')
  const input = root.querySelector('#ws-input')
  input.value = f.amount
  function validate() {
    const invalid = quotePence(f.amount)===null
    input.setAttribute('aria-invalid',String(invalid))
    input.setAttribute('aria-describedby',invalid?'ws-help ws-error':'ws-help')
  }
  validate()
  function render(selector) {
    if (dialog.open) dialog.close()
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight||target.ariaExpanded==='true') target.scrollIntoView({block:'center'})
  }
  input.oninput = event=>{
    event.stopPropagation()
    f.amount = input.value
    f.expired = true
    f.reference = f.reviewed = f.failed = false
    f.version = state.step = 0
    root.querySelector('.ws-result').innerHTML = quoteResult(state,f.labels)
    validate()
  }
  root.onchange = event=>{
    event.stopPropagation()
    if (event.target.type==='checkbox') f.fail = event.target.checked
  }
  root.onkeydown = event=>{
    if (dialog.open||event.isComposing) return
    if (event.key==='Escape'&&state.alternate&&state.ux&&root.querySelector('[data-alternate]')) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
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
    if ('refresh' in d) {
      f.failed = !!f.fail
      f.fail = false
      if (f.failed) return render('[data-refresh]')
      f.version++
      state.step = 1
      f.expired = f.reviewed = false
      return render('[data-review]')
    }
    if ('previous' in d||'current' in d) {
      f.reference = !f.reference
      state.step = Number(!f.reference)
      return render(f.reference?'[data-current]':'[data-previous]')
    }
    if ('review' in d&&!f.expired&&!f.reference) {
      const terms = sampleTerms(f,f.version)
      dialog.querySelector('.ws-summary').innerHTML = `<strong>${wiseAmounts(terms)}</strong>
        <p>Q${terms.version+1} · Fee £${terms.fee/100} · £1 = €1.20</p><p>Review only. No money will be sent.</p>`
      return dialog.showModal()
    }
    if ('cancel' in d) return dialog.close()
    if ('expire' in d) {
      f.expired = true
      f.reviewed = false
      return render('[data-refresh]')
    }
    if ('accept' in d&&dialog.open&&!f.expired&&!f.reference) {
      f.reviewed = true
      render('[data-review]')
    }
  }
}
