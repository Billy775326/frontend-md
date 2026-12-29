function enrichmentDesk(state,labels) {
  const {flow:f,ux,step} = state
  if (f.size===undefined) f.size = 'use'
  const filtered = ux&&state.alternate
  const size = f.changed?38:32
  const city = step===1?'Porto':step===2?'Lisbon':'Undecided'
  const cityOwner = step===1?'Account owner':step===2?'Supplier':'Choose a source'
  const sizeOwner = f.size===null?'Needs review':f.size==='skip'?'Leave empty':'Supplier'
  const sizeValue = f.size===null?'Undecided':f.size==='skip'?'Missing':size
  const ready = step&&f.size!==null
  const summary = step===1?'City preserved · Porto':step===2?'Supplier city selected · Lisbon':'Two cities to compare'
  const result = `<div class="cy-result">
    <div><span>City</span><b>${city}</b><small>${cityOwner}</small></div>
    <div><span>Team size</span><b>${sizeValue}</b><small>${sizeOwner}</small></div>
  </div>`
  return `<section class="work cy-desk">
    <div class="brandbar"><strong>Clay</strong><button data-view="info">Merge policy</button></div>
    <div class="cy-inner">
      <span>Directory / Studio Fieldwork · Company #218</span>
      <h2>Enrich company records</h2>
      <div class="cy-sources">
        <div class="cy-owner"><div><h3>Account owner</h3><span>Directory · Original</span></div>
          <div class="cy-clay" aria-hidden="true"><i></i><i></i><i></i></div></div>
        <div class="cy-source"><div><h3>Supplier</h3><span>Profile · Revision ${f.changed?2:1}</span></div>
          <div class="cy-clay" aria-hidden="true"><i></i><i></i><i></i></div></div>
      </div>
      ${f.saved?`<section class="cy-recap"><h3 tabindex="-1" role="status">Review saved · Company #218</h3>${result}</section>`:`
      <div class="cy-row cy-head"><h3>Field review</h3>
        ${ux?`<button data-alternate aria-pressed="${!!filtered}">${filtered?labels.undo:labels.action}</button>`:''}
      </div>
      ${filtered?`<div class="cy-count" role="status">${step?'All resolved for City':'1 conflict'} · Team size ${sizeOwner==='Needs review'?'needs review':'excluded from this filter'}</div>`:''}
      <div class="cy-fields">
        <section class="cy-pair">
          <div><b>City</b><small>Conflict</small></div>
          <div><small>Account owner</small>Porto</div>
          <div><small>Supplier</small>Lisbon</div>
          <div class="cy-choices">${step?`<b>${summary}</b><button data-review>Review again</button>`:`
            <button data-original>Keep original city</button><button data-proposed>Use Lisbon</button>`}</div>
        </section>
        ${filtered?'':`<section class="cy-pair">
          <div><b>Team size</b><small>Missing value</small></div>
          <div><small>Account owner</small>Missing</div>
          <div><small>Supplier</small>${size} people</div>
          <div class="cy-choices"><button data-size="use" aria-pressed="${f.size!=='skip'&&f.size!==null}">Use ${size}</button>
          <button data-size="skip" aria-pressed="${f.size==='skip'}">Leave empty</button></div>
        </section>`}
      </div>
      ${ux?`<section class="decision-note"><h3>Proposed record</h3>${result}</section>`:''}
      ${f.problem?`<p role="alert">${f.problem}</p>`:''}
      <div class="cy-row cy-submit"><span>${ready?'Review ready · No changes saved yet':!step?'Choose a city to continue.':'Review the new team size.'}</span>
        <button class="cy-save" data-save ${ready?'':'disabled'}>${f.failed?'Retry merge':'Apply review'}</button></div>`}
      <div class="cy-row cy-tools"><span>Local simulation</span>
        ${!f.saved?`${!f.changed?'<button data-refresh>Update supplier</button>':''}
          <button data-fail aria-pressed="${!!f.fail}">${f.fail?'Allow merge':'Fail next merge'}</button>`:''}
        <button data-reset-desk>Reset example</button>
      </div>
    </div>
  </section>`
}

function bindEnrichmentDesk(scene,state,draw) {
  const root = scene.querySelector('.cy-desk')
  const f = state.flow
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = event=>{
    if (event.key==='Escape'&&state.ux&&state.alternate&&!f.saved) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn||btn.disabled||btn.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = btn.dataset
    if ('resetDesk' in d) {
      state.step = 0
      state.alternate = false
      state.flow = {}
      return render('[data-original]')
    }
    if (f.saved) return
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('fail' in d) {
      f.fail = !f.fail
      return render('[data-fail]')
    }
    if ('save' in d&&state.step&&f.size!==null) {
      if (f.fail) {
        f.fail = false
        f.failed = true
        f.problem = 'Merge failed. Nothing was saved. Both decisions are still here.'
        return render('[data-save]')
      }
      f.saved = true
      return render('.cy-recap h3')
    }
    f.failed = false
    if ('refresh' in d) {
      f.changed = true
      f.size = null
      f.problem = 'The supplier changed team size from 32 to 38. Review this field again.'
      state.alternate = false
      return render('[data-size=use]')
    }
    if ('size' in d) {
      f.size = d.size
      f.problem = ''
      return render('[data-size="'+d.size+'"]')
    }
    if (f.size!==null) f.problem = ''
    if ('original' in d||'proposed' in d) {
      state.step = 'original' in d?1:2
      return render('[data-review]')
    }
    if ('review' in d) {
      state.step = 0
      return render('[data-original]')
    }
  }
}
