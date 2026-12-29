function subscriptionCosts(state,labels) {
  const {step,ux,alternate,flow:f} = state
  f.seats ??= 1
  f.open ??= [false,false]
  const months = step?12:1
  const period = months===1?'1 month':'12 months'
  const money = n=>(n<0?'−':'')+'$'+Math.abs(n)
  const plans = [12,16].map((base,i)=>{
    const unit = i?4:6
    const extra = (f.seats-1)*unit
    const monthly = i&&f.missing?null:base+extra
    const once = f.exportData&&!i?18:0
    return {name:'Plan '+(i?'B':'A'),base,unit,extra,monthly,once,total:monthly===null?null:monthly*months+once}
  })
  const [a,b] = plans
  const delta = b.total===null?null:b.total-a.total
  const lead = delta===null?'Difference unavailable':delta===0?'Equal cost':(delta>0?'Plan A':'Plan B')+' costs '+money(Math.abs(delta))+' less'
  const option = (key,index,label,selected)=>`<button data-pick="${key}" data-value="${index}" aria-pressed="${selected}">${label}</button>`
  const cell = (caption,value)=>`<div><span>${caption}</span><strong>${value}</strong></div>`
  const plan = (p,i)=>{
    const available = p.total!==null
    return `<section class="nw-plan">
      <div class="nw-summary">
        <h4>${p.name}</h4>
        ${cell('Monthly charge',available?money(p.monthly):'Missing rate')}
        ${cell('One-time export',money(p.once))}
        ${cell('Total · '+period,available?money(p.total):'Unavailable')}
        <button data-item="${i}" aria-expanded="${f.open[i]}" aria-controls="nw-bill-${i}">${f.open[i]?'Hide':'Show'} ${p.name} details</button>
      </div>
      <div class="nw-bill" id="nw-bill-${i}" ${f.open[i]?'':'hidden'}>
        ${cell('First seat / month',available?money(p.base):'Rate missing')}
        ${cell('Extra seats / month',(f.seats-1)+' × '+money(p.unit)+' = '+money(p.extra))}
        ${cell('Recurring · '+period,available?months+' × '+money(p.monthly)+' = '+money(months*p.monthly):'Unavailable')}
        ${cell('Export · once',f.exportData?(i?'Included':'$18'):'Not requested')}
      </div>
    </section>`
  }
  function calculation() {
    if (delta===null) return '<p>Restore the Plan B rate to compare costs. Plan A is still available.</p>'
    const recurring = b.monthly-a.monthly
    const extra = b.once-a.once
    return `<div class="nw-equation">
      ${cell('Monthly · B minus A',money(b.monthly)+' − '+money(a.monthly)+' = '+money(recurring))}
      ${cell('Recurring · '+period,months+' × '+(recurring<0?'('+money(recurring)+')':money(recurring))+' = '+money(months*recurring))}
      ${cell('One-time · B minus A',money(b.once)+' − '+money(a.once)+' = '+money(extra))}
      ${cell('Net · B minus A',money(months*recurring)+(extra<0?' − ':' + ')+money(Math.abs(extra))+' = '+money(delta))}
    </div>`
  }
  return `<section class="work nw-cost">
    <div class="brandbar"><strong>NerdWallet</strong><button data-view="info">Assumptions</button></div>
    <div class="nw-hero"><div class="nw-body">
      <span>SMALL BUSINESS　/　SUBSCRIPTIONS</span>
      <h2>Compare plan costs</h2>
      <p>Two sample team plans. All prices in USD.</p>
    </div></div>
    <div class="nw-body">
      <section class="nw-choices">
        <fieldset><legend>Billing period</legend><div>
          ${option('period',0,'1 month',!step)}${option('period',1,'12 months',!!step)}
        </div></fieldset>
        <fieldset><legend>Team size</legend><div>
          ${[1,3,5].map(n=>option('seats',n,n===1?'1 seat':n+' seats',n===f.seats)).join('')}
        </div></fieldset>
        <label><input type="checkbox" data-export ${f.exportData?'checked':''}>Include a one-time data export</label>
      </section>
      ${ux?`<div class="decision-note">
        <div class="nw-ruling">
          <div role="status"><span>${period} · ${f.seats} ${f.seats===1?'seat':'seats'}${f.exportData?' · One export':''}</span>
          <strong>${lead}</strong></div>
          <button data-alternate aria-expanded="${alternate}" aria-controls="nw-proof">${alternate?labels.undo:labels.action}</button>
        </div>
        <div id="nw-proof" ${alternate?'':'hidden'}>${calculation()}</div>
      </div>`:''}
      <h3>${step?'12-month totals':'Monthly totals'}</h3>
      <div class="nw-table">${plans.map(plan).join('')}</div>
      <div class="nw-demo"><span>${f.missing?'Plan B has no base rate. Its total cannot be calculated.':'The first seat is included in each base rate.'}</span>
        <button data-rate>${f.missing?'Restore Plan B rate':'Simulate missing rate'}</button>
      </div>
    </div>
  </section>`
}

function bindSubscriptionCosts(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.nw-cost')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const content = target.getAttribute('aria-expanded')==='true'&&scene.querySelector('#'+target.getAttribute('aria-controls'))
    if (target.getBoundingClientRect().top<94||(content||target).getBoundingClientRect().bottom>innerHeight) {
      target.scrollIntoView({block:'center'})
    }
  }
  root.onchange = event=>{
    if (!event.target.hasAttribute('data-export')) return
    event.stopPropagation()
    f.exportData = event.target.checked
    render('[data-export]')
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    const current = event.target.closest('button[aria-expanded=true]')
    const open = current||root.querySelector('button[aria-expanded=true]')
    if (open) {
      event.preventDefault()
      open.click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.pick) {
      if (d.pick==='period') state.step = Number(d.value)
      else f.seats = Number(d.value)
      return render('[data-pick="'+d.pick+'"][data-value="'+d.value+'"]')
    }
    if ('item' in d) {
      f.open[d.item] = !f.open[d.item]
      return render('[data-item="'+d.item+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('rate' in d) {
      f.missing = !f.missing
      render('[data-rate]')
    }
  }
}
