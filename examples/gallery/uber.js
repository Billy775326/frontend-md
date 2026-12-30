const marketEntrances = [
  {side:'West',gate:'A',landmark:'Bus stop',detail:'Meet beside the shelter under the station clock.'},
  {side:'East',gate:'E',landmark:'Taxi lane',detail:'Meet at the striped canopy facing the public square.'},
]

function marketMap() {
  const blocks = [[-12,-8,140,110],[153,-8,148,110],[445,-8,188,110],[655,-8,140,110],
    [-10,129,130,148],[-10,305,130,110],[677,129,140,170],[677,325,140,90],
    [-10,497,169,123],[190,497,187,123],[402,497,105,123],[537,497,96,123],[669,497,160,123]]
  return `<svg aria-hidden="true" viewBox="0 0 800 600">
    <defs>
      <pattern id="market-block" width="72" height="65" patternUnits="userSpaceOnUse">
        <rect width="72" height="65" fill="#e7e7e3"/>
        <path fill="#d5d6d1" d="M7 6h27v34H19v17H7zM40 6h24v23H40zM40 37h24v20H40z"/>
      </pattern>
      <pattern id="market-track" width="24" height="13" patternUnits="userSpaceOnUse">
        <path stroke="#b6b7b6" stroke-width="2" d="M5 0v13M19 0v13M2 5h20"/>
      </pattern>
    </defs>
    <rect width="800" height="600" fill="#fff"/>
    ${blocks.map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#market-block)"/>`).join('')}
    <rect x="162" y="130" width="470" height="284" rx="18" fill="#eae9e5"/>
    <path fill="#cfdfc3" d="M493 130h121q18 0 18 18v248q0 18-18 18H493z"/>
    <path stroke="#fff" stroke-width="9" d="M505 134l114 271M619 134L505 405"/>
    <path fill="url(#market-track)" d="M310 0h130v270H310z"/>
    <g fill="#c7c8c8" stroke="#a6a7a7" stroke-width="2">
      <path d="M268 202h219v140h-32v38H300v-38h-32z"/>
      <path d="M277 212h201v119H277zM318 341h119v30H318z" fill="#dededc"/>
    </g>
    <path d="M207 326v116h365V326" stroke="#f8f8f8" stroke-width="32" fill="none"/>
    <path d="M0 457H800" stroke="#dcdcd9" stroke-width="6" stroke-dasharray="19 10"/>
    <path d="M208 333V220h59M571 333h-84" stroke="#838684" stroke-width="4" stroke-dasharray="5 7" fill="none"/>
    <g fill="#404040" font-family="Arial,sans-serif" font-weight="600" font-size="25" text-anchor="middle">
      <text x="377" y="266">Central</text><text x="377" y="296">Station</text>
      <text x="400" y="484">Market Street</text>
      <text x="560" y="183">Square</text>
    </g>
    <g fill="#111"><rect x="361" y="315" width="32" height="32" rx="8"/>
      <path fill="white" d="M368 320h18v15h-18zm2 17h14l3 5h-3l-2-3h-10l-2 3h-3z"/>
      <path d="M370 322h14v7h-14z"/></g>
  </svg>`
}

function marketPickup(state,labels) {
  const choices = marketEntrances.map((item,i)=>`<button data-entrance="${i}">${item.side} entrance</button>`).join('')
  const pins = marketEntrances.map((item,i)=>`<button data-marker="${i}" aria-label="Select ${item.side.toLowerCase()} marker">${item.gate}</button>`).join('')
  return `<section class="work market-pickup">
    <div class="brandbar"><strong>Uber</strong><button data-view="info">Location details</button></div>
    <div class="market-trip">
      <div class="market-intro"><h2>Confirm your pickup</h2><div class="market-station">Central Station<br><span>44 Market Street</span></div></div>
      <div class="market-map" role="group" aria-label="Station entrance map">${marketMap()}${pins}</div>
      ${state.ux?'<div class="decision-note" id="market-note" aria-live="polite"><strong>Pickup note</strong><span></span></div>':''}
      <div class="market-options">
        ${state.ux?`<label for="market-search">Find an entrance</label>
          <div class="market-search"><input id="market-search" type="search" placeholder="Gate, street or landmark" autocomplete="off"><button data-clear>Clear</button></div>`:''}
        <div class="market-gates" role="group" aria-label="Station entrance">${choices}</div>
        <div role="status" data-result></div>
        <div class="market-choice" aria-live="polite"></div>
        ${state.ux?`<button data-alternate data-open="${labels.action}" data-back="${labels.undo}" aria-controls="market-note"></button>`:''}
        <button data-review aria-haspopup="dialog">Review pickup</button>
        <div role="status" data-confirmed></div>
      </div>
    </div>
    <dialog aria-labelledby="market-title"><h3 id="market-title">Check your pickup</h3>
      <p data-summary></p><p data-change></p><p>Local preview only. No ride will be requested.</p>
      <button data-cancel autofocus>Go back</button><button data-confirm>Confirm pickup</button>
    </dialog>
  </section>`
}

function bindMarketPickup(scene,state) {
  const root = scene.querySelector('.market-pickup')
  const find = css=>root.querySelector(css)
  const f = state.flow
  const search = find('input')
  const preview = find('[data-alternate]')
  const dialog = find('dialog')
  const review = find('[data-review]')
  const gate = i=>'Gate '+marketEntrances[i].gate
  const note = i=>{
    const {side,landmark,detail} = marketEntrances[i]
    return `Central Station, 44 Market Street. ${gate(i)} · ${side} · ${landmark}. ${detail}`
  }
  function filter() {
    const query = search.value.trim().toLowerCase()
    f.search = search.value
    review.disabled = Boolean(query) || f.confirmed===state.step
    let count = 0
    marketEntrances.forEach((entry,i)=>{
      const match = (note(i)+' '+entry.side+' entrance').toLowerCase().includes(query)
      find(`[data-entrance="${i}"]`).hidden = !match
      if (match) count++
    })
    find('[data-clear]').hidden = !search.value
    find('[data-result]').textContent = !query?'':!count?'No entrances found. Clear the search to see both gates.':
      count===2?'Two entrances share this address. Choose a gate.':'One match. Select it to change the pickup.'
  }
  function update() {
    const i = state.step
    const {landmark,side} = marketEntrances[i]
    for (const button of root.querySelectorAll('[data-marker],[data-entrance]')) {
      button.setAttribute('aria-pressed',Number(button.dataset.marker??button.dataset.entrance)===i)
    }
    find('.market-choice').textContent = gate(i)+' · '+side+', '+landmark
    if (preview) {
      preview.textContent = state.alternate?preview.dataset.back:preview.dataset.open
      preview.setAttribute('aria-expanded',state.alternate)
      const card = find('.decision-note')
      card.hidden = !state.alternate
      card.querySelector('span').textContent = state.alternate?note(i):''
      find('.market-map').hidden = state.alternate
    }
    const confirmed = f.confirmed===i
    review.disabled = confirmed || Boolean(search?.value.trim())
    review.textContent = confirmed?'Pickup confirmed':f.confirmed==null?'Review pickup':'Review change'
    find('[data-confirmed]').textContent = f.confirmed==null?'':confirmed?
      'Confirmed locally · '+gate(i)+' · '+landmark:'Still confirmed at '+gate(f.confirmed)+' until you approve the change.'
  }
  if (search) {
    search.value = f.search || ''
    search.oninput = filter
    search.onkeydown = e=>{
      if (e.key==='Escape' && !e.isComposing && search.value) {
        e.preventDefault()
        e.stopPropagation()
        search.value = ''
        filter()
      }
    }
    filter()
  }
  update()
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('entrance' in d || 'marker' in d) {
      state.step = Number(d.entrance??d.marker)
      if (search) {
        search.value = ''
        filter()
      }
      update()
      button.focus()
    } else if ('clear' in d) {
      search.value = ''
      filter()
      search.focus()
    } else if (button===preview) {
      state.alternate = !state.alternate
      update()
      preview.focus()
    } else if (button===review && !review.disabled) {
      const candidate = state.step
      find('[data-summary]').textContent = note(candidate)
      find('[data-change]').textContent = f.confirmed==null?'':'Replace '+gate(f.confirmed)+' with '+gate(candidate)+'?'
      dialog.onclose = ()=>{
        if (dialog.returnValue==='accept') {
          f.confirmed = candidate
          update()
          find(`[data-entrance="${candidate}"]`).focus()
        } else review.focus()
      }
      dialog.returnValue = ''
      dialog.showModal()
    } else if ('cancel' in d) dialog.close()
    else if ('confirm' in d) dialog.close('accept')
  }
}
