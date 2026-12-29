function leadSample({flow:f,step}) {
  const field = step?'Work email':'Email'
  const sample = f.fresh?'B':'A'
  const address = step?(f.fresh?'studio@example.org':''):'team@example.org'
  return {field,sample,address,key:field+' / '+sample}
}

function leadAutomation(state,labels) {
  const {flow:f,ux,step,alternate} = state
  const {field,sample,address,key} = leadSample(state)
  const passed = !step||f.verified===key
  const failed = !passed&&f.failed===key
  const preview = passed&&f.preview
  const mapping = passed?'Test passed':failed?'Test failed':'Retest required'
  const notify = passed?'Ready for preview':'Paused'
  const why = failed?'Work email is empty in sample A. Load sample B and test again.':
    passed?'The contact uses the tested address.':'The previous result is stale. Test the selected field.'
  return `<section class="work zp-flow">
    <div class="brandbar"><strong>zapier</strong><button data-view="info">Workflow settings</button></div>
    <div class="zp-body">
      <span>Studio / Automations / Draft</span>
      <h2>New lead automation</h2>
      <div class="zp-row zp-top"><b role="status">Map · ${mapping}　/　Notify · ${notify}</b>
        ${ux?`<button data-alternate aria-expanded="${!!alternate}">${alternate?labels.undo:labels.action}</button>`:''}</div>
      ${ux?`<div class="decision-note">
        ${alternate?`<div class="zp-path">
          <b>${field} → Map [${passed?'passed':failed?'failed':'stale'}] → Notify [${passed?'ready':'paused'}]</b>
          <div class="zp-row">
            <button data-jump="source">Inspect source</button>
            <button data-jump="map">Inspect mapping</button>
            <button data-jump="notify">Inspect notification</button>
          </div></div>`:''}
        <span>${passed?'All dependent checks passed.':failed?'First failure · Map contact. Notification remains paused.':'Only Map and Notify depend on the changed field.'} Region lookup stays valid.</span>
      </div>`:''}
      <div class="zp-steps">
        <section>
          <small>01 / Customer form</small>
          <h3 data-stage="source" tabindex="-1">Source field</h3>
          <b>${field}</b>
          <div class="zp-value">Sample ${sample}<p>${address||'Empty field'}</p></div>
          <button data-source>${step?'Restore tested mapping':'Change source field'}</button>
          ${step?`<button data-sample ${failed?'aria-describedby="zp-error"':''}>${f.fresh?'Load sample A':'Load sample B'}</button>`:''}
        </section>
        <section>
          <small>02 / Contact directory</small>
          <h3 data-stage="map" tabindex="-1">Map contact</h3>
          <b>${mapping}</b>
          <div class="zp-value">contact.email<p>${passed?address:'No verified output'}</p></div>
          <p ${failed?'role="alert" id="zp-error"':''}>${why}</p>
          <button data-test ${passed?'disabled':'class="zp-go"'}>${failed?'Retry test':'Test mapping'}</button>
        </section>
        <section>
          <small>03 / Sales team</small>
          <h3 data-stage="notify" tabindex="-1">Notify</h3>
          <b>${notify}</b>
          <div class="zp-value">#new-leads<p>${preview?'New lead · '+address:passed?'Preview available':'Waiting for a valid mapping'}</p></div>
          <button data-notice aria-expanded="${!!preview}" ${passed?'class="zp-go"':'disabled'}>${preview?'Close preview':'Preview notification'}</button>
          ${preview?'<p role="status">Preview only · Nothing sent.</p>':''}
        </section>
      </div>
      <div class="zp-row zp-footer"><span>Independent check · Region lookup · US → North America · Passed</span>
        <button data-reset-flow>Reset example</button></div>
      <p>Local test · No directory changes or notifications</p>
    </div>
  </section>`
}

function bindLeadAutomation(scene,state,draw) {
  const root = scene.querySelector('.zp-flow')
  const f = state.flow
  function focus(selector) {
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function render(selector) {
    draw()
    focus(selector)
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    const target = f.preview?'[data-notice]':state.ux&&state.alternate?'[data-alternate]':null
    if (target) {
      event.preventDefault()
      root.querySelector(target).click()
    }
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn||btn.disabled||btn.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = btn.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('jump' in d) return focus('[data-stage="'+d.jump+'"]')
    if ('notice' in d) {
      f.preview = !f.preview
      return render('[data-notice]')
    }
    if ('resetFlow' in d) {
      state.flow = {}
      state.alternate = false
      state.step = 0
      return render('[data-source]')
    }
    f.preview = false
    if ('test' in d&&state.step) {
      const {address,key} = leadSample(state)
      if (address) f.verified = key
      else f.failed = key
      return render(address?'[data-stage=map]':'[data-sample]')
    }
    f.failed = null
    f.verified = null
    if ('sample' in d) {
      f.fresh = !f.fresh
      return render('[data-sample]')
    }
    if ('source' in d) {
      f.fresh = false
      state.step = 1-state.step
      return render('[data-source]')
    }
  }
}
