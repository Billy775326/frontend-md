const mobilePeriods = [{month:'April',reset:'May 1'},{month:'May',reset:'June 1'}]
const mobilePlan = [
  {id:'data',title:'Domestic data',unit:'GB',total:20,items:['Streaming','Other apps'],used:[[10,6],[1,1]]},
  {id:'calls',title:'Calls',unit:'min',total:100,items:['Mobile','Landline'],used:[[45,15],[12,0]]},
  {id:'roaming',title:'Roaming data',unit:'GB',total:5,items:['Maps','Other apps'],used:[[1,3],[0,0]]},
]

function planBalance(state,labels) {
  return `<section class="work mobile-balance">
    <div class="brandbar"><strong>vodafone</strong><button data-view="info">Plan details</button></div>
    <div class="mobile-banner"><h2>Mobile<br>usage</h2></div>
    <div class="mobile-content">
      <div class="mobile-switch">
        <div role="group" aria-label="Billing cycle">
          ${mobilePeriods.map((p,i)=>`<button data-cycle="${i}">${p.month} cycle</button>`).join('')}
        </div>
        ${state.ux?`<button data-alternate data-open="${labels.action}" data-back="${labels.undo}" aria-controls="mobile-readings"></button>`:''}
      </div>
      <div class="mobile-period" role="status"></div>
      <div id="mobile-readings">${mobilePlan.map(m=>`<section data-service="${m.id}">
        <h3>${m.title}</h3>
        <div class="mobile-value"></div>
        ${state.ux?'<div class="decision-note"></div>':''}
        <button data-breakdown="${m.id}" aria-controls="mobile-${m.id}"></button>
        <div id="mobile-${m.id}" class="mobile-log"></div>
      </section>`).join('')}</div>
      ${state.ux?`<div class="mobile-signal"><span role="status"></span><button data-lag></button></div>`:''}
    </div>
  </section>`
}

function bindPlanBalance(scene,state) {
  const root = scene.querySelector('.mobile-balance')
  const find = css=>root.querySelector(css)
  const f = state.flow
  f.open ??= {}
  const comparison = find('[data-alternate]')
  function remaining(m,i) {
    if (m.id==='roaming' && f.delayed===i) return null
    return m.total-m.used[i].reduce((sum,n)=>sum+n,0)
  }
  function drawMeter(m,i) {
    const row = find(`[data-service="${m.id}"]`)
    const left = remaining(m,i)
    const current = mobilePeriods[i]
    const unit = ' '+m.unit
    const unavailable = left===null
    const value = unavailable?'Unavailable':left+unit+' left'
    const meter = unavailable?'<span>Waiting for the partner network</span>':
      `<span>of ${m.total}${unit} included</span>
       <div role="meter" aria-label="${m.title} left" aria-valuemin="0" aria-valuemax="${m.total}" aria-valuenow="${left}" aria-valuetext="${value}">
         <i style="width:${100*left/m.total}%"></i>
       </div>`
    row.querySelector('.mobile-value').innerHTML = `<strong>${value}</strong>${meter}<div>Resets ${current.reset}</div>`
    if (comparison) {
      const note = row.querySelector('.decision-note')
      const other = remaining(m,1-i)
      const baseline = mobilePeriods[1-i].month
      note.hidden = !state.alternate
      if (unavailable || other===null) {
        note.textContent = 'No comparison · '+(unavailable?current.month:baseline)+' reading pending'
      } else {
        const delta = left-other
        const change = (delta>0?'+':delta<0?'−':'')+Math.abs(delta)+unit
        note.innerHTML = `<b>${change}</b> vs ${baseline} <span>${baseline} balance · ${other}${unit}</span>`
      }
    }
    const toggle = row.querySelector('button')
    const expanded = Boolean(f.open[m.id])
    toggle.textContent = (expanded?'Hide ':'View ')+m.id+' usage'
    toggle.setAttribute('aria-expanded',expanded)
    const log = row.querySelector('.mobile-log')
    log.hidden = !expanded
    log.innerHTML = unavailable?'No verified usage for '+current.month+'.':
      `<strong>${current.month} 1–15</strong>` + m.items.map((item,j)=>
        `<div><span>${item}</span><b>${m.used[i][j]}${unit}</b></div>`).join('')+
      `<div><span>Total used</span><b>${m.total-left}${unit}</b></div>`
  }
  function update() {
    const i = state.step
    const compare = comparison && state.alternate
    const month = mobilePeriods[i].month
    for (const button of root.querySelectorAll('[data-cycle]')) {
      button.setAttribute('aria-pressed',Number(button.dataset.cycle)===i)
    }
    find('.mobile-period').textContent = compare?
      month+' minus '+mobilePeriods[1-i].month+' · Balances on day 15':
      'Remaining on '+month+' 15'
    if (comparison) {
      comparison.textContent = compare?comparison.dataset.back:comparison.dataset.open
      comparison.setAttribute('aria-pressed',compare)
      const pending = mobilePeriods[f.delayed]
      find('.mobile-signal span').textContent = pending?
        pending.month+' roaming update delayed. Other readings are available.':'Roaming records up to date'
      find('[data-lag]').textContent = pending?'Retry '+pending.month+' reading':'Simulate roaming delay'
    }
    for (const m of mobilePlan) drawMeter(m,i)
  }
  update()
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('cycle' in d) state.step = Number(d.cycle)
    else if (button===comparison) state.alternate = !state.alternate
    else if (d.breakdown) f.open[d.breakdown] = !f.open[d.breakdown]
    else if ('lag' in d) f.delayed = f.delayed==null?state.step:null
    update()
    button.focus()
  }
}
