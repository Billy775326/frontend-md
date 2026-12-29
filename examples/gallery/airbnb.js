const lakeHomes = [
  {id:12,name:'Hill house',area:'Pine Ridge',detail:'Lake views · 2 bedrooms',rating:'4.96',rate:120,fee:40,capacity:3,photo:'A timber cabin and deck overlooking a mountain lake'},
  {id:27,name:'Sunrise loft',area:'Old Town',detail:'Walk to cafés · 1 bedroom',rating:'4.91',rate:145,fee:30,capacity:2,photo:'A sunlit brick loft with tall arched windows'},
]

function stayOffer(home,f) {
  const total = home.rate*f.nights+home.fee
  const average = Number((total/f.nights).toFixed(2))
  return {total,average,available:home.capacity>=f.guests}
}

function lakePlan(f) {
  return `<div class="ab-map" role="group" aria-label="Lakeside map">
    <svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="none">
      <rect width="600" height="400" fill="#e8e6df"/>
      <path fill="#cde4bd" d="M0 300Q165 281 180 180T382 0H0ZM466 0Q492 137 600 152V0Z"/>
      <path fill="#a1d4e9" d="M0 205C107 276 251 189 286 95Q323 26 434 0H600V42Q411 30 381 176T166 334L0 390Z"/>
      <path fill="none" stroke="white" stroke-width="5" d="M0 12L187 159L302 0M31 0L0 112L111 222M16 236Q235 210 235 93T472 25M166 400L452 174L627 183M285 400L600 203M358 400L600 298M568 400L387 219M440 400L320 270M491 162L600 278M530 91L440 149L390 341M0 326L331 310L580 399"/>
      <path fill="none" stroke="#fff8db" stroke-width="10" d="M0 181Q210 252 272 84L375 0M75 400Q380 309 400 187T600 80"/>
    </svg>
    <span>Pine Ridge</span><span>Lake Iris</span><span>Old Town</span>
    ${lakeHomes.map(h=>{
      const {total,available} = stayOffer(h,f)
      const cost = available?'$'+total+' total':'Unavailable'
      return `<button data-pin="${h.id}" aria-label="Pin ${h.id} · ${h.name} · ${cost}" aria-pressed="${f.pin===h.id}">${cost}</button>`
    }).join('')}
  </div>`
}

function stayShortlist(state,labels) {
  const {flow:f,ux,alternate,step} = state
  if (!f.pin) Object.assign(f,{pin:12,nights:2,guests:2,saved:[12]})
  const dates = `May 8–${8+f.nights}`
  function card(h) {
    const saved = f.saved.includes(h.id)
    const {total,average,available} = stayOffer(h,f)
    const current = f.pin===h.id
    return `<article data-home="${h.id}" class="ab-home" aria-labelledby="ab-name-${h.id}">
      <div class="ab-visual">
        <div class="ab-photo" role="img" aria-label="${h.photo}"></div>
        <button data-save="${h.id}" aria-pressed="${saved}" aria-label="Save ${h.name}">
          <svg aria-hidden="true" viewBox="0 0 32 32"><path d="M16 28C11 24 2 17 2 10A7.5 7.5 0 0 1 16 7A7.5 7.5 0 0 1 30 10C30 17 21 24 16 28Z"/></svg>
        </button>
      </div>
      <div class="ab-meta">
        <div class="ab-line"><h3 id="ab-name-${h.id}">${h.name}</h3><span>★ ${h.rating}</span></div>
        <p>${h.area} · #${h.id}</p>
        <p>${h.detail}</p>
        ${available?`<div class="ab-cost"><button data-cost="${h.id}" aria-haspopup="dialog" aria-label="${h.name} price breakdown">$${total} total</button>${ux&&alternate?`<span>$${average} / night</span>`:''}</div>`:
          `<p class="ab-error">Unavailable · Up to ${h.capacity} guests</p><button data-adjust>Change guests</button>`}
        <button data-home-pin="${h.id}" aria-label="${step?'Select':'Locate'} ${h.name}" ${step?`aria-pressed="${current}"`:''}>${step?(current?'Pin '+h.id+' selected':'Select pin '+h.id):'Show on map'}</button>
      </div>
    </article>`
  }
  const current = lakeHomes.find(h=>h.id===f.pin)
  const list = step&&!ux?[current]:lakeHomes
  return `<section class="work ab-stay">
    <header class="brandbar"><strong>airbnb</strong>
      <button data-search aria-haspopup="dialog" class="ab-search" aria-label="Edit stay">
        <span>Lake Iris</span><span>${dates}</span><span>${f.guests} guest${f.guests===1?'':'s'}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      </button>
      <button data-view="info">Trip details</button>
    </header>
    <div class="ab-main">
      <div class="ab-line ab-toolbar">
        <div><h2>Stays near Lake Iris</h2><p>${f.nights} nights · All fees included · ${f.saved.length} saved</p></div>
        <div class="ab-actions">${ux?`<button data-alternate aria-pressed="${alternate}">${alternate?labels.undo:labels.action}</button>`:''}
          <button data-switch>${step?'Return to list':'Map view'}</button>
        </div>
      </div>
      <div class="ab-results ${step?'ab-mapped':''}">
        ${step?lakePlan(f):''}
        ${ux&&step?`<div class="decision-note" role="status">${current.name} · ${dates} · ${stayOffer(current,f).available?'$'+stayOffer(current,f).total+' total':'Unavailable'} · Selected on map</div>`:''}
        <div class="ab-homes">${list.map(card).join('')}</div>
      </div>
    </div>
    <dialog aria-labelledby="ab-title"></dialog>
  </section>`
}

function bindStayShortlist(scene,state,draw) {
  const f = state.flow
  const root = scene.querySelector('.ab-stay')
  const dialog = root.querySelector('dialog')
  function refresh(target) {
    if (dialog.open) dialog.close()
    draw()
    const button = scene.querySelector(target)
    button.focus({preventScroll:true})
    const area = button.closest('.ab-home,.ab-map')||button
    if (area.getBoundingClientRect().top<80||area.getBoundingClientRect().bottom>innerHeight)
      area.scrollIntoView({block:'center'})
  }
  function show(button,body) {
    button.focus({preventScroll:true})
    dialog.innerHTML = body
    dialog.showModal()
  }
  function edit(button) {
    show(button,`<h3 id="ab-title">Edit stay at Lake Iris</h3>
      <fieldset><legend>Dates</legend>${[2,3].map(n=>`<label><input type="radio" name="dates" value="${n}" ${f.nights===n?'checked':''}> May 8–${8+n} · ${n} nights</label>`).join('')}</fieldset>
      <div class="ab-line">Guests <button data-count="-1" aria-label="Remove guest">−</button>
        <output>${f.guests}</output><button data-count="1" aria-label="Add guest">+</button></div>
      <p role="status"></p>
      <div class="ab-line"><button data-close>Cancel</button><button data-apply>Apply stay</button></div>`)
    guestCount(f.guests)
  }
  function guestCount(n) {
    dialog.querySelector('output').value = n
    dialog.querySelector('[data-count="-1"]').disabled = n<=1
    dialog.querySelector('[data-count="1"]').disabled = n>=3
    dialog.querySelector('[role=status]').textContent = state.ux&&n>2?'Sunrise loft sleeps up to 2 guests.':'1 to 3 guests'
  }
  root.oninput = root.onchange = e=>e.stopPropagation()
  root.onkeydown = e=>{
    if (e.key==='Escape'&&!dialog.open&&state.step) {
      e.preventDefault()
      root.querySelector('[data-switch]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('search' in d||'adjust' in d) return edit(button)
    if ('close' in d) return dialog.close()
    if ('count' in d) return guestCount(Number(dialog.querySelector('output').value)+Number(d.count))
    if ('apply' in d) {
      f.nights = Number(dialog.querySelector(':checked').value)
      f.guests = Number(dialog.querySelector('output').value)
      return refresh('[data-search]')
    }
    if (d.cost) {
      const h = lakeHomes.find(home=>home.id===Number(d.cost))
      const {total,average} = stayOffer(h,f)
      return show(button,`<h3 id="ab-title">${h.name} · Price breakdown</h3>
        <p>May 8–${8+f.nights} · ${f.guests} guest${f.guests===1?'':'s'}</p>
        <div class="ab-line">$${h.rate} × ${f.nights} nights <span>$${h.rate*f.nights}</span></div>
        <div class="ab-line">Cleaning fee <span>$${h.fee}</span></div>
        <strong class="ab-line">Trip total <span>$${total}</span></strong>
        ${state.ux?`<p>Including fees · $${average} / night</p>`:''}
        <button data-close autofocus>Close breakdown</button>`)
    }
    if (d.save) {
      const id = Number(d.save)
      f.saved = f.saved.includes(id)?f.saved.filter(x=>x!==id):[...f.saved,id]
      return refresh(`[data-save="${id}"]`)
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('switch' in d) {
      state.step = 1-state.step
      return refresh(state.step?`[data-pin="${f.pin}"]`:`[data-home-pin="${f.pin}"]`)
    }
    if (d.pin||d.homePin) {
      f.pin = Number(d.pin||d.homePin)
      state.step = 1
      refresh(`[data-pin="${f.pin}"]`)
    }
  }
}
