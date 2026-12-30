const paintSource = 'lamborghini-studio.webp'
const paintNames = ['Solar gold','Glacier blue']

function paintStudio(state,labels) {
  const {step,ux,alternate,flow:f} = state
  const compare = ux && alternate
  const selected = step?'Blue selected':'Gold selected'
  const preview = i=>`<figure data-finish="${i}" aria-label="${paintNames[i]}">
    <div class="paint-frame"><img src="${paintSource}" alt="${paintNames[i]} · Side profile"></div>
    <div class="paint-error" hidden><span role="alert">${paintNames[i]} preview unavailable</span>
      <button data-retry="${i}">Retry ${paintNames[i]}</button></div>
    <figcaption>${paintNames[i]}${i===step?' · Selected':''}</figcaption>
  </figure>`
  return `<section class="work paint-studio">
    <div class="brandbar"><strong>Lamborghini</strong><button data-view="info">Finish guide</button></div>
    <div class="paint-title">
      <div><small>Configurator　/　01</small><h2>Exterior finish</h2></div>
      ${ux?`<button data-alternate aria-pressed="${compare}">${compare?labels.undo:labels.action}</button>`:''}
    </div>
    <svg class="paint-matrix" aria-hidden="true" width="0" height="0">
      <filter id="glacier" color-interpolation-filters="sRGB">
        <feColorMatrix type="matrix" values="0 0 1 0 0  0 .82 .18 0 0  1 0 0 0 0  0 0 0 1 0"/>
      </filter>
    </svg>
    <div class="paint-stage ${compare?'paint-pair':''} ${f.detail?'paint-detail':''}">
      ${compare?[0,1].map(preview).join(''):preview(step)}
    </div>
    <div class="paint-controls">
      <div role="group" aria-label="Body paint">${paintNames.map((name,i)=>`<button data-paint="${i}" aria-pressed="${step===i}">${name}</button>`).join('')}</div>
      <button data-detail aria-pressed="${!!f.detail}">${f.detail?'Full profile':'Zoom to door'}</button>
    </div>
    <div class="paint-readout ${ux?'decision-note':''}" role="status">
      <strong>${selected}</strong>
      <span>${compare?'Fixed lighting':'Studio light'} · ${f.detail?'Door · 2×':'Side profile · 1×'}</span>
    </div>
    <p>Digital paint study. Check a physical sample for the final colour.</p>
  </section>`
}

function bindPaintStudio(scene,state,draw) {
  const root = scene.querySelector('.paint-studio')
  root.querySelectorAll('figure').forEach(figure=>{
    const image = figure.querySelector('img')
    const error = figure.querySelector('.paint-error')
    const paint = root.querySelector(`[data-paint="${figure.dataset.finish}"]`)
    function available(ok) {
      if (ok && error.contains(document.activeElement)) paint.focus()
      error.hidden = ok
      image.parentElement.hidden = !ok
    }
    image.onerror = ()=>available(false)
    image.onload = ()=>available(true)
    if (image.complete && !image.naturalWidth) available(false)
  })
  function update(selector) {
    draw()
    scene.querySelector('.paint-studio '+selector).focus()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('paint' in d) {
      state.step = Number(d.paint)
      update(`[data-paint="${d.paint}"]`)
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      update('[data-alternate]')
    } else if ('detail' in d) {
      state.flow.detail = !state.flow.detail
      update('[data-detail]')
    } else if ('retry' in d) button.closest('figure').querySelector('img').src = paintSource
  }
  root.onkeydown = event=>{
    if (event.key==='Escape' && state.ux && state.alternate) {
      event.stopPropagation()
      root.querySelector('[data-alternate]').click()
    }
  }
}
