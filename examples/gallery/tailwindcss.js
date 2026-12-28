// A local viewport lets the browser evaluate the media query independently of the host.
const twMd = 768
const twRules = ['grid-cols-1','md:grid-cols-3']
function twUsage() {
  const samples = [
    ['Requests','2.48M','#0284c7','0,32 10,21 20,24 30,15 40,26 50,22 60,18 70,23 80,10 90,12 100,4'],
    ['Bandwidth','184 GB','#c026d3','0,30 10,30 20,23 30,26 40,18 50,20 60,8 70,14 80,20 90,6 100,12'],
    ['Cache hit rate','97.3%','#db2777','0,19 10,21 20,7 30,15 40,8 50,10 60,20 70,13 80,9 90,14 100,6'],
  ]
  return `<style>
    *{box-sizing:border-box}body{margin:0;padding:12px;background:#f0f7fa;font:15px Arial,sans-serif;color:#364153}
    main{display:grid;grid-template-columns:repeat(1,minmax(0,1fr));gap:16px}
    @media (min-width:${twMd}px){main{grid-template-columns:repeat(3,minmax(0,1fr))}}
    section{padding:16px 18px 0;background:white;border-radius:10px;border:1px solid #d8e3ec;overflow:hidden}
    b{display:block;font-size:27px;letter-spacing:-1px;color:#030712;margin:5px 0 10px}
    svg{display:block;width:100%;height:40px}
  </style><main class="grid grid-cols-1 gap-4 md:grid-cols-3">${samples.map(([label,value,color,line])=>`
    <section>${label}<b>${value}</b>
    <svg aria-hidden="true" viewBox="0 0 100 40" preserveAspectRatio="none">
      <polygon points="0,40 ${line} 100,40" fill="${color}" opacity=".1"/>
      <polyline points="${line}" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke" fill="none"/>
    </svg></section>`).join('')}</main>`
}
function gridLab(state,labels) {
  const {flow:f,ux} = state
  f.width ??= 360
  const measuring = ux&&state.alternate
  const preset = (n,text)=>`<button data-size="${n}">${text}</button>`
  return `<section class="work tw-lab">
    <div class="tw-sheet">
      <div class="brandbar"><strong><svg viewBox="0 0 36 24" width="35" height="24" aria-hidden="true"><path fill="#00a6f4" d="M18 0Q10 0 8 8q4-5 10 0c8 7 16 2 18-5q-5 6-11 0Q22 0 18 0M10 12Q2 12 0 20q5-5 10 0c8 7 16 2 18-5q-5 6-11 0Q14 12 10 12"/></svg>tailwindcss</strong>
        <button data-view="info">Style rules</button></div>
      <div class="tw-intro"><span>Layout / Grid template columns</span><h2>Responsive grid</h2>
        <p>Resize a usage report to see when three metrics fit on one row.</p></div>
      <div class="tw-tools">
        <div class="tw-row">${preset(360,'Small · 360 px')}${preset(840,'Wide · 840 px')}
          ${ux?`<button data-alternate aria-expanded="${measuring}" aria-controls="tw-measure">${measuring?labels.undo:labels.action}</button>`:''}
        </div>
        ${ux?`<div class="tw-adjust">
          <input type="range" min="320" max="1024" step="1" aria-label="Resize preview" data-slide>
          <label>Width <input type="text" inputmode="numeric" autocomplete="off" aria-label="Preview width" aria-describedby="tw-error" data-width> px</label>
        </div><div id="tw-error" role="alert"></div>
        <div id="tw-measure" ${measuring?'':'hidden'}>
          <div class="tw-ruler" aria-hidden="true"><i></i><span>md 768</span></div>
          <div class="tw-row"><strong data-distance></strong>${[767,768,769].map(n=>preset(n,n+' px')).join('')}</div>
        </div>`:''}
      </div>
      <div class="tw-stage">
        <div class="tw-row tw-readout"><strong data-result role="status"></strong>${ux?'<span data-match></span>':''}<span data-scale></span>
          <button data-zoom></button></div>
        <div class="tw-window" role="region" aria-label="Usage report viewport"><iframe title="Sample usage report"></iframe></div>
      </div>
      <div class="tw-code">
        <div class="tw-row"><span>report.html</span><span data-active class="decision-note"></span></div>
        <div class="tw-line"><span>&lt;div class="grid gap-4</span>
          ${twRules.map((name,i)=>`<button data-rule="${i}" aria-controls="tw-inspect">${name}</button>`).join('')}<span>"&gt;</span>
        </div>
        <div id="tw-inspect" hidden></div>
      </div>
    </div></section>`
}
function bindGridLab(scene,state,draw,updateHint) {
  const root = scene.querySelector('.tw-lab')
  const q = s=>root.querySelector(s)
  const f = state.flow
  const frame = q('iframe')
  const doc = frame.contentDocument
  doc.documentElement.lang = 'en'
  doc.body.innerHTML = twUsage()
  const grid = doc.querySelector('main')
  const viewport = q('.tw-window')
  const editor = q('[data-width]')
  const slider = q('[data-slide]')
  const zoom = q('[data-zoom]')
  function size() {
    const width = frame.clientWidth
    const fit = Math.min(1,viewport.clientWidth/width)
    const ratio = f.actual?1:fit
    const height = grid.offsetHeight + 2*grid.offsetTop
    frame.style.height = height+'px'
    frame.style.transform = 'scale('+ratio+')'
    viewport.style.height = Math.ceil(height*ratio)+'px'
    viewport.classList.toggle('tw-actual',!!f.actual)
    viewport.tabIndex = f.actual&&fit<1?0:-1
    zoom.textContent = f.actual?'Fit preview':'Actual size'
    zoom.hidden = fit===1&&!f.actual
    if (!f.actual) viewport.scrollTo(0,0)
    q('[data-scale]').textContent = Math.round(100*ratio)+'% view'
  }
  function render() {
    frame.style.width = f.width+'px'
    const width = frame.clientWidth
    const columns = frame.contentWindow.getComputedStyle(grid).gridTemplateColumns.split(' ').length
    const active = columns===3?1:0
    state.step = active
    q('[data-result]').textContent = width+' px · '+(active?'Three columns':'One column')
    q('[data-active]').textContent = 'Active · '+twRules[active]
    for (const b of root.querySelectorAll('[data-size]')) b.setAttribute('aria-pressed',String(Number(b.dataset.size)===width))
    for (const b of root.querySelectorAll('[data-rule]')) {
      b.classList.toggle('tw-current',Number(b.dataset.rule)===active)
      b.setAttribute('aria-expanded',String(Number(b.dataset.rule)===f.rule))
    }
    const inspect = q('#tw-inspect')
    inspect.hidden = f.rule===undefined
    if (!inspect.hidden) {
      const reason = f.rule===active?'Applied':f.rule?'Below 768 px':'Overridden at md'
      inspect.textContent = reason+' · '+twRules[f.rule]+' → grid-template-columns: repeat('+(f.rule?3:1)+', minmax(0, 1fr))'
    }
    if (editor) {
      editor.value = f.invalid??String(width)
      editor.setAttribute('aria-invalid',String(f.invalid!==undefined))
      q('#tw-error').textContent = f.invalid===undefined?'':'Use a whole number from 320 to 1024. Preview stays at '+width+' px. Escape restores it.'
      slider.value = width
      slider.setAttribute('aria-valuetext',width+' pixels')
      q('[data-match]').textContent = active?'md matched · base overridden':'Base only · md starts at 768 px'
      const diff = width-twMd
      q('[data-distance]').textContent = !diff?'At md · 768 px':Math.abs(diff)+' px '+(diff<0?'below':'above')+' md'
      q('.tw-ruler i').style.left = (width-320)/704*100+'%'
    }
    size()
  }
  function resize(width) {
    f.width = width
    delete f.invalid
    render()
  }
  if (editor) {
    editor.oninput = e=>{
      if (e.isComposing) return
      const text = editor.value
      if (/^[1-9]\d{2,3}$/.test(text)&&Number(text)>=320&&Number(text)<=1024) resize(Number(text))
      else {f.invalid = text;render()}
    }
    editor.oncompositionend = editor.oninput
    slider.oninput = ()=>resize(Number(slider.value))
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing) return
    if (editor&&event.target===editor&&f.invalid!==undefined) resize(f.width)
    else if (f.rule!==undefined) q('[data-rule="'+f.rule+'"]').click()
    else if (state.ux&&state.alternate) q('[data-alternate]').click()
    else return
    event.preventDefault()
  }
  root.onclick = event=>{
    const b = event.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = b.dataset
    if ('size' in d) return resize(Number(d.size))
    if ('rule' in d) f.rule = f.rule===Number(d.rule)?undefined:Number(d.rule)
    if ('zoom' in d) f.actual = !f.actual
    if ('alternate' in d) {
      state.alternate = !state.alternate
      b.setAttribute('aria-expanded',String(state.alternate))
      b.textContent = state.alternate?'Hide measurements':'Measure breakpoint'
      q('#tw-measure').hidden = !state.alternate
      updateHint?.()
    }
    render()
    b.focus({preventScroll:true})
  }
  render()
  const observer = new ResizeObserver(size)
  observer.observe(viewport)
  return ()=>observer.disconnect()
}
