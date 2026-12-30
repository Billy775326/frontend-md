// Project a fixed terrain grid for the fictional scene used in both runs.
function terrainPreview() {
  const lines = []
  const point = (x,z)=>{
    const ridge = (cx,cz,w)=>Math.exp(-((x-cx)**2+(z-cz)**2)/w)
    const y = 132*ridge(20,11,44)+86*ridge(10,15,28)+52*ridge(27,3,17)
    return (x*14+z*6)+','+Math.round(110+z*4-x-y)
  }
  for (let z=0;z<21;z++) {
    const row = Array.from({length:33},(_,x)=>point(x,z))
    lines.push(`<path d="M${row.join(' ')}V210H${z*6}Z" fill="black" stroke="none"/>
      <polyline points="${row.join(' ')}" fill="none"/>`)
    if (z) lines.push(`<path d="${row.map((p,x)=>'M'+point(x,z-1)+'L'+p).join('')}" />`)
  }
  return `<svg viewBox="-1 -14 572 206" aria-hidden="true" stroke="#76b900" stroke-width="1">${lines.join('')}</svg>`
}

function frameLab(state,labels) {
  const {ux,alternate,flow:f} = state
  const a4k = !!f.baseline
  const b4k = !!state.step
  const detail = f.ultra?'Ultra':'High'
  const a = a4k?52:95
  const b = f.ultra?(b4k?null:67):(b4k?46:86)
  const resolution = a4k!==b4k
  const differences = []
  if (resolution) differences.push('Different resolutions')
  if (f.ultra) differences.push('Different presets')
  if (b===null) differences.push('Studio B has no run for 4K Ultra')
  const blocked = differences.length>0
  const size = high=>high?'4K':'1080p'
  const chart = (name,high,preset,fps)=>`<div class="gpu-run">
    <div><strong>Studio ${name}</strong><span>${size(high)} · ${preset} · FP32</span></div>
    <div class="gpu-measure">
      ${fps===null?'<span class="gpu-missing">No sample</span>':
      `<div class="gpu-track" aria-hidden="true"><i style="width:${fps}%"></i></div><b>${fps} fps</b>`}
    </div>
  </div>`
  const summary = blocked?'Ranking paused':alternate && ux?`Studio A leads by ${a-b} fps`:'Matched conditions'
  return `<section class="work gpu-lab">
    <div class="brandbar"><strong>NVIDIA</strong><span>Studio / Performance</span><button data-view="info">Test setup</button></div>
    <div class="gpu-hero">
      <div><span>Graphics benchmarks</span><h2>Viewport performance</h2><p>Compare two workstations rendering the same terrain scene.</p></div>
      ${terrainPreview()}
    </div>
    <div class="gpu-body">
      <h3>Terrain flythrough</h3>
      <p>Average frame rate · 60 seconds · Native rendering</p>
      <div class="gpu-plot ${ux && blocked?'gpu-split':''}" aria-label="Frame rates" role="group">
        ${chart('A',a4k,'High',a)}
        ${chart('B',b4k,detail,b)}
      </div>
      <div class="gpu-strip">
        <div class="gpu-settings">
          <strong>Studio B</strong>
          <button data-resolution>${resolution?'Match resolution':b4k?'Compare 1080p':'Compare 4K'}</button>
          <button data-preset>${f.ultra?'Match detail':'Try Ultra detail'}</button>
        </div>
        ${ux?`<button data-alternate aria-pressed="${alternate}" ${blocked&&!alternate?'disabled aria-describedby="gpu-reason"':''}>${alternate?(blocked?'Cancel comparison':labels.undo):labels.action}</button>`:''}
      </div>
      <div class="gpu-comparison ${ux?'decision-note':''}" role="status">
        <strong>${summary}</strong>
        <p id="gpu-reason">${blocked?differences.join(' · '):`${size(a4k)} · High detail · FP32 on both systems`}</p>
        ${ux&&blocked?`<p>${b===null?'Choose High detail to use a recorded run.':f.ultra?'Use the same detail preset on both systems.':'Match resolution to return Studio B to '+size(a4k)+', or keep '+size(b4k)+' for both.'}</p>`:''}
        ${ux&&resolution&&!f.ultra?`<button data-align>Use ${size(b4k)} for both</button>`:''}
      </div>
    </div>
  </section>`
}

function bindFrameLab(scene,state,draw) {
  const root = scene.querySelector('.gpu-lab')
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.disabled || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    let focus = '[data-resolution]'
    if ('resolution' in d) state.step = Number(!state.step)
    if ('align' in d) state.flow.baseline = !!state.step
    if ('preset' in d) {
      state.flow.ultra = !state.flow.ultra
      focus = '[data-preset]'
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      focus = '[data-alternate]'
    }
    draw()
    scene.querySelector('.gpu-lab '+focus).focus()
  }
}
