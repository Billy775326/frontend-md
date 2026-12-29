function alertDraft(state) {
  const {flow:f,step} = state
  const currency = f.currency
  const text = f.drafts[currency].trim()
  const [whole,part=''] = text.split('.')
  const value = /^\d{1,6}(?:\.\d{1,2})?$/.test(text)?Number(whole)*100+Number(part.padEnd(2,'0')):0
  const format = cents=>(currency==='USD'?'$':'€')+(cents/100).toFixed(2).replace(/\.00$/,'')
  const sentence = value?'Notify me when AUR '+(step?'falls below ':'rises above ')+format(value)+' '+currency+'.':''
  const samples = [-1,1,0].map(delta=>{
    const price = value+delta
    const amount = format(price)
    const hit = step?price<value:price>value
    const result = delta===0?'Equal · no alert':amount+' · '+(hit?'Would trigger':'No alert')
    return {amount,hit,result}
  })
  return {sentence,samples}
}

function alertPreview(state) {
  const {flow:f,ux,alternate,step} = state
  const {sentence,samples} = alertDraft(state)
  const selected = samples[f.sample]
  const active = Boolean(sentence)
  const matches = active&&sentence===f.saved
  return `<h3>Rule preview</h3>
    <div class="decision-note" role="status">${sentence||'Enter a valid threshold to preview the rule.'}</div>
    ${active&&ux?`<div class="kr-scale" aria-hidden="true">
      <div class="${step?'kr-hot':''}">Below</div><b>=</b><div class="${step?'':'kr-hot'}">Above</div>
    </div>
    <p class="kr-boundary">Nearest triggering quote · <strong>${samples[step?0:1].amount}</strong>. Equality is excluded.</p>`:''}
    ${active?`<fieldset>
      <legend>Try a sample quote · ${f.currency}</legend>
      <div class="kr-samples">${samples.map((sample,i)=>`<label><input type="radio" name="quote" value="${i}" ${i===f.sample?'checked':''}>${sample.amount}</label>`).join('')}</div>
    </fieldset>
    <p class="kr-result" role="status">${selected.result}</p>`:''}
    ${ux&&alternate?`<div id="kr-test">
      <strong>Boundary test</strong>
      ${active?[0,2,1].map(i=>`<div class="kr-line"><span>${['Below','Above','Equal'][i]}</span><b>${samples[i].amount} · ${samples[i].hit?'Alert':'No alert'}</b></div>`).join(''):'<p>Correct the amount to run the test.</p>'}
    </div>`:''}
    <div class="kr-review">
      ${f.review?`<h3>${f.saved?'Replace saved rule?':'Confirm rule'}</h3><p>${sentence}</p>
        <div class="kr-buttons"><button class="kr-main" data-save>Save locally</button><button data-cancel>Cancel</button></div>`:
        `<button class="kr-main" data-review ${!active||matches?'disabled':''}>${matches?'Rule saved':'Review rule'}</button>`}
    </div>
    ${f.saved?`<section class="kr-saved" data-saved tabindex="-1"><strong>Saved rule</strong><p>${f.saved}</p><button data-delete>Remove saved rule</button></section>`:''}
    ${f.removed?'<p>Rule removed.</p><button data-undo>Undo removal</button>':''}`
}

function thresholdAlert(state,labels) {
  const {flow:f,step,alternate,ux} = state
  f.drafts ??= {USD:'100',EUR:''}
  f.currency ??= 'USD'
  f.sample ??= 0
  return `<section class="work kr-alert">
    <div class="brandbar"><strong>kraken</strong><span>Markets / Alerts</span><button data-view="info">Alert details</button></div>
    <div class="kr-body">
      <h2>Price alert</h2>
      <p>Fictional pair · Local preview only. Notifications are off.</p>
      <div class="kr-grid">
        <section class="kr-panel">
          <div class="kr-pair"><b aria-hidden="true">A</b><h3>AUR / ${f.currency}</h3></div>
          <fieldset><legend>Quote currency</legend>
            <div class="kr-buttons">${['USD','EUR'].map(unit=>`<button data-currency="${unit}" aria-pressed="${unit===f.currency}">${unit}</button>`).join('')}</div>
          </fieldset>
          <fieldset><legend>Direction</legend>
            <div class="kr-buttons">${['Above','Below'].map((name,i)=>`<button data-direction="${i}" aria-pressed="${i===step}">${name}</button>`).join('')}</div>
          </fieldset>
          <label class="kr-label">Threshold (${f.currency})<input aria-describedby="kr-error" autocomplete="off" inputmode="decimal"></label>
          <div id="kr-error" role="alert"></div>
          <p>Use up to two decimal places. Each currency keeps its own amount.</p>
          ${ux?`<button data-alternate aria-expanded="${alternate}">${alternate?labels.undo:labels.action}</button>`:''}
        </section>
        <section class="kr-panel kr-preview">${alertPreview(state)}</section>
      </div>
    </div>
  </section>`
}

function bindThresholdAlert(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.kr-alert')
  const input = root.querySelector('[inputmode]')
  const preview = root.querySelector('.kr-preview')
  const validate = ()=>{
    const invalid = !alertDraft(state).sentence
    input.setAttribute('aria-invalid',String(invalid))
    root.querySelector('#kr-error').textContent = invalid?'Enter a value from 0.01 to 999999.99 in '+f.currency+'.':''
  }
  const render = selector=>{
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  input.value = f.drafts[f.currency]
  validate()
  input.oninput = ()=>{
    f.drafts[f.currency] = input.value
    f.review = false
    validate()
    preview.innerHTML = alertPreview(state)
  }
  root.onchange = event=>{
    if (event.target.name!=='quote') return
    f.sample = Number(event.target.value)
    const sample = alertDraft(state).samples[f.sample]
    root.querySelector('.kr-result').textContent = sample.result
  }
  root.onkeydown = event=>{
    if (event.isComposing) return
    if (event.key==='Enter'&&event.target===input) {
      event.preventDefault()
      root.querySelector('[data-review]')?.click()
    }
    if (event.key!=='Escape') return
    if (f.review) {
      event.preventDefault()
      root.querySelector('[data-cancel]').click()
    } else if (state.alternate&&state.ux) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.currency) {
      if (f.currency!==d.currency) f.review = false
      f.currency = d.currency
      return render('[data-currency="'+f.currency+'"]')
    }
    if ('direction' in d) {
      if (state.step!==Number(d.direction)) f.review = false
      state.step = Number(d.direction)
      return render('[data-direction="'+state.step+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('review' in d) {
      f.review = true
      return render('[data-save]')
    }
    if ('cancel' in d) {
      f.review = false
      return render('[data-review]')
    }
    if ('save' in d&&f.review&&alertDraft(state).sentence) {
      delete f.removed
      f.saved = alertDraft(state).sentence
      f.review = false
      return render('[data-saved]')
    }
    if ('delete' in d) {
      f.removed = f.saved
      delete f.saved
      f.review = false
      render('[data-undo]')
      return
    }
    if ('undo' in d) {
      f.saved = f.removed
      delete f.removed
      f.review = false
      render('[data-saved]')
    }
  }
}
