const metaDockModels = [
  {device:'Studio I',dock:'D10',contact:'A',adapter:'B–A',stock:true},
  {device:'Studio II',dock:'D20',contact:'B',adapter:'A–B',stock:false},
]

function metaDockFit(model,dock) {
  if (!dock) return 'Check model'
  return model.dock===dock.dock?'Direct':'Adapter'
}

function metaDockMatrix(dock,step) {
  return `<table id="mt-matrix">
    <caption>${dock?'Your '+dock.dock+' dock · Contact '+dock.contact:'Dock model unknown'}</caption>
    <thead><tr><th scope="col">Glasses</th><th scope="col">Contact</th><th scope="col">Fit</th></tr></thead>
    <tbody>${metaDockModels.map((m,i)=>{
      const fit = metaDockFit(m,dock)
      return `<tr aria-current="${i===step}">
        <th scope="row">${m.device} · ${fit}${i===step?'<small>Selected</small>':''}</th>
        <td>${m.contact}</td><td>${fit==='Adapter'?m.adapter+' · '+(m.stock?'In stock':'Out of stock'):fit==='Direct'?'No extra part':'Unverified'}</td>
      </tr>`
    }).join('')}</tbody>
  </table>`
}

function studioDock(state,labels) {
  const {flow:f,step,alternate,ux} = state
  f.owned ??= 'D10'
  const model = metaDockModels[step]
  const dock = metaDockModels.find(item=>item.dock===f.owned)
  const fit = metaDockFit(model,dock)
  const title = fit==='Adapter'?'Adapter required':dock?'Direct connection':'Identify your dock'
  const reason = !dock?'Read the model under the base to confirm the fit.':
    fit==='Direct'?`${dock.dock} and ${model.device} both use contact ${model.contact}.`:
    `${dock.dock} uses ${dock.contact}. ${model.device} needs ${model.contact}.`
  const more = fit==='Adapter'&&!model.stock
  return `<section class="work mt-store">
    <header class="brandbar"><strong><svg viewBox="0 0 48 32" aria-hidden="true"><path d="M23 14C19 8 15 4 11 5C4 6 -1 27 7 28C17 31 25 4 35 5C43 5 49 28 40 28C34 28 29 22 23 14Z"/></svg>Meta</strong><span>Smart glasses</span><button data-view="info">Product guide</button></header>
    <div class="mt-body">
      <div class="mt-hero">
        <button class="mt-photo" data-enlarge aria-haspopup="dialog" aria-label="Enlarge dock photo"><span aria-hidden="true">＋</span></button>
        ${ux?`<div class="mt-compare">
          <button data-alternate aria-expanded="${alternate}" ${alternate?'aria-controls="mt-matrix"':''}>${alternate?labels.undo:labels.action}</button>
          ${alternate?metaDockMatrix(dock,step):more?`<div class="mt-choice">
            <div><strong>${dock.dock} · Your dock</strong><p>${model.adapter} adapter unavailable</p></div>
            <div><strong>${model.dock} · Alternative</strong><p>Direct fit for ${model.device}</p></div>
          </div>`:''}
        </div>`:''}
      </div>
      <div class="mt-rail">
        <p>Studio accessories</p>
        <h2>Charging dock</h2>
        <h3>Your glasses</h3>
        <div class="mt-pair" role="group" aria-label="Device generation">
          ${metaDockModels.map((m,i)=>`<button data-gen="${i}" aria-pressed="${i===step}">Generation ${i+1}</button>`).join('')}
        </div>
        <h3>Your dock</h3>
        <div class="mt-owned"><strong>${dock?'Model '+dock.dock:'Unknown model'}</strong>
          <button data-model aria-haspopup="dialog">Check model</button>
        </div>
        <div class="decision-note" role="status">
          <small>${model.device} · ${dock?.dock||'Model unknown'}</small>
          <h3>${title}</h3><p>${reason}</p>
          ${fit==='Adapter'?`<strong>${model.adapter} adapter · ${model.stock?'In stock':'Out of stock'}</strong><p>Sold separately</p>`:''}
        </div>
        ${more?`<button class="mt-primary" data-other aria-haspopup="dialog">View compatible dock</button>`:''}
      </div>
    </div>
    <dialog aria-labelledby="mt-heading"></dialog>
  </section>`
}

function bindStudioDock(scene,state,draw) {
  const root = scene.querySelector('.mt-store')
  const dialog = root.querySelector('dialog')
  const f = state.flow
  const model = metaDockModels[state.step]
  function refresh(selector) {
    if (dialog.open) dialog.close()
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const area = target.closest('.mt-compare,.mt-rail')||target
    if (area.getBoundingClientRect().top<70||area.getBoundingClientRect().bottom>innerHeight)
      area.scrollIntoView({block:'center'})
  }
  function show(button,title,body,close,kind) {
    button.focus({preventScroll:true})
    dialog.className = kind
    dialog.innerHTML = `<h3 id="mt-heading">${title}</h3>${body}
      <div class="mt-pair"><button data-close>${close}</button>
        ${kind==='mt-model'?'<button data-apply class="mt-primary">Use model</button>':''}</div>`
    dialog.showModal()
  }
  root.oninput = root.onchange = e=>e.stopPropagation()
  root.onkeydown = e=>{
    if (e.key==='Escape'&&!dialog.open&&state.ux&&state.alternate) {
      e.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('gen' in d) {
      state.step = Number(d.gen)
      return refresh(`[data-gen="${state.step}"]`)
    }
    if ('enlarge' in d) return show(button,'Studio charging dock',
      '<div class="mt-photo" role="img" aria-label="Graphite smart glasses beside a white desktop dock"></div><p>Check the underside for your model number.</p>',
      'Close photo','mt-zoom')
    if ('model' in d) return show(button,'Find the model number',`
      <p>Turn the dock over. Read the code next to “Model” on the base.</p>
      <fieldset><legend>Model on the label</legend>
        ${[...metaDockModels.map(m=>m.dock),'Unknown'].map(code=>`<label><input type="radio" name="model" value="${code}" ${code===f.owned?'checked':''}>${code==='Unknown'?'Label unreadable':code}</label>`).join('')}
      </fieldset>`,'Cancel','mt-model')
    if ('apply' in d) {
      f.owned = dialog.querySelector(':checked').value
      return refresh('[data-model]')
    }
    if ('other' in d) return show(button,`${model.dock} charging dock`,`
      <p>${model.device} · Contact ${model.contact}</p>
      <h3>Direct connection</h3>
      <p>Use ${model.dock} instead of the ${model.adapter} adapter. This is a separate dock.</p>
      <p>Your dock is still ${f.owned}.</p>`,'Back to my dock','mt-other')
    if ('close' in d) dialog.close()
  }
}
