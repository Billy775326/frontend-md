// Account values are read-only. Only the preview's column descriptor is exported.
const rtAccounts = Object.freeze([
  {id:'A-014',name:'Lina',home:'Paris',billing:'Lyon'},
  {id:'A-029',name:'Arun',home:'Milan',billing:'Rome'},
  {id:'A-035',name:'Cam',home:'Nice',billing:'Nice'},
  {id:'A-048',name:'Sam',home:'Oslo',billing:null},
].map(item=>Object.freeze(item)))

function mappingStudio(state,labels) {
  const {ux,flow:f,step} = state
  const compare = ux&&state.alternate
  const billing = step===1
  const blocked = billing&&f.missing
  const fallback = ux&&billing&&!blocked&&!!f.fallback
  const source = billing?'billing.city':'home.city'
  const descriptor = {table:'accounts',column:'City',source,onBlank:fallback?'home.city':null}
  const file = encodeURIComponent(JSON.stringify(descriptor,null,2)+'\n')
  const visible = rtAccounts.slice(0,f.extra?4:2)
  if (f.reverse) visible.reverse()
  const rows = visible.map(account=>{
    const invoice = f.missing?'Source unavailable':account.billing??'No billing city'
    const inherited = fallback&&account.billing===null
    const value = !billing||inherited?account.home:invoice
    const change = blocked?'Unavailable':inherited?'Home fallback':
      billing&&account.billing===null?'Blank':value===account.home?'Unchanged':'Changed'
    return {...account,invoice,value,change}
  })
  const tally = name=>rows.filter(r=>r.change===name).length
  const note = ['Changed','Unchanged','Blank','Home fallback','Unavailable']
    .filter(name=>tally(name)).map(name=>tally(name)+' '+name.toLowerCase()).join(' · ')
  const fields = ['Home city','Billing city']
  const columns = compare?['Customer','Home → Billing','City']:['Customer','City']
  return `<div class="work rt-mapping">
    <div class="brandbar"><strong><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><path fill="currentColor" d="M0 3H28L22 10H0ZM0 12H22L16 19H0ZM0 21H16L12 26H0Z"/></svg>Retool</strong><span>Apps / Customer directory</span><button data-view="info">Schema</button></div>
    <div class="rt-body">
      <div class="rt-heading"><h2>Bind customer fields</h2><span>Preview only</span></div>
      <div class="rt-board">
        <div class="rt-source">
          <h3>City column</h3><p>Choose a field from accounts</p>
          <div role="group" aria-label="Address source">
          ${fields.map((name,i)=>`<button data-source="${i}" aria-label="${name}" aria-pressed="${i===step}" ${i&&f.missing?'disabled':''}>
            <span>${name}</span><span aria-hidden="true">${i&&f.missing?'!':i===step?'✓':'→'}</span></button>`).join('')}
          </div>
          <code>accounts.${source}</code>
          ${f.missing?'<p role="alert">Billing city is unavailable. Restore the field or choose Home city.</p><button data-missing>Restore billing field</button>':''}
          ${ux&&billing&&!blocked?`<button data-fallback aria-pressed="${fallback}">${fallback?'✓ ':''}Use home for blanks</button>`:''}
          ${ux?`<button class="rt-main" data-alternate>${compare?labels.undo:labels.action}</button>`:''}
        </div>
        <div class="rt-preview">
          <div class="rt-line"><h3>Live preview</h3><button data-order>${f.reverse?'Original order':'Reverse order'}</button></div>
          ${ux?`<div class="rt-tally decision-note" role="status"><strong>${fields[step]} → City</strong>
            <span>${note} · 0 source writes</span></div>`:''}
          <div role="table" aria-label="Customer city preview" class="rt-table ${compare?'rt-compare':''}">
            <div role="row">${columns.map(c=>`<div role="columnheader">${c}</div>`).join('')}</div>
            ${rows.map(r=>`<div role="row" data-account="${r.id}">
              <div role="rowheader"><strong>${r.name}</strong> <span>${r.id}</span></div>
              ${compare?`<div role="cell" data-label="Home → Billing">${r.home} → ${r.invoice}</div>`:''}
              <div role="cell" data-label="City"><strong>${r.value}</strong> ${ux&&!blocked?`<span>${r.change}</span>`:''}</div>
            </div>`).join('')}
          </div>
          <div class="rt-line rt-export"><span>${rows.length} sample accounts</span>
            ${blocked?'<strong>Export paused</strong>':`<a download="city-binding.json" href="data:application/json;charset=utf-8,${file}">Download mapping</a>`}</div>
        </div>
      </div>
      <div class="rt-line rt-demo"><span>Sample data</span>
        <button data-extra aria-pressed="${!!f.extra}">${f.extra?'Use original two rows':'Include same and blank cities'}</button>
        ${!f.missing?'<button data-missing>Simulate missing billing field</button>':''}
      </div>
    </div></div>`
}
function bindMapping(scene,state,draw) {
  const root = scene.querySelector('.rt-mapping')
  const f = state.flow
  function show(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = event=>{
    if (event.key==='Escape'&&!event.isComposing&&state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('source' in d) {
      state.step = Number(d.source)
      return show('[data-source="'+state.step+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return show('[data-alternate]')
    }
    if ('order' in d) {f.reverse = !f.reverse;return show('[data-order]')}
    if ('fallback' in d) {f.fallback = !f.fallback;return show('[data-fallback]')}
    if ('extra' in d) {f.extra = !f.extra;return show('[data-extra]')}
    if ('missing' in d) {
      f.missing = !f.missing
      return show(f.missing?'[data-missing]':'[data-source="'+state.step+'"]')
    }
  }
}
