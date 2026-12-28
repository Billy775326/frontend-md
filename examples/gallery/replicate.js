// A deterministic local illustration stands in for a fictional ridge:v3 prediction.
const ridgeOriginal = Object.freeze({id:17,model:'ridge:v3',seed:41,crop:'landscape'})
function ridgeImage(run) {
  const canvas = document.createElement('canvas')
  canvas.width = 960
  canvas.height = run.crop==='landscape'?720:960
  const ctx = canvas.getContext('2d')
  if (!ctx) throw Error('Canvas unavailable')
  const w=canvas.width,h=canvas.height
  let seed = run.seed
  const random = ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const gradient = (a,b,colors)=>{
    const fill = ctx.createLinearGradient(0,a,0,b)
    colors.forEach((c,i)=>fill.addColorStop(i/(colors.length-1),c))
    return fill
  }
  ctx.fillStyle = gradient(0,.69*h,['#353259','#92547c','#f18768','#ffc48c','#ffe4b1'])
  ctx.fillRect(0,0,w,h)
  const sunX = w*(.43+.37*random()),sunY = h*(.32+.13*random())
  const light = ctx.createRadialGradient(sunX,sunY,0,sunX,sunY,330)
  light.addColorStop(0,'#fff4b8')
  light.addColorStop(1,'#ff904800')
  ctx.fillStyle = light
  ctx.fillRect(0,0,w,h)
  ctx.fillStyle = '#fff6ce'
  ctx.beginPath()
  ctx.arc(sunX,sunY,65,0,Math.PI*2)
  ctx.fill()
  for(let n=0;n<68;n++) {
    const x=random()*w,y=random()*h*.38
    ctx.fillStyle='rgba(255,219,201,'+(.04+random()*.13)+')'
    ctx.beginPath()
    ctx.ellipse(x,y,20+random()*180,1+random()*4,-.04,0,Math.PI*2)
    ctx.fill()
  }
  const layers = ['#dc8274','#b4616b','#8e4b62','#693e59','#413049','#282437','#171c29']
  layers.forEach((color,i)=>{
    const phase = random()*6.28
    const slope = i%2===0?1:-1
    const height = x=>h*(.47+i*.074+slope*(x/w-.5)*.21+.073*Math.sin(phase+x*.006)+.011*Math.sin(phase+x*.052))
    ctx.fillStyle = gradient(h*(.34+i*.074),h*(.75+i*.07),[color,i<4?'#ffd49c':color])
    ctx.beginPath()
    ctx.moveTo(0,h)
    for(let x=0;x<=w;x+=2) ctx.lineTo(x,height(x)-random()*9)
    ctx.lineTo(w,h)
    ctx.closePath()
    ctx.fill()
    if(i<3) return
    ctx.fillStyle=color
    for(let x=0;x<w;x+=2+random()*9) {
      const y=height(x)+5
      const size=(i-2)**2*(2+random()*6)
      ctx.beginPath()
      ctx.moveTo(x,y-size)
      for (const sign of [1,-1]) {
        ctx.moveTo(x,y-size)
        for(let level=1;level<=7;level++) {
          ctx.lineTo(x+sign*size*(level+1)*.018,y-size+size*level/7)
          ctx.lineTo(x+sign*size*level*.009,y-size+size*(level-.55)/7)
        }
        ctx.lineTo(x,y+2)
      }
      ctx.fill()
    }
  })
  const pixels=ctx.getImageData(0,0,w,h)
  for(let p=0;p<pixels.data.length;p+=4) {
    const grain=Math.round((random()-.5)*11)
    for(let k=0;k<3;k++) pixels.data[p+k]+=grain
  }
  ctx.putImageData(pixels,0,0)
  const png=canvas.toDataURL('image/png')
  if (!png.startsWith('data:image/png')) throw Error('Image encoding failed')
  return png
}
function ridgeValid(flow) {
  return /^(0|[1-9][0-9]{0,3})$/.test(flow.raw)
}
function ridgeCode({model,seed,crop}) {
  return JSON.stringify({model,seed,crop},null,2)
}
function ridgeDiff(flow) {
  const run = ridgeOriginal
  const changes = []
  if (!ridgeValid(flow)) return 'Enter a seed from 0 to 9999.'
  for(const key of ['seed','crop']) {
    const value=key==='seed'?Number(flow.raw):flow.crop
    if (value!==run[key]) changes.push('− '+key+' '+run[key]+'\n+ '+key+' '+value)
  }
  return changes.join('\n') || 'No changes'
}
function ridgePage(state,labels) {
  const {ux,flow,alternate} = state
  flow.raw ??= '41'
  flow.crop ??= 'landscape'
  flow.original ??= ridgeImage(ridgeOriginal)
  const current = flow.showLatest && flow.latest?flow.latest:ridgeOriginal
  const src = current===ridgeOriginal?flow.original:flow.preview
  const group = (key,label,choices,active)=>`<div class="rp-group" role="group" aria-label="${label}">
    ${choices.map(([value,text])=>`<button data-${key}="${value}" aria-pressed="${value===active}">${text}</button>`).join('')}</div>`
  return `<div class="work rp-lab">
    <div class="brandbar"><strong><i aria-hidden="true"></i>Replicate</strong><span>/ ridge</span><button data-view="info">Run details</button></div>
    <h2>Reproduce a run</h2>
    <div class="rp-grid">
      <div class="rp-output">
        <div class="rp-row"><h3>Output</h3>${flow.latest?group('run','Preview',[['17','Run 17'],['latest','Run '+flow.latest.id]],flow.showLatest?'latest':'17'):'<span>Run 17</span>'}</div>
        <img src="${src}" width="960" height="${current.crop==='landscape'?720:960}" alt="Sunset over forested mountain ridges, seed ${current.seed}">
        <div class="rp-row"><b>Run ${current.id} · Seed ${current.seed}</b><a href="${src}" download="ridge-${current.id}.png">Download PNG ↓</a></div>
        <div class="rp-code">
          <div class="rp-row"><strong>Run ${current.id} inputs</strong><button data-copy="saved">Copy snapshot</button></div>
          <pre tabindex="0" data-json="saved">${ridgeCode(current)}</pre>
          <p data-receipt="saved" role="status"></p>
        </div>
      </div>
      <div class="rp-draft">
        <div class="rp-row"><h3>Next prediction</h3><code>ridge:v3</code></div>
        <label for="rp-seed">Seed</label>
        <div class="rp-row"><input id="rp-seed" type="text" inputmode="numeric" autocomplete="off" aria-describedby="rp-hint rp-error">
          <button data-preset></button></div>
        <p id="rp-hint">Whole number from 0 to 9999</p>
        <p id="rp-error" role="alert"></p>
        <h4>Crop</h4>
        ${group('crop','Crop',[['landscape','Landscape'],['square','Square']],flow.crop)}
        <div class="rp-status" role="status"></div>
        <button data-render>Run model <span aria-hidden="true">→</span></button>
        <p class="rp-message" role="status"></p>
        ${ux?`<div class="rp-compare">
          <div class="rp-row"><strong>Compare with run 17</strong>
          <button data-alternate aria-expanded="${alternate}" aria-controls="rp-diff">${alternate?labels.undo:labels.action}</button></div>
          <pre id="rp-diff" ${alternate?'':'hidden'}></pre>
          <div class="rp-code">
            <div class="rp-row"><strong>Draft inputs</strong><button data-copy="draft">Copy draft</button></div>
            <pre tabindex="0" data-json="draft"></pre>
            <p data-receipt="draft" role="status"></p>
          </div>
        </div>`:''}
        <p class="rp-foot">Local illustration · No remote model or credits used.</p>
      </div>
    </div>
  </div>`
}
function bindRidge(scene,state,draw,updateHint) {
  const {flow,ux} = state
  const root=scene.querySelector('.rp-lab')
  const get=s=>root.querySelector(s)
  const input=get('#rp-seed')
  const message=get('.rp-message')
  const tickets={saved:0,draft:0}
  const draft=()=>({model:ridgeOriginal.model,seed:Number(flow.raw),crop:flow.crop})
  function sync() {
    const valid=ridgeValid(flow)
    const changes=ridgeDiff(flow)
    state.step = Number(flow.raw!=='41')
    get('[data-preset]').textContent=state.step?'Revert to 41':'Change seed to 92'
    const matchesLatest = flow.latest && flow.latest.seed===Number(flow.raw) && flow.latest.crop===flow.crop
    get('.rp-status').textContent=!valid?'Invalid seed':matchesLatest?'Matches run '+flow.latest.id:flow.raw!=='41'?'Unsaved seed '+flow.raw:
      flow.crop!=='landscape'?'Unsaved crop · Square':'Seed 41 · Landscape'
    input.setAttribute('aria-invalid',String(!valid))
    get('#rp-error').textContent=valid?'':'Use digits only, without leading zeros. Enter 0 to 9999.'
    get('[data-render]').disabled=!valid
    message.textContent=''
    if (ux) {
      ++tickets.draft
      get('#rp-diff').textContent=changes
      get('[data-json=draft]').textContent=valid?ridgeCode(draft()):'Seed required'
      get('[data-copy=draft]').disabled=!valid
      get('[data-receipt=draft]').textContent=''
    }
    updateHint?.()
  }
  input.value=flow.raw
  input.oninput=()=>{flow.raw=input.value;sync()}
  sync()
  function refresh(selector) {
    draw()
    const node=scene.querySelector(selector)
    node.focus({preventScroll:true})
    const r=node.getBoundingClientRect()
    if (r.top<72 || r.bottom>innerHeight) node.scrollIntoView({block:'center'})
  }
  async function copy(button,key) {
    const area=get('[data-json='+key+']')
    const receipt=get('[data-receipt='+key+']')
    const token=++tickets[key]
    const live=()=>root.isConnected && token===tickets[key]
    try {
      await navigator.clipboard.writeText(area.textContent)
      if (live()) receipt.textContent=key==='draft'?'Draft copied.':'Run inputs copied.'
    } catch {
      if (!live()) return
      if (document.activeElement===button || document.activeElement===document.body)
        window.getSelection().selectAllChildren(area)
      receipt.textContent='Clipboard unavailable. Copy the JSON manually.'
    }
  }
  root.onclick=event=>{
    const target=event.target.closest('button')
    if (!target || 'view' in target.dataset) return
    event.stopPropagation()
    const d=target.dataset
    if ('copy' in d) return copy(target,d.copy)
    if ('preset' in d) {
      input.value=flow.raw==='41'?'92':'41'
      input.dispatchEvent(new Event('input'))
    } else if ('crop' in d) {
      flow.crop=d.crop
      for(const el of root.querySelectorAll('[data-crop]')) el.setAttribute('aria-pressed',String(el===target))
      sync()
    } else if ('alternate' in d) {
      state.alternate=!state.alternate
      refresh('[data-alternate]')
      if(state.alternate) scene.querySelector('#rp-diff').scrollIntoView({block:'nearest'})
    } else if ('run' in d) {
      flow.showLatest=d.run==='latest'
      refresh('[data-run="'+d.run+'"]')
    } else if ('render' in d && ridgeValid(flow)) {
      const next = Object.freeze({id:(flow.latest?.id||17)+1,...draft()})
      let image
      try {image=ridgeImage(next)} catch {
        message.textContent='Rendering failed. Your last image and draft are intact. Try Run model again.'
        return
      }
      flow.latest=next
      flow.preview=image
      flow.showLatest=true
      refresh('[data-run=latest]')
      scene.querySelector('.rp-message').textContent='Run '+next.id+' complete. Run 17 is still available.'
    }
  }
}
