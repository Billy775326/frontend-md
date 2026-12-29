function annotationBoard(state,labels) {
  const {flow:f,ux,step} = state
  f.active ??= 3
  f.resolved ??= {}
  const pins = [
    {id:1,x:39,y:15,name:'Navigation',note:'Evan · Keep the dates visible.'},
    {id:2,x:78,y:75,name:'Poster',note:'Jo · Try the green print.'},
    {id:3,x:f.replaced?51:47,y:f.replaced?39:47,name:f.attached?'New heading':'Heading',note:'Mina · Can the title move up a little?'},
  ]
  const detached = f.replaced&&!f.attached
  const visible = pins.filter(pin=>pin.id!==3||!detached)
  const active = pins.find(pin=>pin.id===f.active)
  const unavailable = active.id===3&&detached
  const number = pin=>'0'+pin.id+(f.resolved[pin.id]?' ✓':'')
  const heading = pins[2]
  const change = active.id===3&&ux?(f.resolved[3]?labels.undo:labels.action):
    (f.resolved[active.id]?'Reopen':'Resolve')+' pin 0'+active.id
  return `<section class="work fg-file">
    <div class="brandbar"><strong>Figma</strong><button data-view="info">Layers</button></div>
    <div class="fg-inner">
      <span>Weekend / Website</span><h2>Landing page annotations</h2>
      <div class="fg-layout">
        <section>
          <div class="fg-tools"><strong role="status">${step?'200% · '+active.name:'100% · Artboard'}</strong>
            <button data-zoom ${!step&&detached?'disabled':''}>${step?'Fit artboard':'Zoom to pin 3'}</button></div>
          <div class="fg-stage" role="region" tabindex="0" aria-label="Website artboard" aria-describedby="fg-help">
            <div class="fg-world" style="width:${step?200:100}%;height:${step?200:100}%">
              <svg viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">
                <rect width="800" height="500" fill="#f4ecd6"/>
                <path fill="#c5b0f4" d="M536 0H800V500H464L422 352 526 304 472 133Z"/>
                <path fill="#efd4d4" d="M0 318 174 292 282 370 429 332 484 500H0Z"/>
                <path fill="#dceeb1" d="M609 80 639 161 747 136 695 223 789 282 681 296 705 410 608 344 545 439 533 328 421 347 488 258 409 195 517 187 509 71 576 137Z"/>
                <circle cx="605" cy="250" r="79" fill="#1f1d3d"/>
                <circle cx="628" cy="231" r="35" fill="#ff3d8b"/>
                <g font-family="Arial,sans-serif" fill="black"><text x="64" y="49" font-size="22">Open studio</text>
                  <text x="588" y="49" font-size="22">09 — 10 July</text>
                  <text x="62" y="416" font-size="29">Art, sound and print</text>
                  <text x="62" y="454" font-size="24">Riverside workshops</text></g>
              </svg>
              <div class="fg-heading" style="left:${heading.x-42}%;top:${heading.y-9}%">Weekend</div>
              ${visible.map(pin=>`<button data-pin="${pin.id}" aria-label="Pin 0${pin.id} · ${pin.name}" aria-pressed="${pin.id===f.active}"
                style="left:${pin.x}%;top:${pin.y}%">${number(pin)}</button>`).join('')}
            </div>
          </div>
          <p id="fg-help">${step?'Scroll or use arrow keys on the artboard to pan.':'Select a pin on the artboard or in Comments.'}</p>
        </section>
        <section class="fg-list">
          <h3>Comments</h3>
          ${pins.map(pin=>`<button data-thread="${pin.id}" aria-pressed="${pin.id===f.active}">${number(pin)} · ${pin.name}${pin.id===3&&detached?' · Detached':''}</button>`).join('')}
          <div class="decision-note"><b>0${active.id} · ${active.name} layer</b><p>${active.note}</p>
            ${unavailable?`<p role="status">Original layer removed. The discussion is preserved.</p>
              <button data-attach>Attach to new heading</button>`:
              `<button class="fg-main" data-change ${ux&&active.id===3?'data-alternate':''}>${change}</button>`}
          </div>
        </section>
      </div>
      <div class="fg-footer"><span>Local design review</span>
        ${ux&&!f.replaced?'<button data-replace>Replace heading layer</button>':''}
        <button data-start>Reset example</button></div>
    </div>
  </section>`
}

function bindAnnotationBoard(scene,state,draw) {
  const root = scene.querySelector('.fg-file')
  const {flow:f} = state
  const stage = root.querySelector('.fg-stage')
  function pan() {
    if (!state.step) return
    const pin = stage.querySelector('[data-pin="'+f.active+'"]')
    if (!pin) return
    stage.scrollLeft = f.x!==undefined?f.x*stage.clientWidth:pin.offsetLeft-stage.clientWidth*(f.active===3 ? .88 : .5)
    stage.scrollTop = f.y!==undefined?f.y*stage.clientHeight:pin.offsetTop-stage.clientHeight/2
  }
  pan()
  const resize = new ResizeObserver(pan)
  resize.observe(stage)
  stage.onscroll = ()=>{
    if (!state.step||!stage.clientWidth) return
    f.x = stage.scrollLeft/stage.clientWidth
    f.y = stage.scrollTop/stage.clientHeight
  }
  stage.onkeydown = event=>{
    const moves = {ArrowLeft:[-64,0],ArrowRight:[64,0],ArrowUp:[0,-64],ArrowDown:[0,64]}
    if (state.step&&Object.hasOwn(moves,event.key)) {
      event.preventDefault()
      stage.scrollBy(...moves[event.key])
    }
  }
  function render(selector,center=false) {
    if (center) {
      delete f.x
      delete f.y
    }
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  root.onkeydown = event=>{
    if (event.key==='Escape'&&state.step) {
      event.preventDefault()
      root.querySelector('[data-zoom]').click()
    }
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn||btn.disabled||btn.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = btn.dataset
    if ('start' in d) {
      state.flow = {}
      state.alternate = false
      state.step = 0
      return render('[data-zoom]')
    }
    if ('zoom' in d) {
      state.step = 1-state.step
      if (state.step) f.active = 3
      return render('[data-zoom]',true)
    }
    if ('replace' in d||'attach' in d) {
      f.replaced = true
      f.attached = 'attach' in d
      f.active = 3
      state.step = 0
      return render('[data-thread="3"]',true)
    }
    if ('pin' in d||'thread' in d) {
      f.active = Number(d.pin??d.thread)
      if (f.active===3&&f.replaced&&!f.attached) state.step = 0
      return render('['+('pin' in d?'data-pin':'data-thread')+'="'+f.active+'"]',true)
    }
    if ('change' in d) {
      f.resolved[f.active] = !f.resolved[f.active]
      state.alternate = !!f.resolved[3]
      return render('[data-change]')
    }
  }
  return ()=>{
    resize.disconnect()
    stage.onscroll = null
  }
}
