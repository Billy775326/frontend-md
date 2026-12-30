const tempoFinishes = ['Slate','Sunset']
const tempoChart = [
  {eu:40,cm:'25.0',stock:[true,true]},
  {eu:41,cm:'26.0',stock:[false,true]},
  {eu:42,cm:'26.5',stock:[true,false]},
  {eu:43,cm:'27.5',stock:[true,true]},
  {eu:44,cm:'28.0',stock:[true,false]},
  {eu:45,cm:'29.0',stock:[false,false]},
]

function tempoAvailable(f,eu,color) {
  return tempoChart.find(s=>s.eu===eu).stock[color]&&!f.lost.includes(eu+'-'+color)
}

function tempoRunner(state,labels) {
  const {step,alternate,ux,flow:f} = state
  if (!f.eu) Object.assign(f,{eu:42,lost:[],bag:[]})
  const {eu,bag} = f
  const size = tempoChart.find(s=>s.eu===eu)
  const color = tempoFinishes[step]
  const pair = eu+'-'+step
  const stocked = i=>tempoAvailable(f,eu,i)
  const added = bag.includes(pair)
  const available = stocked(step)
  const other = 1-step
  const changed = f.lost.includes(pair)
  const action = labels?.action.replace('42',String(eu))
  return `<section class="work nk-run">
    <header class="brandbar"><strong>NIKE</strong><span>Running / Road</span>
      <button data-view="info">Product details</button>
      <button data-bag aria-haspopup="dialog">Bag (${bag.length})</button>
    </header>
    <div class="nk-page">
      <button data-photo class="nk-photo" data-tone="${step}" aria-haspopup="dialog" aria-label="Enlarge ${color} shoe">
        <span>ROAD<br>EDITION</span><b aria-hidden="true">＋</b>
      </button>
      <div class="nk-options">
        <h2>Tempo 03</h2>
        <p>Road running shoes</p>
        <strong class="nk-price">$125</strong>
        <div class="nk-finishes" role="group" aria-label="Color">
          ${tempoFinishes.map((name,i)=>`<button data-color="${i}" aria-pressed="${i===step}"><span class="nk-photo" data-tone="${i}"></span>${name}</button>`).join('')}
        </div>
        <div class="nk-line"><h3>Select size</h3><button data-guide aria-haspopup="dialog">Size guide</button></div>
        <div class="nk-sizes" role="group" aria-label="European sizes">
          ${tempoChart.map(s=>`<button data-size="${s.eu}" aria-pressed="${eu===s.eu}" aria-describedby="nk-size-${s.eu}" aria-label="EU ${s.eu}">EU ${s.eu}<small id="nk-size-${s.eu}">${tempoAvailable(f,s.eu,step)?'':'Sold out'}</small></button>`).join('')}
        </div>
        <div class="nk-result" role="status">
          <p>${color} / EU ${eu} · ${size.cm} cm</p>
          ${available?`<strong>${added?'In your bag':'In stock'}</strong>`:
            `<strong class="nk-error">Size ${eu} unavailable in ${color}</strong>${changed?'<p>Stock changed. Nothing was added.</p>':''}`}
        </div>
        ${ux?`<div class="decision-note">
          ${!available&&stocked(other)?`<button data-match>Keep EU ${eu} · Choose ${tempoFinishes[other]}</button>`:
            !available?`<p>No colors left in EU ${eu}. Your size is still selected.</p>`:''}
          <button data-alternate aria-expanded="${alternate}">${alternate?labels.undo:action}</button>
          ${alternate?`<div class="nk-stock" aria-label="Stock for EU ${eu}">
            <strong>EU ${eu} · ${size.cm} cm</strong>
            ${tempoFinishes.map((c,i)=>`<p>${c} · ${stocked(i)?'Available':'Sold out'}</p>`).join('')}
          </div>`:''}
        </div>`:''}
        <button data-add class="nk-primary" ${available&&!added?'aria-haspopup="dialog"':'disabled'}>${added?'Added to bag':available?'Add to bag':'Sold out'}</button>
      </div>
    </div>
  </section>`
}

function bindTempoRunner(scene,state,draw) {
  const root = scene.querySelector('.nk-run')
  const {step,flow:f} = state
  const pair = f.eu+'-'+step
  const color = tempoFinishes[step]
  const pairTitle = key=>{
    const [eu,i] = key.split('-')
    return `Tempo 03 · ${tempoFinishes[i]} / EU ${eu}`
  }
  function refresh(selector) {
    root.querySelector('dialog')?.close()
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const area = target.closest('.decision-note')||target
    const result = scene.querySelector('.nk-result')
    const selects = target.matches('[data-color],[data-size]')
    if (selects&&result.getBoundingClientRect().bottom>innerHeight) {
      const top = target.getBoundingClientRect().top
      window.scrollBy(0,top-Math.min(120,innerHeight/5))
    } else if (area.getBoundingClientRect().top<88||area.getBoundingClientRect().bottom>innerHeight)
      area.scrollIntoView({block:'center'})
  }
  function show(trigger,title,body,close,kind='') {
    const dialog = document.createElement('dialog')
    dialog.className = kind
    dialog.setAttribute('aria-labelledby','nk-title')
    dialog.innerHTML = `<h3 id="nk-title">${title}</h3>${body}<button data-close>${close}</button>`
    trigger.focus({preventScroll:true})
    root.append(dialog)
    dialog.onclose = ()=>{
      dialog.remove()
      if (trigger.isConnected) trigger.focus({preventScroll:true})
    }
    dialog.showModal()
  }
  root.oninput = root.onchange = event=>event.stopPropagation()
  root.onkeydown = event=>{
    if (event.key==='Escape'&&!root.querySelector('dialog[open]')&&state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('close' in d) return button.closest('dialog').close()
    if ('photo' in d) return show(button,'Tempo 03 · '+color,`
      <div class="nk-photo" data-tone="${step}" role="img" aria-label="${color} mesh upper and sculpted foam sole"></div>
      <div class="nk-line">${['Full shoe','Toe','Heel'].map((label,i)=>`<button data-crop="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>`,'Close preview','nk-zoom')
    if ('crop' in d) {
      const dialog = button.closest('dialog')
      dialog.querySelector('.nk-photo').dataset.detail = d.crop
      for (const b of dialog.querySelectorAll('[data-crop]')) b.ariaPressed = String(b===button)
      return
    }
    if ('guide' in d) return show(button,'Tempo 03 size guide',`
      <p>Sample measurements · Foot length</p>
      <div class="nk-guide">${tempoChart.map(s=>`<button data-pick="${s.eu}" aria-pressed="${f.eu===s.eu}">EU ${s.eu} · ${s.cm} cm</button>`).join('')}</div>`,'Close guide')
    if (d.pick||d.size) {
      f.eu = Number(d.pick||d.size)
      return refresh(`[data-size="${f.eu}"]`)
    }
    if ('color' in d||'match' in d) {
      state.step = 'match' in d?1-step:Number(d.color)
      return refresh(`[data-color="${state.step}"]`)
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('add' in d) return show(button,'Review your pair',`
      <p>${pairTitle(pair)} · $125</p>
      <label><input type="checkbox" data-loss> Simulate sellout on confirmation</label>
      <button data-confirm class="nk-primary">Confirm pair</button>`,'Cancel')
    if ('confirm' in d) {
      if (root.querySelector('[data-loss]').checked) f.lost.push(pair)
      if (!tempoAvailable(f,f.eu,step)) return refresh(`[data-size="${f.eu}"]`)
      if (!f.bag.includes(pair)) f.bag.push(pair)
      return refresh('[data-bag]')
    }
    if ('bag' in d) return show(button,'Your bag',f.bag.length?f.bag.map(key=>`
      <div class="nk-item"><strong>${pairTitle(key)}</strong><p>$125</p>
        <button data-remove="${key}" aria-label="Remove ${pairTitle(key)}">Remove</button></div>`).join('')+
        `<p>Subtotal · $${f.bag.length*125}</p>`:'<p>Your bag is empty.</p>','Continue shopping')
    if ('remove' in d) {
      f.bag = f.bag.filter(key=>key!==d.remove)
      refresh('[data-bag]')
      scene.querySelector('[data-bag]').click()
    }
  }
}
