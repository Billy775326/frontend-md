// Fixtures never connect to a hosting account. A review can export a local plan only.
const vcBuilds = [
  {id:'71cb9f26',branch:'feat/search',label:'Latest',title:'Add search to the header',links:['Explore','Saved','Search']},
  {id:'71cb320e',branch:'fix/nav',label:'Previous',title:'Restore the Saved navigation link',links:['Explore','Saved']},
]
const vcLive = [
  {id:'a15d0bee',links:['Explore']},
  {id:'a15d9f70',links:['Explore','Guides']},
]
function deploymentReview(state,labels) {
  const {ux,step,flow:f} = state
  const compare = ux&&state.alternate
  const live = vcLive[Number(!!f.advanced)]
  const source = vcBuilds[step?step-1:0]
  const domain = build=>'atlas-'+build.id+'.example.com'
  const plan = f.review
  const fresh = plan&&!plan.invalidated&&plan.source===source.id&&plan.expectedLive===live.id
  const tabs = ['Explore','Saved','Search','Guides']
  const view = source.links.includes(f.view)?f.view:'Explore'
  const added = source.links.filter(link=>!live.links.includes(link))
  const removed = live.links.filter(link=>!source.links.includes(link))
  const screens = {Explore:'Find your next trail.',Saved:'2 saved trails',Search:'Search the trail guide'}
  const summary = {Explore:'Coastal loop · 8.4 km',Saved:'Coastal loop · Ridge walk',Search:'Suggested · Forest ridge'}
  const inspect = (build,i)=>`<div class="vc-build ${step===i+1?'vc-selected':''}">
      <div><small>${build.label} preview</small><strong>${build.title}</strong>
        <code>${build.branch} · ${build.id}</code><code>${domain(build)}</code></div>
      <button data-open="${i+1}" aria-expanded="${step===i+1}">${step===i+1?'Close preview':'Inspect '+build.label.toLowerCase()}</button>
    </div>`
  const diff = compare?`<div class="vc-diff">
    <div class="vc-columns" role="table" aria-label="Header navigation changes">
      <div role="row"><strong role="columnheader">Header link</strong><strong role="columnheader">Live · ${live.id}</strong><strong role="columnheader">Preview · ${source.id}</strong></div>
      ${tabs.filter(t=>live.links.includes(t)||source.links.includes(t)).map(t=>`<div role="row">
        <span role="rowheader">${t}</span><span role="cell">${live.links.includes(t)?'Visible':'Absent'}</span>
        <span role="cell">${live.links.includes(t)?source.links.includes(t)?'Unchanged':'Removed':'Added'}</span>
      </div>`).join('')}
    </div>
    ${!plan?`<button data-review class="vc-primary">Review promotion</button>`:''}
  </div>`:''
  const review = compare&&plan?`<div class="vc-plan">
    <h3>Promotion plan</h3>
    ${fresh?`<p>From <b>${source.branch} · ${source.id}</b> at ${domain(source)}</p>
      <p>To <b>Production · ${plan.expectedLive}</b> at ${plan.destination}</p>
      <p>Only a local JSON file will be created.</p>`:
      `<p role="alert">Production changed during review. Original · ${plan.expectedLive}. Current · ${live.id}. Review the updated comparison before saving.</p>`}
    <div class="vc-row">
      <button data-cancel>Cancel review</button>
      ${fresh?`<a class="vc-primary" download="atlas-${source.id}.json" href="data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(plan,null,2))}">Save local plan</a>`:
        '<button data-review class="vc-primary">Review updated target</button>'}
    </div></div>`:''
  return `<section class="work vc-project">
    <div class="brandbar"><strong><span></span>Vercel</strong><code>/ Atlas</code><button data-view="info">Project details</button></div>
    <div class="vc-content">
      <div class="vc-heading"><small>ATLAS / DEPLOYMENTS</small><h2>Preview deployments</h2></div>
      <div class="vc-live"><div><span>Production</span><strong>atlas.example.com</strong></div>
        <div><small>Visitors see</small><code data-live>main · ${live.id}</code></div></div>
      <div class="vc-builds">${vcBuilds.map(inspect).join('')}</div>
      ${step?`<div class="vc-preview">
        <div class="vc-row"><strong>Commit ${source.id}</strong><code>${domain(source)}</code></div>
        ${ux?`<div class="vc-summary">
          <strong>Preview only · ${added.join(' and ')}</strong>
          <span>${removed.length?'Missing from preview · '+removed.join(' and '):'Visitors still see '+live.id}</span>
        </div>`:''}
        <div class="vc-site">
          <div class="vc-row"><b>Atlas</b>${source.links.map(t=>`<button data-screen="${t}" aria-pressed="${t===view}">${t}</button>`).join('')}</div>
          <div class="vc-mesh"><strong>${screens[view]}</strong><span>${summary[view]}</span></div>
        </div></div>`:''}
      ${ux?`<div class="vc-check">
        <div class="vc-row"><div class="decision-note" role="status">Preview ${source.id} → Production ${live.id}</div>
        <button data-alternate aria-expanded="${!!compare}">${compare?labels.undo:labels.action}</button></div>
        ${diff}${review}
        ${f.notice?`<p role="status">${f.notice}</p>`:''}
      </div>`:''}
      <div class="vc-row vc-footer"><small>Local project · No deployment access</small>
        ${ux?`<button data-advance>${f.advanced?'Restore sample production':'Simulate production update'}</button>`:''}</div>
    </div></section>`
}
function bindDeployments(scene,state,draw) {
  const root = scene.querySelector('.vc-project')
  const f = state.flow
  function show(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing) return
    const close = state.ux&&state.alternate?
      (f.review?'[data-cancel]':'[data-alternate]'):'[data-open][aria-expanded=true]'
    if (!root.querySelector(close)) return
    event.preventDefault()
    root.querySelector(close).click()
  }
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    f.notice = ''
    if ('open' in d) {
      state.step = state.step===Number(d.open)?0:Number(d.open)
      if (f.review) f.notice = 'Review cleared. Check the selected preview before preparing a new plan.'
      f.review = null
      f.view = 'Explore'
      return show('[data-open="'+d.open+'"]')
    }
    if ('screen' in d) {
      f.view = d.screen
      return show('[data-screen="'+f.view+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      f.review = null
      return show('[data-alternate]')
    }
    if ('cancel' in d) {
      f.review = null
      return show('[data-review]')
    }
    if ('advance' in d) {
      f.advanced = !f.advanced
      if (f.review) f.review.invalidated = true
      return show(f.review?'[data-review]':'[data-advance]')
    }
    if ('review' in d) {
      const source = vcBuilds[state.step?state.step-1:0]
      f.review = {project:'Atlas',source:source.id,branch:source.branch,
        destination:'atlas.example.com',expectedLive:vcLive[Number(!!f.advanced)].id}
      show('[data-cancel]')
    }
  }
}
