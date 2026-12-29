const loungeTiers = [
  {name:'Studio Gold',through:'June 30',partners:['Gate House',null]},
  {name:'Studio Plus',through:'July 31',partners:['Gate House','Orchard Club']},
]

function loungeLookup(state,region) {
  const f = state.flow
  const tier = loungeTiers[f.tier]
  const regionName = region?'Region B':'Region A'
  const partner = tier.partners[region]
  const key = [f.tier,region,f.date].join('/')
  if (f.unverified.has(key)) return {key,status:'Unknown',reason:'Partner list unavailable. Retry this lookup.'}
  if (!partner) return {key,status:'Excluded',reason:'Unavailable in '+regionName+' · Local partners excluded.'}
  if (f.date===1&&f.tier===0) return {key,status:'Expired',reason:'This visit falls after June 30.'}
  return {key,status:'Eligible',reason:partner+' · One visit per trip.'}
}

function travelBenefits(state,labels) {
  const {flow:f,step,ux,alternate} = state
  f.unverified ??= new Set()
  f.tier ??= 0
  f.date ??= 0
  const tier = loungeTiers[f.tier]
  const dates = ['June 30','July 1']
  const regions = ['Region A','Region B']
  const selected = loungeLookup(state,step)
  const other = loungeLookup(state,1-step)
  const canSwitch = ux&&selected.status==='Excluded'&&other.status==='Eligible'
  const choices = (key,title,values,index)=>`<fieldset><legend>${title}</legend>
    <div class="mc-options">${values.map((name,i)=>`<button data-choice="${key}" data-index="${i}" aria-pressed="${index===i}">${name}</button>`).join('')}</div>
  </fieldset>`
  function comparison(i) {
    const other = loungeLookup(state,i)
    return `<section class="mc-region" tabindex="-1" data-picked="${i===step}">
      <strong>${i?'B':'A'} · ${other.status}</strong>
      <p>${other.reason}</p>
      <span>Offer through ${tier.through}, 2027</span>
      ${other.status==='Unknown'&&i!==step?`<button data-retry="${i}">Retry region ${i?'B':'A'}</button>`:''}
    </section>`
  }
  return `<section class="work mc-travel">
    <div class="brandbar"><strong>Mastercard</strong>
      <button data-view="info">Trip details</button></div>
    <div class="mc-body">
      <div class="mc-title"><h2>Travel benefits</h2><span>Fictional cards and destinations</span></div>
      <div class="mc-choices">
        ${choices('tier','Card',loungeTiers.map(t=>t.name),f.tier)}
        ${choices('region','Destination',regions,step)}
        ${choices('date','Visit in 2027',dates,f.date)}
      </div>
      <section class="mc-hero">
        <div class="mc-copy">
          <div class="mc-kicker">Airport services</div>
          <h3>Lounge access</h3>
          <div class="decision-note" role="status" tabindex="-1">
            <span>${tier.name} · ${regions[step]} · <time>${dates[f.date]}, 2027</time></span>
            <strong>${selected.status}</strong>
            <p>${selected.reason}</p>
            <span>Offer through ${tier.through}, 2027</span>
          </div>
          ${canSwitch?`<p>${tier.name} still includes ${tier.partners[1-step]} in ${regions[1-step]}.</p>`:''}
          ${selected.status==='Unknown'?'<button class="mc-main" data-recover>Retry lookup</button>':''}
          ${ux?`<button data-alternate aria-expanded="${alternate}" aria-controls="mc-regions">${alternate?labels.undo:labels.action}</button>`:''}
        </div>
        <div class="mc-orbit">
          <svg viewBox="0 0 440 380" role="img" aria-label="A lounge chair beside a terminal window at sunset">
            <defs><clipPath id="mc-round"><circle cx="220" cy="190" r="175"/></clipPath>
              <linearGradient id="mc-sky" x2="0" y2="1"><stop stop-color="#f6ada0"/><stop offset="1" stop-color="#fff0c8"/></linearGradient>
            </defs>
            <ellipse cx="220" cy="192" rx="227" ry="113" fill="none" stroke="#f37338" stroke-width="2" transform="rotate(-26 220 192)"/>
            <g clip-path="url(#mc-round)">
              <rect width="440" height="380" fill="url(#mc-sky)"/>
              <circle cx="269" cy="146" r="62" fill="#fff9d5"/>
              <path fill="#bb6a52" d="M25 187H96V149H135V197H178V187H231V170H242V135H250V173H280V185H348V152H400V258H25Z"/>
              <path fill="#43302a" d="M25 213H420V380H25Z"/>
              <path stroke="#43302a" stroke-width="8" d="M135 0V230M322 0V230"/>
              <path fill="#1f2323" d="M173 109L222 93 196 68 207 65 245 86 277 75Q298 72 287 84L210 116 176 120 161 105Z"/>
              <path fill="#e98e53" d="M47 304L396 229 424 346 174 389Z"/>
              <path fill="none" stroke="#141413" stroke-width="9" d="M120 260L95 349M241 249L255 367M300 250V328"/>
              <ellipse cx="300" cy="246" rx="50" ry="11" fill="#fff6eb"/>
              <path fill="#efd4b2" d="M286 217H313L309 241H290Z"/>
              <path fill="#ae3b11" d="M86 194Q80 157 114 154L169 158Q195 159 201 198L204 222 232 218Q262 216 265 243L258 273Q255 287 230 288H126Q100 288 96 262Z"/>
              <path fill="#f37338" d="M124 239Q120 213 152 213H245Q267 214 267 240L258 254H148Q126 253 124 239Z"/>
              <path fill="#873819" d="M66 233Q64 207 94 208T127 232V268Q127 285 105 286H90Q69 285 68 260Z"/>
            </g>
            <path d="M16 277C47 372 340 238 420 115" fill="none" stroke="#f37338" stroke-width="2"/>
          </svg>
          <button data-guide aria-label="Open lounge guide" aria-haspopup="dialog"><span>Lounge guide</span>↗</button>
        </div>
      </section>
      ${ux?`<section id="mc-regions" ${alternate?'':'hidden'}>
        <h3>${tier.name} · <time>${dates[f.date]}, 2027</time></h3>
        <div class="mc-pair">${comparison(0)}${comparison(1)}</div>
      </section>`:''}
      <div class="mc-bottom">
        <span>Only lounge access is checked. Card validity is separate.</span>
        <button data-interrupt ${selected.status==='Unknown'?'disabled':''}>Simulate lookup failure</button>
      </div>
    </div>
    <dialog aria-labelledby="mc-guide-title">
      <h3 id="mc-guide-title">Lounge guide</h3>
      <p>${tier.name} · ${regions[step]} · <time>${dates[f.date]}, 2027</time></p>
      <strong>${selected.status}</strong><p>${selected.reason}</p>
      <p>Offer through ${tier.through}, 2027. This exercise checks one benefit only.</p>
      <button autofocus data-close>Close guide</button>
    </dialog>
  </section>`
}

function bindTravelBenefits(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.mc-travel')
  const dialog = root.querySelector('dialog')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    if (selector==='[data-alternate]'&&state.alternate) {
      const first = scene.querySelector('.mc-region strong').getBoundingClientRect()
      if (first.bottom>innerHeight) {
        target.scrollIntoView({block:'start'})
        if (scene.querySelector('.mc-region strong').getBoundingClientRect().bottom>innerHeight) {
          scene.querySelector('#mc-regions').scrollIntoView({block:'start'})
        }
        return
      }
    }
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  root.onkeydown = event=>{
    if (!dialog.open&&state.ux&&state.alternate&&event.key==='Escape') {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.choice) {
      const value = Number(d.index)
      if (d.choice==='region') state.step = value
      else f[d.choice] = value
      return render('[data-choice="'+d.choice+'"][data-index="'+value+'"]')
    }
    if ('guide' in d) return dialog.showModal()
    if ('close' in d) return dialog.close()
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('interrupt' in d) {
      f.unverified.add(loungeLookup(state,state.step).key)
      return render('[data-recover]')
    }
    if ('recover' in d||'retry' in d) {
      f.unverified.delete(loungeLookup(state,Number(d.retry??state.step)).key)
      render('retry' in d?'.mc-region[data-picked=false]':'.decision-note')
    }
  }
}
