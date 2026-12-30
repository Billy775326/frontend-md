const atelierProfile = 'bugatti-profile.webp'
const atelierPoints = [
  {name:'Front alloy',x:20.85,y:60.2,action:'Inspect wheel',description:'Paired spokes fan out from the hub, revealing the blue brake caliper.'},
  {name:'C-line',x:65,y:49,action:'Inspect arc',description:'The polished arc follows the roofline and turns down behind the door.'},
]

function atelierExterior(state,labels) {
  const {step,alternate,ux,flow:f} = state
  const index = step ? step-1 : f.point ?? 0
  const point = atelierPoints[index]
  const zoom = f.zoom?.[index] || 1
  const open = ux && alternate
  const key = i=>`0${i+1} · ${atelierPoints[i].name}`
  const marker = (p,i)=>`<button class="atelier-pin" data-pin="${i}" aria-label="Locate ${p.name}" aria-pressed="${index===i}"
    style="left:${p.x}%;top:${p.y}%"><span>0${i+1}</span></button>`
  return `<section class="work atelier">
    <div class="brandbar"><span>Atelier</span><strong>BUGATTI</strong><button data-view="info" aria-label="Design notes">Design notes</button></div>
    <h2>Exterior details</h2>
    <div class="atelier-caption" role="status">${!step || ux?'Camera 2 · Driver side ':''}${step?`<span>Detail 0${step} · ${point.name}</span>`:''}</div>
    <div class="atelier-stage ${step?'atelier-close':''}">
      <div class="atelier-plane" style="${step?`--crop:${zoom*180}%;--x:-${point.x}%;--scale:${zoom};--y:-${point.y}%`:''}">
        <img src="${atelierProfile}" alt="${step?point.name:'Silver and black coupé in profile, nose facing left'}">
        ${!step && open?atelierPoints.map(marker).join(''):''}
      </div>
    </div>
    <div class="atelier-failure" role="alert" hidden>Image unavailable. <button data-retry>Retry image</button></div>
    <div class="atelier-actions">
      ${step?`<button data-return aria-label="Return to side profile">Return to side profile</button>
        <button data-zoom aria-pressed="${zoom===2}" aria-label="${zoom===2?'Zoom out':'Zoom in'}">${zoom===2?'Zoom out':'Zoom in'}</button>`:
        atelierPoints.map((p,i)=>`<button data-inspect="${i}" aria-label="${p.action}">${p.action}</button>`).join('')}
    </div>
    ${step?`<p>${point.description}</p>`:''}
    ${ux?`<div class="decision-note">
      ${step?`<div class="atelier-map"><img src="${atelierProfile}" alt="Side profile"><span style="left:${point.x}%;top:${point.y}%">0${step}</span></div>`:''}
      <div>${step || f.point!=null?`<div class="atelier-locator">${step?'Viewing':'Last viewed'} · ${point.name} · ${zoom}×</div>`:''}
      <button data-alternate aria-expanded="${open}" aria-controls="atelier-index">${open?labels.undo:labels.action}</button></div>
      <div id="atelier-index" ${open?'':'hidden'}>${atelierPoints.map((p,i)=>`<button data-key="${i}" aria-pressed="${index===i}">${key(i)}</button>`).join('')}</div>
    </div>`:''}
  </section>`
}

function bindAtelierExterior(scene,state,draw) {
  const root = scene.querySelector('.atelier')
  const f = state.flow
  const image = root.querySelector('.atelier-stage img')
  const error = root.querySelector('.atelier-failure')
  function available(ok) {
    error.hidden = ok
    root.querySelector('.atelier-stage').hidden = !ok
    const zoom = root.querySelector('[data-zoom]')
    if (zoom) zoom.disabled = !ok
    if (!ok) error.querySelector('button').focus()
    else if (error.contains(document.activeElement)) (zoom || root.querySelector('[data-inspect]')).focus()
  }
  image.onerror = ()=>available(false)
  image.onload = ()=>available(true)
  if (image.complete && !image.naturalWidth) available(false)
  function update(selector) {
    draw()
    scene.querySelector('.atelier '+selector).focus()
  }
  function back() {
    state.step = 0
    const source = state.ux && state.alternate ? f.origin : 'inspect'
    update(`[data-${source}="${f.point}"]`)
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('retry' in d) {
      image.src = atelierProfile
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      update('[data-alternate]')
    } else if ('return' in d) back()
    else if ('zoom' in d) {
      f.zoom ??= {}
      f.zoom[f.point] = f.zoom[f.point]===2?1:2
      update('[data-zoom]')
    } else {
      f.origin = ['inspect','key','pin'].find(name=>name in d)
      f.point = Number(d[f.origin])
      state.step = f.point+1
      if (!state.ux) f.zoom = {}
      update('[data-return]')
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    event.stopPropagation()
    if (state.step) back()
    else if (state.alternate) root.querySelector('[data-alternate]').click()
  }
}
