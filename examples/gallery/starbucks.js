const latteSizes = ['Tall','Grande','Venti']
const latteIce = ['Light ice','Regular ice','Extra ice']
const latteMilk = ['Oat drink','Soy drink','Whole milk']
const latteStores = ['West end','Central station']

function lattePickup(state,labels) {
  const {flow:f,step,ux} = state
  f.size ??= 1
  f.ice ??= 0
  f.milk ??= 0
  const store = latteStores[step]
  const size = latteSizes[f.size]
  const ice = latteIce[f.ice]
  const milk = latteMilk[f.milk]
  const blocked = step===1 && f.milk===0
  const review = ux && state.alternate
  const amount = cents=>'$'+(cents/100).toFixed(2)
  const base = [425,485,545][f.size]
  const fees = [70,50,0]
  const price = index=>amount(base+fees[index])
  const options = (key,list,value)=>list.map((text,i)=>
    `<button data-${key}="${i}" aria-pressed="${value===i}" ${key==='milk'&&step&&i===0?'disabled':''}>${text}</button>`).join('')
  const cup = i=>`<svg aria-hidden="true" viewBox="0 0 36 44" height="${29+5*i}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M5 12h26l-3 29H8zM3 8h30v4H3zM15 8l-2-6H9"/>
    <circle cx="18" cy="25" r="5" fill="currentColor" stroke="none"/></svg>`
  const sizes = latteSizes.map((name,i)=>`<button data-size="${i}" aria-label="${name}" aria-pressed="${f.size===i}">
    <span>${cup(i)}</span>${name}<small>${[12,16,24][i]} fl oz</small></button>`).join('')
  const resolution = blocked && ux
  return `<section class="work latte-order">
    <header class="brandbar"><strong><span>${cup(0)}</span> Starbucks</strong><span>Menu / Cold coffee</span>
      <button data-view="info">Drink details</button></header>
    <div class="latte-hero">
      <div class="latte-photo" role="img" aria-label="Iced latte with swirls of espresso"></div>
      <div><small>Espresso &amp; milk</small><h2>Iced Caffè Latte</h2><p>Rich espresso, cold milk and ice.</p></div>
    </div>
    <fieldset class="latte-options" aria-label="Drink choices" ${f.added?'disabled':''}>
      <div>
        <h3>Size options</h3>
        <div class="latte-sizes" role="group" aria-label="Cup size">${sizes}</div>
        <h3>Ice</h3>
        <div class="latte-row" role="group" aria-label="Ice">${options('ice',latteIce,f.ice)}</div>
      </div>
      <div>
        <h3>Pickup store</h3>
        <div class="latte-row" role="group" aria-label="Pickup store">${options('store',latteStores,step)}</div>
        <p class="latte-time">${step?'Platform 2 · 4–7 min':'Market Street · 8–11 min'}</p>
        <h3>Milk</h3>
        ${resolution?`<div class="latte-conflict">
          <strong role="alert">Oat drink unavailable</strong>
          <p>Keeping ${size} and ${ice.toLowerCase()}. Only the milk needs a decision.</p>
          <div class="latte-row">
            <button data-replace aria-haspopup="dialog">Compare milk</button>
            <button data-return>Keep oat at West end</button>
          </div></div>`:`<div class="latte-row" role="group" aria-label="Milk">${options('milk',latteMilk,f.milk)}</div>
          ${blocked?'<p class="latte-warning" role="alert">Oat drink unavailable</p>':''}`}
      </div>
    </fieldset>
    <div class="latte-ticket">
      <div class="${ux?'decision-note':'latte-summary'}" role="status">
        <strong>${f.added?'Added to bag · '+store:review?store+' · '+size:'Pickup at '+store}</strong>
        <p>${review&&!f.added?'Iced Caffè Latte':size} · ${ice} · ${milk}${blocked?' (unavailable)':''}</p>
        ${f.added?'<p>Remove this drink to change your choices.</p>':review?`<p>${blocked?'Choose milk before adding to bag.':'Latte '+amount(base)+' + milk '+amount(fees[f.milk])+' · '+(step?'4–7':'8–11')+' min'}</p>`:''}
      </div>
      <div class="latte-row">
        <strong>${blocked?'Total pending':price(f.milk)}</strong>
        ${ux&&!f.added?`<button data-alternate aria-expanded="${review}">${review?labels.undo:labels.action}</button>`:''}
        <button data-bag ${blocked?'disabled':''}>${f.added?'Remove from bag':'Add to bag'}</button>
      </div>
    </div>
    ${resolution?`<dialog aria-labelledby="latte-title">
      <h3 id="latte-title">Replace oat drink?</h3>
      <p>${size} · ${ice} at Central station</p>
      <p>Original total with oat · ${price(0)}</p>
      <fieldset><legend>New drink total</legend>
        ${[1,2].map(i=>`<label><input type="radio" name="milk" value="${i}">${latteMilk[i]} <b>${price(i)}</b></label>`).join('')}
      </fieldset>
      <div class="latte-row"><button data-cancel>Cancel</button><button data-apply disabled>Use substitute</button></div>
    </dialog>`:''}
  </section>`
}

function bindLattePickup(scene,state,draw) {
  const root = scene.querySelector('.latte-order')
  const f = state.flow
  const dialog = root.querySelector('dialog')
  function refresh(selector) {
    draw()
    scene.querySelector(selector).focus()
  }
  if (dialog) {
    const apply = dialog.querySelector('[data-apply]')
    dialog.onchange = ()=>{apply.disabled = false}
    dialog.onclose = ()=>root.querySelector('[data-replace]').focus()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('bag' in d) {
      f.added = !f.added
      return refresh('[data-bag]')
    }
    if ('replace' in d) {
      for (const input of dialog.querySelectorAll('input')) input.checked = false
      dialog.querySelector('[data-apply]').disabled = true
      return dialog.showModal()
    }
    if ('cancel' in d) return dialog.close()
    if ('apply' in d) {
      const choice = dialog.querySelector('input:checked')
      if (!choice) return
      f.milk = Number(choice.value)
      state.alternate = true
      return refresh('[data-milk="'+f.milk+'"]')
    }
    if ('return' in d) {
      state.step = 0
      return refresh('[data-store="0"]')
    }
    for (const name of ['size','ice','milk','store']) {
      if (!(name in d)) continue
      const value = Number(d[name])
      if ((name==='store'?state.step:f[name])===value) return
      if (name==='store') state.step = value
      else f[name] = value
      return refresh('[data-'+name+'="'+value+'"]')
    }
  }
}
