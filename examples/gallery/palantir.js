const dockScans = [
  {id:'L-17',time:'08:14',station:'Loading dock',count:80,verb:'loaded',source:'Outbound manifest · Dock 4'},
  {id:'R-19',time:'08:20',station:'Receiving station',count:68,verb:'received',source:'Arrival count · Bay 2'},
]
const dockCase = 'Case 402'

function varianceCase(state,labels) {
  const [load,receipt] = dockScans
  const gap = load.count-receipt.count
  const scans = dockScans.map((event,i)=>`<li>
    <button data-scan="${i}" aria-controls="record-${i}">
      <time>${event.time}</time><span>${event.station}</span><strong>${event.count} ${event.verb}</strong>
    </button>
    <div class="dock-detail" id="record-${i}">${dockCase} / ${event.id} / ${event.source}</div>
  </li>`).join('')
  const units = Array.from({length:load.count},(_,i)=>`<i class="${i<receipt.count?'matched':'missing'}"></i>`).join('')
  return `<section class="work dock-case">
    <div class="brandbar"><strong>Palantir</strong><button data-view="info">Shipment</button></div>
    <div class="dock-head"><div class="dock-category">Inventory exception　 /　 ${dockCase}</div>
      <h2>${gap} units<br>unaccounted for</h2>
      <button data-evidence>Trace the scans</button>
    </div>
    <div class="dock-band">
      <section class="dock-row">
        <div class="dock-index">/0.1</div>
        <h3 tabindex="-1">Evidence</h3>
        <div><div class="dock-strip" aria-hidden="true">${units}</div>
          <div class="dock-key">${receipt.count} received　 /　 ${gap} unmatched</div>
          <ol>${scans}</ol>
        </div>
      </section>
      <section class="dock-row">
        <div class="dock-index">/0.2</div><h3>Ownership</h3>
        <div>
          <div class="dock-owner" role="status"></div>
          <div class="dock-actions">
            <button data-transfer></button>
            ${state.ux?`<button data-alternate data-add="${labels.action}" data-back="${labels.undo}" aria-controls="dock-packet"></button>`:''}
          </div>
          ${state.ux?`<div class="decision-note" id="dock-packet">
            <strong>${dockCase} · Handoff record</strong>
            <div>${load.time} ${load.id} → ${receipt.time} ${receipt.id}</div>
            <div>${load.count} − ${receipt.count} = ${gap} unmatched units</div>
            <p data-packet></p>
            <button data-simulate>Simulate reassignment</button>
          </div>` : ''}
          <div class="dock-conflict" role="alert"></div>
          <button data-reload>Refresh owner</button>
          ${state.ux?`<ol class="dock-log" aria-label="Assignment history"></ol>`:''}
        </div>
      </section>
    </div>
  </section>`
}

function bindVarianceCase(scene,state) {
  const root = scene.querySelector('.dock-case')
  const find = css=>root.querySelector(css)
  const transfer = find('[data-transfer]')
  const summary = find('[data-alternate]')
  const f = state.flow
  f.events ??= []
  f.ledger ??= [{id:dockCase,owner:'Intake'}]
  f.version ??= 0
  const current = ()=>f.ledger.at(-1)
  function update() {
    const owner = f.ledger[f.version].owner
    const stale = f.version!==f.ledger.length-1
    for (const button of root.querySelectorAll('[data-scan]')) {
      const expanded = f.events.includes(button.dataset.scan)
      button.setAttribute('aria-expanded',expanded)
      button.nextElementSibling.hidden = !expanded
    }
    find('.dock-owner').textContent = `Owner · ${owner}　 /　 Open · ${dockScans[0].count-dockScans[1].count} unmatched`
    transfer.textContent = owner==='Operations'?'Return to intake':'Assign to operations'
    transfer.disabled = Boolean(f.conflict)
    find('.dock-conflict').textContent = f.conflict?
      'Assignment blocked. Another analyst changed the owner. Refresh to review the new assignment.':''
    find('[data-reload]').hidden = !f.conflict
    if (!summary) return
    summary.textContent = state.alternate?summary.dataset.back:summary.dataset.add
    summary.setAttribute('aria-expanded',state.alternate)
    find('#dock-packet').hidden = !state.alternate
    find('[data-packet]').textContent = 'Revision '+(f.version+1)+' · '+owner+' owns the investigation. Counts are unchanged.'
    const other = find('[data-simulate]')
    other.disabled = stale
    other.textContent = stale?'Reassignment simulated':'Simulate reassignment'
    find('.dock-log').innerHTML = f.ledger.slice(0,f.version+1).map((entry,i)=>
      `<li>${entry.id} · Revision ${i+1} · ${entry.owner}</li>`).join('')
  }
  function refresh() {
    f.version = f.ledger.length-1
    f.conflict = false
    state.step = Number(current().owner==='Operations')
  }
  update()
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view') || button.disabled) return
    e.stopPropagation()
    const d = button.dataset
    let target = button
    if ('scan' in d) {
      f.events = f.events.includes(d.scan)?f.events.filter(i=>i!==d.scan):[...f.events,d.scan]
    } else if ('evidence' in d) {
      target = find('h3')
      target.scrollIntoView({block:'start'})
    } else if (button===summary) state.alternate = !state.alternate
    else if ('simulate' in d) {
      const owner = current().owner==='Audit'?'Intake':'Audit'
      f.ledger.push({id:dockCase,owner})
      target = transfer
    } else if (button===transfer) {
      const snapshot = f.ledger[f.version]
      if (snapshot.id!==dockCase || snapshot!==current()) {
        f.conflict = true
        target = find('[data-reload]')
      } else {
        f.ledger.push({id:dockCase,owner:snapshot.owner==='Operations'?'Intake':'Operations'})
        refresh()
      }
    } else if ('reload' in d) {
      refresh()
      target = transfer
    }
    update()
    target.focus()
  }
}
