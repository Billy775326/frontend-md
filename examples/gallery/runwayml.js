// Silent, procedural footage. Frame 240 is the first frame of the second shot.
const shotRate = 24
const shotLength = 16*shotRate
function shotClock(frame) {
  const pad=n=>String(n).padStart(2,'0')
  return '00:'+pad(Math.floor(frame/shotRate))+':'+pad(frame%shotRate)
}
function shotPaint(canvas,frame) {
  const ctx=canvas.getContext('2d')
  if (!ctx) throw Error('Canvas unavailable')
  const w=canvas.width,h=canvas.height
  const lake=frame>=240
  const time=frame/shotRate-(lake?10:0)
  const sky=ctx.createLinearGradient(0,0,0,h*.72)
  const colors=lake?['#132238','#466681','#f0b6a0']:['#18383f','#90a5a2','#f7deaf']
  colors.forEach((c,i)=>sky.addColorStop(i/2,c))
  ctx.fillStyle=sky
  ctx.fillRect(0,0,w,h)
  const cx=w*(lake?.32:.68)-time*2,cy=h*(lake?.36:.24)
  const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,w*.39)
  glow.addColorStop(0,'#fffbe3')
  glow.addColorStop(.14,lake?'#ffba8d88':'#ffe1a591')
  glow.addColorStop(1,'#ffffef00')
  ctx.fillStyle=glow
  ctx.fillRect(0,0,w,h)
  ctx.beginPath()
  ctx.arc(cx,cy,lake?32:18,0,Math.PI*2)
  ctx.fillStyle='#fff7d9'
  ctx.fill()
  const noise=(x,i)=>Math.sin(x*.006+i*21)+.35*Math.sin(x*.021-i)+.12*Math.cos(x*.058+i*19)+
    .055*Math.sin(x*.147-i*7)+.03*Math.cos(x*.292+i*5)
  // Project successive ridgelines as the camera flies down the valley.
  const focal=w*.82
  for(let layer=0;layer<10;layer++){
    const depth=3400/(layer+2)-time*(lake?1:5)
    const projected=focal/depth
    const offset=(time-5)*(lake?1:7)
    const slope=layer%2?1:-1
    const horizon=x=>{
      const world=(x-w/2)/projected+offset
      const ridge=noise(world,layer+2)*27
      const valley=Math.max(0,slope*world-30+Math.sin(layer*3.8)*130)
      if (lake) return h*(.39+layer*.024)+projected*(ridge*.37-valley*.17)
      return h*(.245+layer*.085)+projected*(ridge*.84-valley*.64+11)
    }
    const tint=lake?205:174
    const fill=ctx.createLinearGradient(0,0,0,h)
    const light=lake?38-layer*3.2:44-layer*4.1
    fill.addColorStop(0,'hsl('+tint+' 22% '+Math.max(4,light-4)+'%)')
    fill.addColorStop(.77,'hsl('+tint+' 17% '+(light+(9-layer)*4)+'%)')
    fill.addColorStop(1,'hsl('+tint+' 23% '+Math.max(2,light-4)+'%)')
    ctx.fillStyle=fill
    ctx.beginPath()
    ctx.moveTo(0,h)
    for(let x=0;x<=w;x+=2) ctx.lineTo(x,horizon(x))
    ctx.lineTo(w,h)
    ctx.fill()
    if (!lake && layer>=4) {
      ctx.beginPath()
      for(let j=-145;j<145;j++){
        const x=w/2+(j*2.5-offset)*projected
        if (x<0 || x>w) continue
        const y=horizon(x)+2,size=projected*(3.4+2.6*Math.cos(j*321+layer))
        ctx.moveTo(x-size*.17,y)
        ctx.lineTo(x,y-size)
        ctx.lineTo(x+size*.17,y)
      }
      ctx.fill()
    }
  }
  if (lake) {
    const water=ctx.createLinearGradient(0,h*.59,0,h)
    water.addColorStop(0,'#89949e')
    water.addColorStop(1,'#162938')
    ctx.fillStyle=water
    ctx.fillRect(0,h*.59,w,h)
    for(let n=0;n<250;n++) {
      const p=n/250
      const x=cx+Math.sin(n*711+time*2)*(25+p*80)
      ctx.fillStyle='rgba(255,221,181,'+(1-p)*.55+')'
      ctx.fillRect(x,h*(.59+p*.41),5+12*p,1)
    }
  }
  // Three birds cross the first shot, each with its own wing cycle.
  if(!lake) for(let n=0;n<3;n++){
    const x=140+time*65+n*36,y=85+Math.sin(time*.65+n)*14+n*9
    const flap=5*Math.sin(time*6+n*2)
    ctx.strokeStyle='#172729'
    ctx.lineWidth=1.8
    ctx.beginPath()
    ctx.moveTo(x-10,y-flap)
    ctx.quadraticCurveTo(x-4,y-flap-2,x,y)
    ctx.quadraticCurveTo(x+4,y-flap-2,x+10,y-flap)
    ctx.stroke()
  }
  canvas.dataset.frame=frame
}
function shotPage(state,labels) {
  const {flow,ux,step,alternate} = state
  flow.marks ??= [96,240]
  flow.selection ??= [0,shotLength]
  flow.cursor ??= 0
  const mark = (n,label)=>`<div class="rw-mark">
    <label for="rw-${n}">${label} frame</label>
    <input id="rw-${n}" data-mark="${n}" type="number" step="1" min="${n}" max="${shotLength-1+n}" aria-describedby="rw-error">
    <output data-time="${n}"></output>
    <input data-handle="${n}" aria-label="${label} point" type="range" min="0" max="${shotLength}" step="1">
  </div>`
  return `<div class="work rw-stage">
    <div class="brandbar"><strong>Runway</strong><span>Ridge trail</span><button data-view="info">Edit list</button></div>
    <div class="rw-title"><h2>Edit a shot</h2><small>24 fps · 00:16:00</small></div>
    <canvas width="1152" height="480" role="img" aria-label="A camera glides through a forested valley before a cut to a lake"></canvas>
    <div class="rw-panel">
      <div class="rw-transport"><button data-play>Play</button><output data-clock></output><input type="range" step="any" data-seek aria-label="Scrub selection">
        <span data-duration></span></div>
      ${ux?`<div class="rw-editor">
        <div class="rw-track" aria-hidden="true"><span></span></div>
        ${mark(0,'In')}${mark(1,'Out')}
        <p id="rw-error" role="alert"></p>
        <p class="rw-tip">Out is the first frame left out. The lake begins at frame 240.</p>
      </div>`:''}
      <div class="rw-actions">
        ${ux?`<button data-alternate aria-pressed="${alternate}">${alternate?labels.undo:labels.action}</button>`:''}
        <button data-trim>${step?'Restore full clip':'Trim to selection'}</button>
        ${ux && step?'<button data-apply hidden>Apply new marks</button>':''}
        <a download="ridge-trail-edit.json">Save edit list ↓</a>
      </div>
      <div class="rw-state decision-note" role="status"></div>
      <button data-retry hidden>Retry playback</button>
      <p class="rw-tip">Original motion study · Silent · Times shown as minutes, seconds and frames</p>
    </div></div>`
}
function bindShot(scene,state,draw) {
  const root=scene.querySelector('.rw-stage')
  const {flow,ux}=state
  const find=s=>root.querySelector(s)
  const canvas=find('canvas')
  const seek=find('[data-seek]')
  const play=find('[data-play]')
  const preview=find('[data-alternate]')
  const status=find('.rw-state')
  const retry=find('[data-retry]')
  const fields=[...root.querySelectorAll('[data-mark]')]
  const handles=[...root.querySelectorAll('[data-handle]')]
  const committed=()=>state.step?flow.selection:[0,shotLength]
  const range=()=>ux && state.alternate?flow.marks:committed()
  const duration=([a,b])=>Number(((b-a)/shotRate).toFixed(3))
  const seconds=f=>String(f/shotRate).padStart(2,'0')
  const loopLabel=()=>flow.marks.some(f=>f%shotRate)?flow.marks.map(shotClock).join('–'):flow.marks.map(seconds).join('–')
  let request,playing=false
  const valid=()=>flow.marks.every(Number.isInteger) && flow.marks[0]>=0 && flow.marks[1]<=shotLength && flow.marks[1]>flow.marks[0]
  function stop() {
    cancelAnimationFrame(request)
    playing=false
    play.textContent='Play'
  }
  function paint(frame) {
    const [a,b]=range()
    flow.cursor=Math.max(a,Math.min(b,Math.round(frame)))
    seek.value=flow.cursor/shotRate
    seek.setAttribute('aria-valuetext',shotClock(flow.cursor))
    find('[data-clock]').textContent=shotClock(flow.cursor)
    try {
      shotPaint(canvas,Math.min(flow.cursor,b-1))
    } catch {
      stop()
      retry.hidden=false
      status.textContent='Playback interrupted. Your trim marks are saved. Retry this range.'
      play.disabled=true
      if (ux && state.alternate) {
        flow.cursor=flow.before
        seek.value=flow.cursor/shotRate
        find('[data-clock]').textContent=shotClock(flow.cursor)
        try { shotPaint(canvas,Math.min(flow.cursor,committed()[1]-1)) }
        catch { status.textContent='Preview unavailable. Trim marks retained. Retry playback.' }
      }
    }
  }
  function sync() {
    retry.hidden=true
    play.disabled=false
    const [a,b]=range()
    seek.min=a/shotRate
    seek.max=b/shotRate
    find('[data-duration]').textContent=(state.step?'Clip':'Source')+' duration · '+duration(committed())+' s'
    find('a').href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({
      source:'ridge-trail',fps:shotRate,inFrame:committed()[0],outFrameExclusive:committed()[1],
    },null,2))
    status.textContent=ux && state.alternate?'Loop · '+loopLabel()+' · '+duration(flow.marks)+' s':''
    if (ux) {
      const ok=valid()
      const [start,end]=flow.marks
      fields.forEach((el,n)=>{
        el.setAttribute('aria-invalid',String(!ok))
        handles[n].value=Number.isFinite(flow.marks[n])?flow.marks[n]:0
        find('[data-time="'+n+'"]').textContent=ok?shotClock(flow.marks[n]):'—'
      })
      find('#rw-error').textContent=ok?'':'Enter whole frames from 0 to 384. Out must be later than In.'
      const band=find('.rw-track span')
      band.hidden=!ok
      if (ok) {
        band.style.left=start/shotLength*100+'%'
        band.style.width=(end-start)/shotLength*100+'%'
      }
      preview.disabled=!ok
      find('[data-trim]').disabled=!ok && !state.step
      const update=find('[data-apply]')
      if (update) update.hidden=!ok || (a===flow.selection[0] && b===flow.selection[1] && start===a && end===b)
    }
    paint(flow.cursor)
  }
  function start() {
    stop()
    if (!retry.hidden) return
    const [a,b]=range()
    const cursor=flow.cursor>=b?a:flow.cursor
    const first=performance.now()
    playing=true
    play.textContent='Pause'
    const tick=now=>{
      const position=cursor+Math.floor(Math.max(0,now-first)*shotRate/1000)
      if (position>=b && !(ux && state.alternate)) {paint(b);stop();return}
      const frame=a+(position-a)%(b-a)
      if (frame!==flow.cursor) paint(frame)
      if (playing) request=requestAnimationFrame(tick)
    }
    request=requestAnimationFrame(tick)
  }
  function refresh(selector) {
    draw()
    const button=scene.querySelector(selector)
    button.focus({preventScroll:true})
    const box=button.getBoundingClientRect()
    if(box.top<72 || box.bottom>innerHeight) button.scrollIntoView({block:'center'})
  }
  function edit(n,value) {
    stop()
    if (state.alternate) {
      state.alternate=false
      flow.cursor=flow.before
      preview.textContent='Preview range'
      preview.setAttribute('aria-pressed','false')
    }
    flow.marks[n]=value
    sync()
  }
  fields.forEach((el,n)=>{
    el.value=Number.isFinite(flow.marks[n])?flow.marks[n]:''
    el.oninput=()=>edit(n,el.valueAsNumber)
    handles[n].oninput=()=>{
      el.value=handles[n].value
      edit(n,el.valueAsNumber)
    }
  })
  seek.oninput=()=>{stop();paint(seek.valueAsNumber*shotRate)}
  seek.onkeydown=e=>{
    const delta=e.shiftKey?1:shotRate
    const jump={Home:range()[0],End:range()[1],ArrowRight:flow.cursor+delta,ArrowLeft:flow.cursor-delta}
    if (e.key in jump) {
      e.preventDefault()
      stop()
      paint(jump[e.key])
    }
  }
  root.onclick=event=>{
    const el=event.target.closest('button')
    if (!el || 'view' in el.dataset) return
    event.stopPropagation()
    const d=el.dataset
    if ('retry' in d) {
      flow.cursor=range()[0]
      sync()
      if (retry.hidden) {play.focus();start()}
      return
    }
    if ('play' in d) return playing?stop():start()
    if ('alternate' in d) {
      if (!state.alternate) {flow.before=flow.cursor;flow.cursor=flow.marks[0]}
      else flow.cursor=flow.before
      state.alternate=!state.alternate
      flow.startPreview=state.alternate
      refresh('[data-alternate]')
      const frame=scene.querySelector('.rw-stage canvas')
      if (state.alternate && frame.getBoundingClientRect().bottom<innerHeight*.3)
        frame.scrollIntoView({block:'center'})
      return
    }
    if ('trim' in d || 'apply' in d) {
      state.step='apply' in d || !state.step?1:0
      state.alternate=false
      if(state.step) flow.selection=ux?[...flow.marks]:[96,240]
      flow.cursor=committed()[0]
      refresh('[data-trim]')
    }
  }
  root.onkeydown=e=>{
    if(e.key==='Escape' && ux && state.alternate) {e.preventDefault();preview.click()}
  }
  const visibility=()=>{if(document.hidden) stop()}
  find('[data-view]').addEventListener('click',stop)
  document.addEventListener('visibilitychange',visibility)
  sync()
  if (ux && state.alternate && flow.startPreview) start()
  flow.startPreview=false
  return ()=>{stop();document.removeEventListener('visibilitychange',visibility)}
}
