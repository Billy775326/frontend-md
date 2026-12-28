// The two edits have stable identities. A local size edit never rewrites the unit.
function patchValues(state) {
  const {flow,step,alternate} = state
  const size = step ? 12 : flow.local ? 11 : 10
  const unit = flow.pixels ? 'px' : 'em'
  const pending = Number(!step && !flow.keepSize) + Number(!flow.pixels && !alternate)
  const file = 'const size = '+size+'\nconst unit = "'+unit+'"\n\nexport const labelWidth = String(size) + unit\n'
  return {size,unit,pending,file}
}

function patchReview(state,labels) {
  const {flow,step,ux,alternate} = state
  const {size,unit,pending,file} = patchValues(state)
  const conflict = flow.local && !flow.rebased
  const font = flow.font ?? 16
  const row = (number,mark,text) => `<div class="cu-line" data-mark="${mark}"><span>${number}</span><b>${mark}</b><code>${text}</code></div>`
  const unitChoice = alternate ? 'Unit retained · em' : flow.pixels ? 'Applied · px' : 'Pending'
  const sizeChoice = conflict ? 'File changed' : flow.keepSize ? 'Size retained' : step ? 'Applied · 12' : 'Pending'
  const progress = pending ? pending+' remaining' : 'All reviewed'
  const preview = ux ? `<div class="cu-scale decision-note">
    <div class="cu-row">
      <label for="cu-font">Label font <span>${font} px</span></label>
      <input id="cu-font" type="range" min="12" max="20" step="1" value="${font}" aria-valuetext="${font} pixels">
    </div>
    <div class="cu-ruler" style="font-size:${font}px">
      <div><i style="width:${size}em"></i></div>
      <div><i style="width:${size}px"></i></div>
    </div>
    <div class="cu-readings"><span>${size}em = <b>${size*font}</b> px</span><span>${size}px = ${size} px</span></div>
    <p>${unit==='em'?'The label scales with its font.':'Fixed width. The label no longer scales with its font.'}</p>
  </div>` : ''
  return `<div class="work cu-patch">
    <div class="brandbar">
      <strong><svg width="26" height="26" viewBox="0 0 30 30" fill="#f54e00" aria-hidden="true"><path d="M15 0 29 8 15 16 1 8ZM1 10l13 8v12L1 22Zm28 0-13 8 8 1-8 11 13-8Z"/></svg>Cursor</strong>
      <span>Atlas / Typography</span>
      <button data-view="info">File outline</button>
      <a download="format.ts" href="data:text/plain;charset=utf-8,${encodeURIComponent(file)}">Download format.ts ↓</a>
    </div>
    <div class="cu-main">
      <div class="cu-heading"><div>
        <h2>Review suggested edits</h2>
        <p>Widen the label without losing font-relative spacing.</p>
      </div>
      <div class="cu-stages"><span>Read</span><span>Edited</span><span>${pending?'Review':'Done'}</span></div></div>
      <section class="cu-editor" aria-label="Patch review">
        <div class="cu-header cu-row"><code>src / <strong>format.ts</strong></code><div role="status">${progress}</div></div>
        <div class="cu-hunk">
          <div class="cu-row"><h3>01 <span>Label size</span></h3><div class="cu-state">${sizeChoice}</div></div>
          ${step||flow.keepSize?row(1,'','const size = '+size):row(1,'−','const size = '+(flow.rebased?11:10))+row(1,'+','const size = 12')}
          ${conflict?`<div class="cu-conflict" role="alert">The file now says 11. Refresh this change before applying 12.</div>`:''}
          <div class="cu-actions">
            ${conflict?'<button data-refresh class="cu-apply">Refresh size diff</button>':
            `<button data-size class="${step?'':'cu-apply'}" ${flow.keepSize?'disabled':''}>${step?'Undo first change':'Accept first change'}</button>
            ${!step && (ux||flow.keepSize)?`<button data-keep>${flow.keepSize?'Reopen size suggestion':'Reject size change'}</button>`:''}`}
            ${!step&&!flow.keepSize&&!flow.local?'<button class="cu-quiet" data-local>Simulate local edit</button>':''}
          </div>
        </div>
        <div class="cu-hunk">
          <div class="cu-row"><h3>02 <span>CSS unit</span></h3><div class="cu-state">${unitChoice}</div></div>
          ${flow.pixels||alternate?row(2,'','const unit = "'+unit+'"'):row(2,'−','const unit = "em"')+row(2,'+','const unit = "px"')}
          ${preview}
          <div class="cu-actions">
            <button data-unit ${alternate?'disabled':''}>${flow.pixels?'Undo unit change':'Accept unit change'}</button>
            ${ux&&!flow.pixels?`<button data-alternate>${alternate?labels.undo:labels.action}</button>`:''}
            ${!ux&&alternate?'<button data-reopen>Reopen unit suggestion</button>':''}
          </div>
        </div>
        ${row(4,'','export const labelWidth = String(size) + unit')}
        <div class="cu-bottom cu-row">
          <div>Working file <code>${size}${unit}</code></div>
          <button data-file aria-expanded="${!!flow.open}">${flow.open?'Hide file':'Inspect file'}</button>
        </div>
        ${flow.open?`<div class="cu-inspect"><pre>${file}</pre><p>Downloads contain the working file. Pending edits stay out.</p></div>`:''}
      </section>
      <p class="cu-note">Local patch · Changes and downloads stay on this device.</p>
    </div>
  </div>`
}

function bindPatch(scene,state,draw) {
  const root = scene.querySelector('.cu-patch')
  const {flow} = state
  const slider = root.querySelector('#cu-font')
  if (slider) slider.oninput = () => {
    flow.font = Number(slider.value)
    slider.setAttribute('aria-valuetext',flow.font+' pixels')
    root.querySelector('.cu-scale label span').textContent = flow.font+' px'
    root.querySelector('.cu-ruler').style.fontSize = flow.font+'px'
    root.querySelector('.cu-readings b').textContent = patchValues(state).size * flow.font
  }
  function show(selector) {
    draw()
    scene.querySelector(selector).focus()
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const action = button.dataset
    if ('size' in action) {
      state.step = 1-state.step
      show('[data-size]')
    } else if ('keep' in action) {
      flow.keepSize = !flow.keepSize
      show('[data-keep]')
    } else if ('unit' in action) {
      flow.pixels = !flow.pixels
      show('[data-unit]')
    } else if ('alternate' in action || 'reopen' in action) {
      state.alternate = !state.alternate
      show(state.ux?'[data-alternate]':'[data-unit]')
    } else if ('local' in action) {
      flow.local = true
      show('[data-refresh]')
    } else if ('refresh' in action) {
      flow.rebased = true
      show('[data-size]')
    } else if ('file' in action) {
      flow.open = !flow.open
      show('[data-file]')
    }
  }
  root.onkeydown = event => {
    if (event.key === 'Escape' && flow.open && !event.isComposing) {
      event.preventDefault()
      root.querySelector('[data-file]').click()
    }
  }
}
