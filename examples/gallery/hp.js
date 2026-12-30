function notebookRecord({step,flow}) {
  const model = step ? 14 : 13
  const os = flow.os ?? 5
  const code = 'ST-' + model + '0'
  const driver = os === 5 ? (step ? '14B' : '13A') : (step ? null : '13L')
  return {model,os,code,driver}
}

function driverDesk(state,labels) {
  const {flow:f,ux} = state
  const {model,os,code} = notebookRecord(state)
  const editing = ux && f.editing
  const choices = (name,values,selected,prefix)=>values.map(value=>
    `<button data-${name}="${value}" aria-pressed="${selected===value}">${prefix} ${value}</button>`).join('')
  return `<section class="work hp-drivers">
    <div class="brandbar"><strong>hp</strong><span>Support / Notebooks</span><button data-view="info">Installation notes</button></div>
    <div class="hp-hero">
      <div>
        <h2>Software and drivers</h2>
        <p>Find the wireless driver for your Studio notebook.</p>
        <div class="hp-options" role="group" aria-label="Notebook model">
          <b>Model</b>${choices('model',[13,14],editing?null:model,'Studio')}
        </div>
        <div class="hp-options" role="group" aria-label="Operating system">
          <b>Operating system</b>${choices('os',[5,4],os,'Desktop OS')}
        </div>
        ${ux?`<form class="hp-lookup">
          <label for="hp-product">Or enter the product number</label>
          <input id="hp-product" maxlength="16" autocomplete="off" spellcheck="false" aria-describedby="hp-tip hp-error">
          <button data-find>Find model</button>
          <span id="hp-tip">Look underneath for ST-130 or ST-140.</span>
          <span id="hp-error" role="alert"></span>
        </form>`:''}
      </div>
      <div class="hp-product">
        <svg viewBox="0 0 520 370" aria-hidden="true">
          <defs>
            <linearGradient id="hp-metal" x2="0" y2="1"><stop stop-color="#fafafa"/><stop offset=".6" stop-color="#b0b9c6"/><stop offset="1" stop-color="#616871"/></linearGradient>
            <linearGradient id="hp-wall" x1="0" y1="1" x2=".9" y2="0"><stop stop-color="#040d3a"/><stop offset=".45" stop-color="#024ad8"/><stop offset="1" stop-color="#73e8ff"/></linearGradient>
            <clipPath id="hp-lid"><rect x="72" y="52" width="376" height="226" rx="4"/></clipPath>
          </defs>
          <ellipse cx="260" cy="315" rx="235" ry="9" fill="#13396e" opacity=".14"/>
          <rect x="64" y="42" width="392" height="250" rx="10" fill="#121418" stroke="url(#hp-metal)" stroke-width="3"/>
          <circle cx="260" cy="47" r="2" fill="#626571"/>
          <g clip-path="url(#hp-lid)">
            <path fill="url(#hp-wall)" d="M72 52H448V278H72Z"/>
            <path fill="#4aaaff" d="M-30 220C230 330 210 -40 490 72C228 92 355 322 -30 310Z"/>
            <path fill="#b5ebff" d="M-30 280C270 318 240 13 490 72C255 69 339 388 -30 310Z"/>
            <path fill="url(#hp-wall)" d="M-30 296C300 370 218 48 490 72L500 300Z"/>
            <path fill="#032c94" d="M135 300C349 290 289 42 531 82L502 333Z"/>
            <path fill="#1465f7" d="M210 310C392 265 316 98 514 71L498 129Q418 91 362 279Z"/>
          </g>
          <path fill="url(#hp-metal)" d="M64 290H456L494 307Q493 316 472 316H48Q27 316 26 307Z"/>
          <path fill="#606876" d="M76 292H444L459 300H61Z"/>
          <path fill="#b6bec7" d="M210 302H310L319 307H201Z"/>
          <path stroke="#fff" d="M29 307H492"/>
        </svg>
        <span>${editing?'Studio series':`Studio ${model}　 /　 ${code}`}</span>
      </div>
    </div>
    ${driverResult(state,labels)}
  </section>`
}

function driverResult(state,labels) {
  const {flow:f,ux,alternate} = state
  const {model,os,code,driver} = notebookRecord(state)
  const editing = ux && f.editing
  const check = ux && alternate
  return `<div class="hp-result" aria-label="Driver selection" role="region">
      <div class="hp-row">
        <div role="status" tabindex="-1">
          <span>Network　 /　 Wireless LAN</span>
          <h3>${editing?'Check the product number':driver?'Driver '+driver:'No compatible driver'}</h3>
          <p>${editing?'Find a model or select one above.':`Studio ${model} · Desktop OS ${os}`}</p>
        </div>
        <div class="hp-actions">
          ${!editing&&driver?`<button data-save>Save Studio ${model} list</button>`:''}
          ${ux&&!editing?`<button data-alternate aria-expanded="${check}">${check?labels.undo:labels.action}</button>`:''}
        </div>
      </div>
      ${editing?'':driver?`<p class="hp-hint">Text file only · No software included</p>`:
        `<p class="hp-hint">Studio 14 requires Desktop OS 5.${ux?' Check the installed version first.':''}</p>
        ${ux?'<button data-recover>Check Desktop OS 5</button>':''}`}
      ${ux&&!editing?`<div class="decision-note">
        ${check?`<strong>${model} → ${driver||'No match'}</strong>　${code} · Desktop OS ${os}`:
        `${driver?'Matched':'Unavailable'} for ${code} · Desktop OS ${os}`}
      </div>`:''}
      <div role="status" data-receipt>${f.receipt||''}</div>
    </div>`
}

function bindDriverDesk(scene,state,draw) {
  const root = scene.querySelector('.hp-drivers')
  const f = state.flow
  const input = root.querySelector('#hp-product')
  const refresh = selector=>{
    draw()
    scene.querySelector('.hp-drivers '+selector).focus()
  }
  const selectModel = model=>{
    state.step = Number(model===14)
    f.editing = false
    delete f.draft
    delete f.invalid
    delete f.receipt
  }
  if (input) {
    input.value = f.draft ?? notebookRecord(state).code
    const error = root.querySelector('#hp-error')
    const showError = ()=>{
      f.invalid = true
      error.textContent = 'No model found. Check the number or choose a Studio model.'
      input.setAttribute('aria-invalid','true')
    }
    if (f.invalid) showError()
    input.oninput = ()=>{
      delete f.invalid
      delete f.receipt
      f.draft = input.value
      input.removeAttribute('aria-invalid')
      error.textContent = ''
      if (f.editing) return
      // Preserve the input node and its selection during IME composition.
      f.editing = true
      const pending = document.createElement('template')
      pending.innerHTML = driverResult(state,null)
      root.querySelector('.hp-result').replaceWith(pending.content.querySelector('.hp-result'))
      root.querySelector('.hp-product span').textContent = 'Studio series'
      root.querySelectorAll('[data-model]').forEach(button=>button.setAttribute('aria-pressed','false'))
    }
    input.form.onsubmit = event=>{
      event.preventDefault()
      const value = input.value.trim().toUpperCase()
      if (!['ST-130','ST-140'].includes(value)) {
        showError()
        return input.focus()
      }
      selectModel(value==='ST-140'?14:13)
      refresh('.hp-result [tabindex]')
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.model) {
      selectModel(Number(d.model))
      return refresh('[data-model="'+d.model+'"]')
    }
    if (d.os || 'recover' in d) {
      delete f.receipt
      f.os = Number(d.os || 5)
      return refresh(d.os?'[data-os="'+d.os+'"]':'.hp-result [tabindex]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('save' in d) {
      const {code,model,os,driver} = notebookRecord(state)
      if (!driver || (state.ux && f.editing)) return
      const link = document.createElement('a')
      link.download = `${code}-OS${os}-${driver}.txt`
      link.href = 'data:text/plain;charset=utf-8,'+encodeURIComponent(
        `Studio ${model} (${code})\nDesktop OS ${os}\nWireless LAN · Driver ${driver}\n`)
      link.click()
      f.receipt = 'Requested '+link.download
      root.querySelector('[data-receipt]').textContent = f.receipt
    }
  }
}
