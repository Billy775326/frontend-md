function atelierLook(state,labels) {
  const {flow:f,ux,step,alternate} = state
  if (!f.shade) Object.assign(f,{shade:'Espresso',size:'40'})
  const pair = item=>`${item.shade} / ${item.size}`
  const changed = f.note&&pair(f.note)!==pair(f)
  const material = step?'Linen detail':'Tailored jacket'
  const imageLabel = step?'Linen lapel seam and button':'Single-breasted jacket'
  return `<section class="work yl-look">
    <header class="brandbar"><strong>SAINT LAURENT</strong><button data-view="info">Garment details</button></header>
    <div class="yl-page">
      <figure>
        <div class="yl-photo" role="img" data-shade="${f.shade}" data-detail="${step}" aria-label="${imageLabel} · ${f.shade}"></div>
        <figcaption><span>0${step+1} / 02 &nbsp; ${material}</span>
          <button data-zoom aria-haspopup="dialog">Enlarge image</button>
        </figcaption>
        <p class="yl-message" role="status"></p>
        ${ux?`<div class="decision-note">
          <div class="yl-line">
            <span>${alternate?`Look 08 saved · ${pair(f.note)}`:'Fitting note'}</span>
            <button data-alternate>${alternate?labels.undo:labels.action}</button>
          </div>
          ${alternate&&changed?`<div class="yl-line">
            <button data-restore>Restore saved look</button>
            <button data-update>Save ${pair(f)} instead</button>
          </div>`:''}
        </div>`:''}
      </figure>
      <div class="yl-select">
        <p>Collection / Look 08</p>
        <h2>Tailored linen jacket</h2>
        <p>Relaxed shoulder. Straight hem. Soft lining.</p>
        <div class="yl-field" role="group" aria-label="Color">
          <strong>Color</strong>
          <div class="yl-row">${['Espresso','Ivory'].map(shade=>`<button data-finish="${shade}" aria-pressed="${f.shade===shade}"><i aria-hidden="true"></i>${shade}</button>`).join('')}</div>
        </div>
        <div class="yl-field" role="group" aria-label="Size">
          <strong>Size · FR</strong>
          <div class="yl-row">${['36','38','40','42','44'].map(size=>`<button data-fit="${size}" aria-pressed="${f.size===size}">${size}</button>`).join('')}</div>
        </div>
        <div class="yl-current" role="status">${ux&&step?'Inspecting Look 08 · ':''}${pair(f)}</div>
        <button class="yl-black" data-inspect>${step?'Back to jacket':'Inspect weave'}</button>
      </div>
    </div>
    <dialog aria-labelledby="yl-title">
      <div class="yl-line"><h3 id="yl-title">${material} · ${pair(f)}</h3><button data-close autofocus>Close image</button></div>
      <div class="yl-photo" data-shade="${f.shade}" data-detail="${step}" role="img" aria-label="${imageLabel} · ${f.shade}"></div>
      <div class="yl-row">${['Jacket','Weave','Seam','Button'].map((name,i)=>`<button data-part="${i}" aria-pressed="${step===i}">${name}</button>`).join('')}</div>
    </dialog>
  </section>`
}

function bindAtelierLook(scene,state,draw) {
  const f = state.flow
  const root = scene.querySelector('.yl-look')
  const dialog = root.querySelector('dialog')
  const zoom = root.querySelector('[data-zoom]')
  const photos = ['Tailored jacket','Linen detail','Lapel seam','Horn button']
  function refresh(selector,position) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    if (position!==undefined) window.scrollTo(0,position)
    else if (target.getBoundingClientRect().top<80||target.getBoundingClientRect().bottom>innerHeight)
      target.scrollIntoView({block:'center'})
  }
  let zoomPosition
  dialog.onclose = ()=>{
    zoom.focus({preventScroll:true})
    window.scrollTo(0,zoomPosition)
  }
  function inspect(index) {
    const photo = dialog.querySelector('.yl-photo')
    dialog.querySelector('h3').textContent = photos[index]+' · '+f.shade+' / '+f.size
    photo.dataset.detail = String(Number(index>0))
    photo.dataset.part = String(index)
    photo.ariaLabel = photos[index]+' · '+f.shade
    for (const part of dialog.querySelectorAll('[data-part]')) part.ariaPressed = String(Number(part.dataset.part)===index)
  }
  async function enlarge() {
    const photo = root.querySelector('figure .yl-photo')
    const message = root.querySelector('.yl-message')
    const image = new Image()
    zoom.setAttribute('aria-busy','true')
    image.src = getComputedStyle(photo).backgroundImage.slice(5,-2)
    try {
      await image.decode()
    } catch {
      message.textContent = 'Image could not open. The original view is unchanged. Try again.'
      return
    } finally {
      zoom.removeAttribute('aria-busy')
    }
    if (!root.isConnected||dialog.open) return
    message.textContent = ''
    zoom.focus({preventScroll:true})
    zoomPosition = scrollY
    inspect(state.step)
    dialog.showModal()
  }
  root.onkeydown = event=>{
    if (event.key==='Escape'&&state.step&&!dialog.open) {
      event.preventDefault()
      root.querySelector('[data-inspect]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('zoom' in d&&!button.hasAttribute('aria-busy')) return enlarge()
    if ('close' in d) return dialog.close()
    if ('part' in d) return inspect(Number(d.part))
    if ('alternate' in d||'update' in d) {
      state.alternate = 'update' in d||!state.alternate
      f.note = state.alternate?{shade:f.shade,size:f.size}:null
      return refresh('[data-alternate]')
    }
    if ('restore' in d) {
      Object.assign(f,f.note)
      return refresh('[data-alternate]')
    }
    if ('inspect' in d) {
      if (!state.step) f.jacketScroll = scrollY
      state.step = 1-state.step
      refresh('[data-inspect]',state.step?undefined:f.jacketScroll)
      if (state.step) scene.querySelector('figure .yl-photo').scrollIntoView({block:'nearest'})
      return
    }
    if (d.fit) {
      f.size = d.fit
      return refresh(`[data-fit="${f.size}"]`)
    }
    if (d.finish) {
      f.shade = d.finish
      refresh(`[data-finish="${f.shade}"]`)
    }
  }
}
