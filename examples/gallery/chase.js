function accountOptions(state) {
  const amounts = [50000,75000,null]
  const plus = amounts[state.flow.scenario??0]
  return [
    {name:'Everyday',minimum:0,terms:'No minimum',purpose:'Daily spending'},
    {name:'Everyday Plus',minimum:plus,terms:plus===null?'Terms unavailable':'$'+plus/100+' minimum',purpose:'Spending with a balance requirement'},
  ]
}

function accountComparison(state,labels) {
  const {flow:f,step,alternate,ux} = state
  const options = accountOptions(state)
  const chosen = options[step]
  const missing = chosen.minimum===null
  function result(account) {
    if (account.minimum===null) return 'Comparison unavailable'
    if (f.cents===undefined) return ''
    const difference = f.cents-account.minimum
    if (!account.minimum) return 'No balance required'
    if (difference===0) return 'Exactly at minimum'
    return '$'+(Math.abs(difference)/100).toFixed(2)+(difference<0?' below minimum':' above minimum')
  }
  return `<section class="work cs-accounts">
    <div class="brandbar"><strong>CHASE</strong><span>Personal / Checking</span><button data-view="info">Account terms</button></div>
    <div class="cs-band"><div class="cs-inner">
      <div><h2>Choose an account</h2><p>Compare two fictional checking accounts in USD.</p></div>
      <svg viewBox="0 0 320 152" aria-hidden="true">
        <path d="M5 145L5 90 50 90 50 54 111 54 111 100 179 100 179 14 238 14 238 65 302 65 302 145Z" fill="#71b8ff"/>
        <path d="M18 145V109L88 63 158 109V145Z" fill="#fff"/>
        <path d="M76 145V111H104V145M140 145V92L205 51 270 92V145Z" fill="#0a4386"/>
        <path d="M185 145V105H222V145M58 12H98V27H58Z" fill="#fff"/>
        <path d="M140 143H320M0 145H140M29 108L88 69 146 108" stroke="#fff" stroke-width="4" fill="none"/>
      </svg>
    </div></div>
    <div class="cs-inner cs-body">
      <h3>Compare balance requirements</h3>
      <div class="cs-options">
        ${options.map((item,i)=>`<section class="cs-option" data-current="${step===i}">
          <div class="cs-row"><button data-option="${i}" aria-pressed="${step===i}">${item.name}</button>
            ${step===i?'<strong>✓ Selected</strong>':''}</div>
          <p>${item.purpose}</p>
          <div class="cs-terms"><span>Minimum balance</span><b>${item.terms}</b></div>
        </section>`).join('')}
      </div>
      <div class="cs-row decision-note">
        <strong role="status">${chosen.name} selected · ${chosen.terms}</strong>
        ${ux?`<button data-alternate aria-controls="cs-check" aria-expanded="${alternate}">${alternate?labels.undo:labels.action}</button>`:''}
      </div>
      ${ux?`<div id="cs-check" ${alternate?'':'hidden'}>
        <form novalidate>
          <label>Example balance (USD)<input inputmode="decimal" autocomplete="off" aria-describedby="cs-error"></label>
          <button class="cs-blue">Compare amount</button>
        </form>
        <div role="alert" id="cs-error">${f.invalid?'Enter 0 to 999999.99 with up to two decimal places.':''}</div>
        <div role="status">${options.map((item,i)=>`<div class="cs-row cs-result" data-current="${i===step}">
          <span>${item.name} · ${item.terms}</span><strong>${result(item)}</strong></div>`).join('')}</div>
      </div>`:''}
      <div class="cs-review">
        ${f.changed&&!missing?'<p role="alert">'+f.changed+'</p>':''}
        ${missing?'<p role="alert">Plus terms are unavailable. Choose Everyday or restore the sample terms.</p>':''}
        ${f.finished?`<div tabindex="-1" data-done role="status"><h3>Example complete</h3><p>${chosen.name} · ${chosen.terms}. No application was sent.</p></div>
          <button data-return>Return to comparison</button>`:
        f.review?`<h3>Check your selection</h3>
          <p data-summary>${chosen.name} · ${chosen.terms}</p>
          <label class="cs-ack"><input type="checkbox" ${f.ack?'checked':''}>I reviewed this account and its minimum.</label>
          <div class="cs-actions"><button class="cs-green" data-finish ${!f.ack?'disabled':''}>Finish example</button>
            <button data-return>Back to comparison</button></div>`:
        `<div class="cs-row"><span>Practice only. No personal details needed.</span>
          <button data-enter class="cs-green" ${missing?'disabled':''}>Review ${chosen.name}</button></div>`}
      </div>
      <div class="cs-samples">
        <button data-settings aria-expanded="${!!f.settings}" aria-controls="cs-terms">Sample terms</button>
        <div id="cs-terms" ${f.settings?'':'hidden'}><p>Change the fictional Plus minimum</p>
          <div class="cs-actions">${['Original $500','Revised $750','Unavailable'].map((name,i)=>
            `<button data-scenario="${i}" aria-pressed="${(f.scenario??0)===i}">${name}</button>`).join('')}</div>
        </div>
      </div>
    </div>
  </section>`
}

function bindAccountComparison(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.cs-accounts')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  function resetReview(message='') {
    f.changed = message
    f.ack = f.review = f.finished = false
  }
  const field = root.querySelector('[inputmode]')
  if (field) {
    field.value = f.draft??'500'
    field.setAttribute('aria-invalid',String(!!f.invalid))
    field.oninput = ()=>{
      f.draft = field.value
      f.invalid = false
      delete f.cents
      field.setAttribute('aria-invalid','false')
      root.querySelector('#cs-error').textContent = ''
      root.querySelectorAll('.cs-result strong').forEach(el=>{el.textContent=''})
    }
    field.form.onsubmit = event=>{
      event.preventDefault()
      const value = field.value.trim()
      f.invalid = !/^\d{1,6}(?:\.\d{1,2})?$/.test(value)
      if (!f.invalid) {
        const [whole,part=''] = value.split('.')
        f.cents = Number(whole)*100+Number(part.padEnd(2,'0'))
      }
      render('[inputmode]')
    }
  }
  const ack = root.querySelector('[type=checkbox]')
  if (ack) ack.onchange = ()=>{
    f.ack = ack.checked
    root.querySelector('[data-finish]').disabled = !f.ack
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing) return
    if (event.target.closest('#cs-check,[data-alternate]')&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    } else if (event.target.closest('.cs-samples')&&f.settings) {
      event.preventDefault()
      root.querySelector('[data-settings]').click()
    } else if (event.target.closest('.cs-review')&&f.review) {
      event.preventDefault()
      root.querySelector('[data-return]').click()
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
    if ('settings' in d) {
      f.settings = !f.settings
      return render('[data-settings]')
    }
    if ('option' in d) {
      if (Number(d.option)!==state.step) {
        resetReview(f.review?'Selection changed. Review the new account.':'')
        state.step = Number(d.option)
      }
      return render('[data-option="'+state.step+'"]')
    }
    if ('scenario' in d) {
      const previous = accountOptions(state)[1]
      f.scenario = Number(d.scenario)
      const current = accountOptions(state)[1]
      if (state.step&&previous.minimum!==current.minimum) {
        resetReview(previous.minimum===null?'Plus terms restored. Review the '+current.terms+'.':
          'Plus terms changed from '+previous.terms+' to '+current.terms+'. Review again.')
      }
      return render('[data-scenario="'+f.scenario+'"]')
    }
    if ('enter' in d) {
      f.changed = ''
      f.review = true
      return render('[type=checkbox]')
    }
    if ('return' in d) {
      resetReview()
      return render('[data-enter]')
    }
    if ('finish' in d&&f.ack&&f.review&&accountOptions(state)[state.step].minimum!==null) {
      f.finished = true
      f.ack = f.review = false
      render('[data-done]')
    }
  }
}
