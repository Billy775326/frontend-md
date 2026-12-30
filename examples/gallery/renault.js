const cityWheels = [{name:'Sport',size:19},{name:'Touring',size:17}]

function cityPacks(state,labels) {
  const {ux,step,alternate,flow:f} = state
  const current = f.installed ?? 0
  const installed = cityWheels[current]
  const next = cityWheels[1-current]
  const price = current?0:f.price ?? 240
  const stale = step && f.quoted!==price
  const quote = `€${price}`
  const compare = ux && alternate
  const wheel = i=>`<div>
    <svg viewBox="-50 -50 100 100" width="76" height="76" aria-hidden="true">
      <circle r="49" fill="#181818"/>
      <g transform="scale(${cityWheels[i].size/19})">
        <circle r="38" stroke="silver" stroke-width="3" fill="#333"/>
        ${Array.from({length:i?8:5},(_,n)=>`<path transform="rotate(${n*360/(i?8:5)})" d="M-4 -6L-8 -36H1L6 -6Z" fill="#ddd"/>`).join('')}
        <circle r="8" fill="#111" stroke="#aaa"/>
      </g>
    </svg>
    <strong>${cityWheels[i].name} · ${i===current?'Installed':'Proposed'}</strong>
    <span>${cityWheels[i].size} in</span>
  </div>`
  return `<section class="work city-packs">
    <div class="brandbar"><strong><svg width="32" height="40" viewBox="0 0 32 40" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 1L2 20l14 19 14-19L16 1M13 5l11 15-11 15M19 5L8 20l11 15"/></svg>Renault</strong><button data-view="info">Package details</button></div>
    <div class="city-layout">
      <div class="city-model"><h2>City edition</h2><div class="city-car" role="img" aria-label="Illustrative yellow city hatchback"></div><span>Model illustration · Wheel designs vary</span></div>
      <div class="city-options">
        <h3>Wheel package</h3>
        <div class="city-current"><strong>Current · ${installed.name}</strong><span>${installed.size} in wheels</span></div>
        <div role="status">${f.notice || ''}</div>
        ${ux?`<div class="decision-note">
          <button data-alternate aria-expanded="${compare}" aria-controls="city-wheels">${compare?labels.undo:labels.action}</button>
          <div id="city-wheels" ${compare?'':'hidden'}>${wheel(current)}${wheel(1-current)}</div>
        </div>`:''}
        ${step?`<div class="city-review">
          <h4>Replace ${installed.name.toLowerCase()} wheels?</h4>
          ${ux?`<dl><dt>Remove</dt><dd>${installed.name} · ${installed.size} in</dd><dt>Fit</dt><dd>${next.name} · ${next.size} in</dd></dl>
            <p>Only one wheel set fits. Body colour stays yellow.</p>`:`<p>${next.name} includes ${next.size} in wheels.</p>`}
          ${stale?`<p role="alert">Quote changed from €${f.quoted} to ${quote}. Review the new price before confirming.</p>
            <button data-review>Review ${quote} quote</button>`:`<p>Replacement cost · ${quote}</p>`}
          ${!current && !f.price?'<button data-refresh>Refresh quote</button>':''}
          <button data-confirm ${stale?'disabled':''}>Confirm replacement</button>
          <button data-cancel>Cancel replacement</button>
        </div>`:`<div class="city-offer"><strong>${next.name} · ${next.size} in</strong><span>Replacement cost · ${quote}</span>
          <button data-choose>Choose ${next.name.toLowerCase()}</button></div>`}
        <small>Sample quote · Local configuration only</small>
      </div>
    </div>
  </section>`
}

function bindCityPacks(scene,state,draw) {
  const root = scene.querySelector('.city-packs')
  const f = state.flow
  f.installed ??= 0
  const price = ()=>f.installed?0:f.price ?? 240
  function update(selector) {
    draw()
    scene.querySelector('.city-packs '+selector).focus()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      update('[data-alternate]')
    } else if ('choose' in d) {
      f.notice = ''
      f.quoted = price()
      state.step = 1
      update('[data-cancel]')
    } else if ('refresh' in d) {
      f.price = 265
      update('[data-review]')
    } else if ('review' in d) {
      f.quoted = price()
      update('[data-confirm]')
    } else if (state.step && ('confirm' in d || 'cancel' in d)) {
      const confirm = 'confirm' in d
      if (confirm && f.quoted!==price()) return
      if (confirm) f.installed = 1-f.installed
      const set = cityWheels[f.installed]
      f.notice = `${confirm?'Applied':'Kept'} ${set.name} · ${set.size} in${confirm?' · €'+f.quoted:''}`
      state.step = 0
      update('[data-choose]')
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    const close = state.step?'[data-cancel]':'[data-alternate][aria-expanded=true]'
    if (root.querySelector(close)) {
      event.stopPropagation()
      root.querySelector(close).click()
    }
  }
}
