// These fixtures describe disjoint phases recorded on one local runner.
const viPhases = [
  {name:'Resolve',plugin:'imports',resource:'src/main.ts',now:82,prior:180},
  {name:'Transform',plugin:'styles',resource:'src/theme.css',now:420,prior:440},
  {name:'Emit',plugin:'assets',resource:'dist/app.js',now:48,prior:80},
]
function buildReport(state,labels) {
  const {step,ux,flow:f} = state
  const missing = !!f.missing
  const compare = ux&&f.compare
  const shares = ux&&state.alternate&&!missing
  const phases = viPhases.map((p,i)=>({...p,now:missing&&i===1?null:p.now}))
  const total = missing?null:phases.reduce((ms,p)=>ms+p.now,0)
  const previous = phases.reduce((ms,p)=>ms+p.prior,0)
  const scale = shares?100:compare?Math.max(total,previous):total
  const pct = (ms,base)=>ms/base*100
  const time = n=>n===null?'Missing':n+' ms'
  const signed = n=>n>0?'+'+n:String(n)
  const selected = phases[step-1]
  function track(value,base,prior) {
    const amount = shares?pct(value,base):value
    const label = shares?amount.toFixed(1)+'%':time(value)
    return `<span class="vi-track ${prior?'vi-prior':''}">
      ${compare?`<span>${prior?'#237':'#238'}</span>`:''}
      <span class="vi-bar">${scale&&value!==null?`<i style="width:${amount/scale*100}%"></i>`:''}</span>
      <b>${label}</b></span>`
  }
  function breakdown(p) {
    const change = p.now-p.prior
    const delta = compare&&!missing?`<p>Since #237 · ${signed(change)} ms · ${signed(Number((pct(p.now,total)-pct(p.prior,previous)).toFixed(1)))} percentage points</p>`:''
    return `<div class="vi-detail" id="vi-detail" role="status">
      <div class="vi-row"><strong>plugin: ${p.plugin}</strong><button data-close>Hide plugin</button></div>
      <p>${p.name} · ${p.resource}</p>
      <p>#238 · ${time(p.now)}${ux&&total?' of '+time(total)+' · '+pct(p.now,total).toFixed(1)+'%':''}</p>
      ${compare?`<p>#237 · ${time(p.prior)} of ${time(previous)} · ${pct(p.prior,previous).toFixed(1)}%</p>`:''}
      ${delta}
    </div>`
  }
  return `<div class="work vi-report">
    <div class="vi-grid">
      <div class="brandbar"><strong><svg width="34" height="32" viewBox="0 0 36 34" aria-hidden="true">
        <path d="M1 5L16 9L35 5L18 33Z" fill="#aa78ff"/><path d="M14 3L26 1L21 13L26 12L14 29L17 17L12 18Z" fill="#fff"/>
      </svg>Vite</strong><span>Atlas / Production</span><button data-view="info">Build inputs</button></div>
      <div class="vi-hero">
        <div><span>LOCAL RUNNER &nbsp; / &nbsp; #238</span><h2>Build breakdown</h2></div>
        <div class="vi-total"><span>Elapsed time</span><strong>${total?time(total):'Incomplete'}</strong>
          ${compare?`<span>#237 · ${time(previous)}</span>`:''}</div>
      </div>
      <div class="vi-row vi-tools"><h3>Build phases</h3>
        ${ux?`<button data-compare aria-pressed="${!!compare}">${compare?labels.close:labels.compare}</button>
          <button data-alternate ${missing?'disabled':''}>${missing?'Shares unavailable':state.alternate?labels.undo:labels.action}</button>`:''}
      </div>
      ${missing?`<p role="alert">Transform timing missing. Total and shares unavailable. Restore the trace to compare complete runs.</p>`:''}
      <div class="vi-row vi-legend"><span>${!ux?'Duration in milliseconds':shares?labels.shares:labels.durations}</span>
        <span>${scale?'0 — '+(shares?'100%':time(scale)):'Scale unavailable'}</span></div>
      <div class="vi-phases" role="group" aria-label="Inspect a build phase">
        ${phases.map((p,i)=>`<button data-phase="${i+1}" aria-label="Inspect ${p.name.toLowerCase()}" aria-describedby="vi-time-${i}" aria-expanded="${step===i+1}">
          <span class="vi-name"><small>0${i+1}</small><span>${p.name}${ux&&step===i+1?`<small>${p.plugin} · ${time(p.now)}</small>`:''}</span></span>
          <span id="vi-time-${i}">${track(p.now,total,false)}${compare?track(p.prior,previous,true):''}</span>
        </button>`).join('')}
      </div>
      ${selected?breakdown(selected):''}
      <div class="vi-row vi-foot">
        <div class="decision-note">${ux?(missing?'Waiting for complete timings':compare?'Same runner · Each share uses its own build total.':'Select a phase to inspect its plugin and duration.'):'Main browser bundle · Three sequential phases'}</div>
        <button data-missing>${missing?'Restore transform timing':'Simulate missing timing'}</button>
      </div>
    </div></div>`
}
function bindBuildReport(scene,state,draw) {
  const root = scene.querySelector('.vi-report')
  const f = state.flow
  function show(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function choose(index) {
    state.step = index
    show('[data-phase="'+index+'"]')
  }
  function close() {
    const index = state.step
    state.step = 0
    show('[data-phase="'+index+'"]')
  }
  root.onkeydown = e=>{
    if (e.isComposing||e.ctrlKey||e.altKey||e.metaKey) return
    if (e.key==='Escape'&&state.step) {
      e.preventDefault()
      return close()
    }
    const index = Number(e.target.dataset.phase)
    if (!index) return
    const next = {ArrowDown:Math.min(3,index+1),ArrowUp:Math.max(1,index-1),Home:1,End:3}[e.key]
    if (!next) return
    e.preventDefault()
    choose(next)
  }
  root.onclick = event=>{
    const b = event.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = b.dataset
    if ('phase' in d) return state.step===Number(d.phase)?close():choose(Number(d.phase))
    if ('close' in d) return close()
    if ('compare' in d) {f.compare = !f.compare;return show('[data-compare]')}
    if ('alternate' in d) {state.alternate = !state.alternate;return show('[data-alternate]')}
    if ('missing' in d) {f.missing = !f.missing;return show('[data-missing]')}
  }
}
