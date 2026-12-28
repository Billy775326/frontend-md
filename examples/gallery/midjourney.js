// Seeds identify fictional proof records. The original files ship with this gallery.
const lakeProofs = [
  {file:'midjourney-reference.webp',name:'Reference',seed:'07',light:'Alpenglow',alt:'Peach light on snowy peaks above a turquoise lake and a red canoe'},
  {file:'midjourney-morning.webp',name:'Candidate A',seed:'25',light:'Morning',alt:'The alpine lake in cool morning light'},
  {file:'midjourney-dusk.webp',name:'Candidate B',seed:'78',light:'Dusk',alt:'The alpine lake at violet dusk'},
]
function lakeIcon(key) {
  const paths = {
    compare:'M3 5h7v14H3zM14 5h7v14h-7z', heart:'M12 21 3 12C-2 4 7 0 12 7c5-7 14-3 9 5Z',
    zoom:'M18 10A8 8 0 1 1 2 10a8 8 0 1 1 16 0M16 16l6 6M6 10h8M10 6v8',
    fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    overlay:'M3 3h13v13H3zM8 16v5h13V8h-5', guide:'M3 5h18v14H3zM3 14h18',
    brief:'M5 3h14v18H5zM9 7h6M9 11h6M9 15h3', down:'M6 9l6 6 6-6',
    save:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5', tick:'M4 12l5 5L20 6',
    panel:'M2 4h20v16H2zM9 4v16', lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3',
    crop:'M6 3v15h15M3 6h15v15', move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
  }
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
}
function lakeFrameMenu(flow,formats) {
  return `<div class="mj-format">
    <button data-format-picker aria-expanded="false" aria-controls="mj-options">${lakeIcon('crop')}${formats[flow.format].name}${lakeIcon('down')}</button>
    <div id="mj-options" role="group" aria-label="Proof framing" hidden>
    ${formats.map(({name,description},i)=>`<button data-format-index="${i}" aria-pressed="${i===flow.format}">
      <span>${name}<small>${description}</small></span>${i===flow.format?lakeIcon('tick'):''}</button>`).join('')}
    </div></div>`
}
function lakeImage(proof,index,zoom,guide) {
  return `<div class="mj-frame" data-frame="${index}" ${zoom ? 'tabindex="0"' : ''} role="group" aria-label="${proof.name}${zoom ? ', drag or use arrow keys to pan' : ''}">
    <div class="mj-plane"><img src="${proof.file}" draggable="false" alt="${proof.alt}">${guide?'<i aria-hidden="true"></i>':''}</div>
    <div class="mj-missing" role="alert" hidden>${proof.name} · Seed ${proof.seed} unavailable<button data-reload="${index}">Retry image</button></div></div>`
}
function lakeBoard(state,labels,formats) {
  const {ux,flow,step} = state
  if (!flow.views) Object.assign(flow,{format:0,views:[{},{}],linked:{},split:50})
  const saved = flow.pick
  const chosen = saved?.step === step && saved?.format === flow.format
  const overlay = ux && flow.overlay
  const pair = [lakeProofs[0],lakeProofs[step+1]]
  const magnified = ux ? state.alternate : flow.views.some(v=>v.zoom)
  const tools = `<div class="mj-tools">
    ${lakeFrameMenu(flow,formats)}
    ${ux ? `<button data-alternate aria-pressed="${state.alternate}">${lakeIcon(state.alternate?'fit':'zoom')}${state.alternate?labels.undo:labels.action}</button>
      <button data-guide aria-pressed="${!!flow.guide}">${lakeIcon('guide')}Guide</button>
      <button data-overlay aria-pressed="${!!overlay}">${lakeIcon(overlay?'compare':'overlay')}${overlay?'Side by side':'Overlay'}</button>` : ''}
    </div>`
  const comparison = `
    <div class="mj-toolbar">
      <div class="mj-switch" role="group" aria-label="Choose a variation">
        ${lakeProofs.slice(1).map((record,i)=>`<button data-candidate="${i}" aria-label="${record.name}" aria-pressed="${step===i}">
          <img src="${record.file}" alt="">${record.name}</button>`).join('')}
      </div>${tools}
    </div>
    <div class="mj-pair ${flow.format?'mj-wide':''} ${overlay?'mj-overlay':''}" style="--split:${flow.split}%">
      ${pair.map((proof,i)=>{
        const zoom = ux?state.alternate:flow.views[i].zoom
        return `<div class="mj-caption mj-caption-${i}">
          <span>${ux && !i ? lakeIcon('lock') : ''}${proof.name}</span><small>Seed ${proof.seed}</small>
          ${ux?'':`<button data-zoom="${i}" aria-label="${zoom?'Fit':'Zoom'} ${proof.name}" aria-pressed="${!!zoom}">${lakeIcon(zoom?'fit':'zoom')}${zoom?'Fit':'Zoom'}</button>`}</div>
          ${lakeImage(proof,i,zoom,ux && flow.guide)}`
      }).join('')}
      ${overlay ? `<div class="mj-wipe"><i aria-hidden="true"></i>
        <input type="range" min="0" max="100" value="${flow.split}" aria-label="Reference share"></div>` : ''}
    </div>
    <div class="mj-meta">
      <span class="mj-note decision-note">${ux?`Both crops · ${state.alternate?'170%':'Fit'}`:'Independent zoom'}</span>
      <span>${magnified?lakeIcon('move')+'Drag or use arrow keys to pan':'Reference · Alpenglow'}</span>
      <span>${pair[1].name} · ${pair[1].light}</span>
    </div>
    <div class="mj-hint" role="status">${ux && flow.guide?'Guide · Lower third of the print frame':''}</div>`
  const pick = saved && lakeProofs[saved.step+1]
  const review = pick ? `<div class="mj-proof">
    <div class="mj-pair mj-single ${saved.format?'mj-wide':''}">${lakeImage(pick,0,false,false)}</div>
    <div><h3>${pick.name} · ${pick.light}</h3><p>Seed ${pick.seed} · ${formats[saved.format].name}</p>
    <p>Compared with Seed 07 · Alpenglow</p>
    <a download="alpine-light-${pick.seed}.webp" href="${pick.file}">${lakeIcon('save')}Download original</a>
    <button data-remove>Remove pick</button></div></div>` :
    '<div class="mj-empty"><h3>No cover picked yet</h3><p>Choose a variation in Compare to save a print proof here.</p></div>'
  return `<div class="work mj-studio ${flow.compact?'mj-compact':''}">
    <div class="brandbar">
      <div class="mj-word"><button data-rail aria-label="${flow.compact?'Expand sidebar':'Collapse sidebar'}" aria-expanded="${!flow.compact}">${lakeIcon('panel')}</button><strong>Midjourney</strong></div>
      <div class="mj-nav" role="group" aria-label="Print review">
        <button data-page="compare" aria-label="Compare" aria-pressed="${!flow.review}">${lakeIcon('compare')}<span>Compare</span></button>
        <button data-page="pick" aria-label="My pick" aria-pressed="${!!flow.review}">${lakeIcon('heart')}<span>My pick</span>${saved?'<i aria-hidden="true"></i>':''}</button>
      </div>
      <div class="mj-account"><b>B</b><span>Billy</span></div>
    </div>
    <div class="mj-main">
      <div class="mj-line"><span>Print series / Cover 01</span><button data-view="info">${lakeIcon('brief')}Art direction</button></div>
      <div class="mj-line mj-heading"><h2>${flow.review?'My pick':'Alpine light'}</h2>
        ${flow.review ? '<button data-return>Back to compare</button>' :
        `<button data-pick aria-pressed="${chosen}" disabled>${lakeIcon('heart')}${chosen?'Picked':saved?'Replace pick':'Pick '+pair[1].name}</button>`}</div>
      ${flow.review?review:comparison}
      <div class="mj-foot">Local print study · Sample seeds · Picks last until reload</div>
    </div></div>`
}

function bindLake(scene,state,draw) {
  const root = scene.querySelector('.mj-studio')
  const find = selector => root.querySelector(selector)
  const {flow,ux} = state
  const pair = find('.mj-pair')
  const picker = find('[data-format-picker]')
  const options = find('#mj-options')
  const pick = find('[data-pick]')
  const refresh = selector => {
    draw()
    const target = scene.querySelector(selector)
    if (target?.disabled) {
      // A new proof must finish decoding before its pick can take focus.
      const images = [...scene.querySelectorAll('.mj-frame img')]
      Promise.allSettled(images.map(img=>img.decode())).then(()=>{
        if (target.isConnected && document.activeElement === document.body)
          (target.disabled ? scene.querySelector('.mj-missing:not([hidden]) [data-reload]') : target)?.focus()
      })
    } else target?.focus({preventScroll:true})
  }
  function menu(open) {
    if (!options) return
    options.hidden = !open
    picker.setAttribute('aria-expanded',String(open))
    if (open) options.querySelector('[aria-pressed=true]').focus()
  }
  function dismiss(e) {
    if (!find('.mj-format')?.contains(e.target)) menu(false)
  }
  document.addEventListener('pointerdown',dismiss)
  document.addEventListener('focusin',dismiss)
  root.onclick = e => {
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    e.stopPropagation()
    const data = button.dataset
    if (button === picker) return menu(options.hidden)
    if ('reload' in data) {
      const img = button.closest('[data-frame]').querySelector('img')
      img.src = flow.review ? lakeProofs[flow.pick.step+1].file :
        lakeProofs[Number(data.reload) ? state.step+1 : 0].file
      return
    }
    if ('formatIndex' in data) {
      flow.format = Number(data.formatIndex)
      return refresh('[data-format-picker]')
    }
    if ('candidate' in data) state.step = Number(data.candidate)
    if ('guide' in data) flow.guide = !flow.guide
    if ('overlay' in data) flow.overlay = !flow.overlay
    if ('alternate' in data) {
      state.alternate = !state.alternate
      flow.linked = {}
    }
    if ('zoom' in data) flow.views[data.zoom] = {zoom:!flow.views[data.zoom].zoom}
    if ('rail' in data) flow.compact = !flow.compact
    if ('pick' in data) {
      const selected = button.getAttribute('aria-pressed') === 'true'
      flow.pick = selected ? null : {step:state.step,format:flow.format}
    }
    if ('remove' in data) {
      flow.pick = null
      return refresh('[data-return]')
    }
    if ('page' in data || 'return' in data) {
      flow.review = data.page === 'pick'
      return refresh(flow.review ? '[data-return]' : '[data-candidate="'+state.step+'"]')
    }
    const key = button.getAttributeNames().find(k=>k.startsWith('data-'))
    refresh('['+key+'="'+button.getAttribute(key)+'"]')
  }
  root.onkeydown = e => {
    if (options && !options.hidden) {
      const choices = [...options.children]
      const i = choices.indexOf(e.target)
      const last = choices.length-1
      const next = {ArrowDown:(i+1)%choices.length,ArrowUp:i<=0?last:i-1,Home:0,End:last}
      if (e.key in next) {
        e.preventDefault()
        choices[next[e.key]].focus()
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        menu(false)
        picker.focus()
      }
    } else if (e.key === 'Escape') {
      if (flow.review) find('[data-return]').click()
      else if (ux && flow.overlay) find('[data-overlay]').click()
      else if (ux && state.alternate) find('[data-alternate]').click()
    }
  }
  const slider = find('input[type=range]')
  if (slider) {
    slider.oninput = () => {
      flow.split = slider.valueAsNumber
      pair.style.setProperty('--split',flow.split+'%')
      slider.setAttribute('aria-valuetext',flow.split+'% reference, '+(100-flow.split)+'% candidate')
    }
    slider.oninput()
  }
  const frames = [...root.querySelectorAll('[data-frame]')]
  const images = frames.map(frame=>frame.querySelector('img'))
  function ready() {
    const failed = images.some(img=>img.hidden)
    pair.classList.toggle('mj-failed',failed)
    if (pick) pick.disabled = !images.every(img=>img.complete && img.naturalWidth && !img.hidden)
    const overlay = find('[data-overlay]')
    if (overlay) overlay.disabled = failed
    const download = find('[download]')
    if (download) download.hidden = failed
  }
  frames.forEach((frame,i)=>{
    const img = images[i]
    const failure = frame.querySelector('.mj-missing')
    const setLoaded = loaded => {
      const retrying = failure.contains(document.activeElement)
      failure.hidden = loaded
      img.hidden = !loaded
      ready()
      if (loaded && retrying) (find('.mj-missing:not([hidden]) [data-reload]') || pick || find('[data-return]')).focus()
    }
    img.onload = () => setLoaded(true)
    img.onerror = () => setLoaded(false)
    if (img.complete) setLoaded(!!img.naturalWidth)
    if (frame.tabIndex !== 0) return
    const view = ux ? flow.linked : flow.views[i]
    const clamp = n => Math.min(.35,Math.max(-.35,n))
    function pan(x,y) {
      view.x = clamp(x)
      view.y = clamp(y)
      for (const plane of (ux?pair:frame).querySelectorAll('.mj-plane')) {
        plane.style.transform = 'translate('+view.x*100+'%,'+view.y*100+'%) scale(1.7)'
      }
    }
    pan(view.x || 0,view.y || 0)
    let drag
    frame.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0 || img.hidden) return
      frame.setPointerCapture(e.pointerId)
      drag = {x:e.clientX,y:e.clientY,left:view.x,top:view.y}
    }
    frame.onpointermove = e => {
      if (drag && frame.hasPointerCapture(e.pointerId))
        pan(drag.left+(e.clientX-drag.x)/frame.clientWidth,drag.top+(e.clientY-drag.y)/frame.clientHeight)
    }
    frame.onlostpointercapture = () => { drag = null }
    frame.onkeydown = e => {
      const delta = {ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,-.05],ArrowDown:[0,.05]}[e.key]
      if (delta) {
        e.preventDefault()
        pan(view.x+delta[0],view.y+delta[1])
      }
    }
  })
  return () => {
    document.removeEventListener('pointerdown',dismiss)
    document.removeEventListener('focusin',dismiss)
  }
}
