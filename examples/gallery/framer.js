function journalCanvas(state,labels) {
  const {ux,flow:f,alternate} = state
  const width = f.width ?? 800
  return `<section class="work fr-studio">
    <div class="brandbar"><strong>Framer</strong><span>North journal / Cover</span>
      <button data-view="info">Viewport notes</button></div>
    <div class="fr-shell">
      <div class="fr-row"><h2>Canvas width</h2>
        <div class="fr-row">
          <button data-preset></button>
          <button data-scale></button>
        </div>
      </div>
      <form class="fr-row fr-controls" novalidate>
        <label>Width (px) <input type="number" step="1" required min="240" max="1600" value="${width}" aria-describedby="fr-error fr-bounds"></label>
        <button class="fr-apply">Apply width</button>
        <div class="fr-track"><input type="range" aria-label="Resize canvas" min="240" max="1600" value="${width}">
          <span id="fr-bounds">240–1600 px</span></div>
      </form>
      <div id="fr-error" role="alert"></div>
      <div class="fr-row fr-meta"><strong data-width></strong><span data-display></span></div>
      ${ux?`<div class="decision-note fr-compare">
        <div class="fr-row"><span data-layout></span>
          <div class="fr-row">
            <button data-edge="639">639 px</button><button data-edge="640">640 px</button>
            <button data-return hidden></button>
          </div>
          <button data-alternate aria-expanded="${alternate}" aria-controls="fr-ruler">${alternate?labels.undo:labels.action}</button>
        </div>
        <div id="fr-ruler" ${alternate?'':'hidden'}>
          <div class="fr-row"><span>Desktop · 800 px</span><strong data-delta></strong></div>
          <div class="fr-axis" aria-hidden="true"><i></i></div>
        </div>
      </div>`:''}
      <div class="fr-view" role="region" aria-label="Journal cover" tabindex="0" aria-describedby="fr-pan">
        <div class="fr-wrap">
          <article class="fr-sheet" style="width:${width}px">
            <div class="fr-head"><b>North</b><span>Journal &nbsp; / &nbsp; 07</span></div>
            <div class="fr-spread">
              <div class="fr-copy"><span>Field notes &nbsp; / &nbsp; Iceland</span><h3>Solar<br>fields</h3>
                <div>Following the last light across the Reykjanes Peninsula.</div></div>
              <div class="fr-sunset" role="img" aria-label="A luminous sun over violet volcanic ridges">
                <svg viewBox="0 0 500 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <defs>
                    <linearGradient id="fr-sun" x2="0" y2="1"><stop stop-color="#fffad9"/><stop offset="1" stop-color="#ff934c"/></linearGradient>
                    <linearGradient id="fr-hill" x2="0" y2="1"><stop stop-color="#ad64fa"/><stop offset="1" stop-color="#4b20b5"/></linearGradient>
                  </defs>
                  <circle cx="261" cy="192" r="115" fill="url(#fr-sun)"/>
                  <path fill="url(#fr-hill)" d="M0 229Q146 201 267 259T500 235V420H0Z"/>
                  <path fill="#391689" d="M0 299Q100 347 302 254T500 190V420H0Z"/>
                  <path fill="#1d0b54" d="M0 260Q109 269 235 315T500 292V420H0Z"/>
                  <path fill="#0c0820" d="M0 380Q55 308 200 345T500 265V420H0Z"/>
                </svg>
              </div>
            </div>
          </article>
        </div>
      </div>
      <span id="fr-pan"></span>
      <div class="fr-live" role="status"></div>
    </div>
  </section>`
}

function bindJournalCanvas(scene,state,draw,updateHint) {
  const {flow:f,ux} = state
  const el = selector=>scene.querySelector(selector)
  const field = el('[type=number]')
  const handle = el('[type=range]')
  const sheet = el('.fr-sheet')
  const view = el('.fr-view')
  const wrap = el('.fr-wrap')
  const error = el('#fr-error')
  const preset = el('[data-preset]')
  const zoom = el('[data-scale]')
  const compare = el('[data-alternate]')
  const measure = () => {
    const width = sheet.offsetWidth
    const scale = f.actual ? 1 : Math.min(1,view.clientWidth/width)
    sheet.style.transform = 'scale('+scale+')'
    wrap.style.width = width*scale+'px'
    wrap.style.height = sheet.offsetHeight*scale+'px'
    view.scrollLeft = f.pan ?? 0
    const display = Math.round(sheet.getBoundingClientRect().width)
    el('[data-display]').textContent = (f.actual?'Actual size':'Fit')+' · '+display+' px on screen'
    el('#fr-pan').textContent = display>view.clientWidth?'Scroll the cover sideways or use the arrow keys.':''
    zoom.textContent = f.actual?'Fit preview':'Actual size'
    const title = el('[data-width]').textContent = width+' px · '+(width===800?'Desktop':'Custom')
    let message = title
    if (ux) {
      const stacked = el('.fr-copy').offsetTop < el('.fr-sunset').offsetTop
      const layout = el('[data-layout]').textContent = (stacked?'Stacked':'Two columns')+' · Breakpoint 640 px'
      const diff = width-800
      const delta = el('[data-delta]').textContent = width/8+'% of desktop'+(diff?' · '+(diff<0?'−':'+')+Math.abs(diff)+' px':'')
      el('.fr-axis i').style.width = width/16+'%'
      for (const button of scene.querySelectorAll('[data-edge]'))
        button.setAttribute('aria-pressed',Number(button.dataset.edge)===width)
      const back = el('[data-return]')
      back.hidden = !f.origin
      back.textContent = f.origin?'Return to '+f.origin+' px':''
      message += '. '+layout+(state.alternate?'. '+delta:'')
    }
    el('.fr-live').textContent = message+'. '+el('[data-display]').textContent
  }
  function validate(invalid) {
    f.invalid = invalid
    field.setAttribute('aria-invalid',String(invalid))
    error.textContent = invalid?'Enter a whole number from 240 to 1600. The cover is still '+sheet.offsetWidth+' px.':''
  }
  function apply(width,probe=false) {
    if (!probe) delete f.origin
    if (width!==f.width) f.pan = 0
    f.width = width
    state.step = Number(width!==800)
    preset.textContent = state.step?'Use 800 px':'Set 624 px'
    delete f.draft
    field.value = handle.value = width
    sheet.style.width = width+'px'
    validate(false)
    measure()
    updateHint?.()
  }
  const {draft,invalid} = f
  apply(f.width??800,true)
  if (draft!==undefined) {
    field.value = f.draft = draft
    validate(invalid)
  }
  field.oninput = () => {f.draft = field.value; validate(false)}
  field.onkeydown = event => {
    if (event.key==='Escape'&&!event.isComposing) {
      event.preventDefault()
      apply(f.width,true)
    }
  }
  el('form').onsubmit = event => {
    event.preventDefault()
    if (field.validity.valid) apply(field.valueAsNumber)
    else {validate(true); field.focus()}
  }
  handle.oninput = () => apply(handle.valueAsNumber)
  view.onscroll = () => {f.pan = view.scrollLeft}
  preset.onclick = () => apply(state.step?800:624)
  zoom.onclick = () => {f.actual = !f.actual; f.pan = 0; measure()}
  for (const edge of scene.querySelectorAll('[data-edge]'))
    edge.onclick = () => {
      if (![639,640].includes(f.width)) f.origin = f.width
      apply(Number(edge.dataset.edge),true)
    }
  if (ux) el('[data-return]').onclick = () => {
    apply(f.origin)
    field.focus()
  }
  if (compare) compare.onclick = event => {
    event.stopPropagation()
    state.alternate = !state.alternate
    draw()
    el('[data-alternate]').focus({preventScroll:true})
  }
  const resize = new ResizeObserver(measure)
  resize.observe(view)
  resize.observe(sheet)
  return () => resize.disconnect()
}
