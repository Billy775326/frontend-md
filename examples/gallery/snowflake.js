function warehouseUsage(state,labels) {
  const {ux,flow:f} = state
  const local = ux&&state.alternate&&!f.unavailable
  const zone = local?'UTC+08':'UTC'
  const hour = 3600000
  const start = Date.UTC(2026,4,2,22)
  const instant = minutes=>start+minutes*60000
  const pad = n=>String(n).padStart(2,'0')
  function format(ms,short=false) {
    const date = new Date(ms+(local?8:0)*hour)
    const day = short?date.getUTCDate():pad(date.getUTCDate())
    return 'May '+day+' '+pad(date.getUTCHours())+':'+pad(date.getUTCMinutes())
  }
  const jobs = [
    {id:916,name:'Refresh',from:0,to:30,units:2},
    {id:917,name:'Transform',from:60,to:105,units:6},
    {id:918,name:'Import',from:105,to:135,units:6},
    {id:919,name:'Index',from:135,to:180,units:4},
  ]
  // The fictional meter accrues uniformly inside each job.
  function within(job,bucket) {
    const overlap = Math.max(0,Math.min(job.to,bucket+60)-Math.max(job.from,bucket))
    return job.units*overlap/(job.to-job.from)
  }
  const buckets = [0,60,120].map(from=>({
    from,units:jobs.reduce((sum,job)=>sum+within(job,from),0),
  }))
  const selected = state.step?jobs.find(job=>job.id===f.job)||jobs[2]:null
  const max = Math.max(...buckets.map(b=>b.units))
  const total = buckets.reduce((sum,b)=>sum+b.units,0)
  function detail(job) {
    const totals = new Map()
    for (const {from} of buckets) {
      const units = within(job,from)
      const day = format(instant(from)).slice(0,6)
      if (units) totals.set(day,(totals.get(day)??0)+units)
    }
    return `<div class="sf-detail decision-note" role="status">
      <h3>${job.name} job ${job.id} · ${job.units} units</h3>
      <p>${format(instant(job.from))} — ${format(instant(job.to))} ${zone}</p>
      ${ux?`<div class="sf-days">${Array.from(totals,([day,units])=>`<b>${day} · ${units} units</b>`).join('')}</div>`:''}
    </div>`
  }
  return `<section class="work sf-usage">
    <div class="brandbar"><strong><svg width="32" height="32" viewBox="-17 -17 34 34" aria-hidden="true" stroke="#249edc" stroke-width="3" stroke-linecap="round" fill="none">
      ${Array.from({length:6},(_,i)=>`<path transform="rotate(${i*60})" d="M0-5V-15M-4-12 0-8 4-12"/>`).join('')}
    </svg>snowflake</strong><button data-view="info">Metering</button></div>
    <div class="sf-heading"><div><span>WAREHOUSE 08 · MAY 2026</span><h2>Warehouse <em>usage</em></h2></div>
      ${ux?`<button data-alternate aria-pressed="${local}">${local?labels.undo:labels.action}</button>`:''}
    </div>
    <div class="sf-band"><div class="sf-body">
      <div class="sf-panel">
        <div class="sf-row"><h3>Hourly usage · ${zone}</h3><span>${total} units in 3 hours</span></div>
        <div class="sf-chart" aria-label="Hourly warehouse consumption">
          ${buckets.map(({from,units})=>{
            const share = selected?within(selected,from):0
            return `<div class="sf-bucket">
              <b>${units} units</b>
              <div class="sf-bar" style="height:${units/max*100}px"><i style="height:${share/units*100}%"></i></div>
              <span>${format(instant(from),true)}</span>
              ${selected?`<small>${share} of ${units}</small>`:''}
            </div>`
          }).join('')}
        </div>
        <div class="sf-row"><span>${selected?'Navy · job '+selected.id+' share in each hour':'Sky blue · all jobs'}</span>
          <button data-inspect aria-expanded="${!!selected}">${selected?'Overview':'Inspect spike'}</button></div>
      </div>
      ${selected?`<section class="sf-jobs">
        <div class="sf-list" aria-label="Contributing jobs">${jobs.map(job=>`<button data-job="${job.id}" aria-pressed="${job===selected}">${job.name} ${job.id}</button>`).join('')}</div>
        ${detail(selected)}
      </section>`:''}
      ${ux?`<div class="sf-row sf-test"><span role="status">${f.unavailable?'Offset unavailable · Showing UTC for every interval.':'Display time zone · '+zone}</span>
        <button data-zone>${f.unavailable?'Retry UTC+08':'Simulate offset failure'}</button>
      </div>`:''}
    </div></div>
    <div class="sf-base">Sample usage · Warehouse 08 · ${zone}</div>
  </section>`
}

function bindWarehouseUsage(scene,state,draw) {
  const root = scene.querySelector('.sf-usage')
  const f = state.flow
  root.onkeydown = e=>{
    if (state.step&&e.key==='Escape'&&!e.isComposing) {
      e.preventDefault()
      root.querySelector('[data-inspect]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    let control
    if ('inspect' in d) {
      state.step = state.step?0:1
      f.job = 918
      control = '[data-inspect]'
    } else if ('job' in d) {
      f.job = +d.job
      control = '[data-job="'+f.job+'"]'
    } else if ('alternate' in d) {
      state.alternate = f.unavailable||!state.alternate
      f.unavailable = false
      control = '[data-alternate]'
    } else {
      f.unavailable = !f.unavailable
      state.alternate = !f.unavailable
      control = '[data-zone]'
    }
    draw()
    const target = scene.querySelector(control)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
    if ('inspect' in d&&state.step) scene.querySelector('.sf-jobs').scrollIntoView({block:'nearest'})
  }
}
