function activityWeek(state,labels) {
  const {ux,alternate,flow:f} = state
  const older = !!f.older
  const missing = !older && !!state.step
  const week = older?'May 25–31':'June 1–7'
  const dates = older?'May':'June'
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
  const values = older?[75,60,0,94,69,78,65]:[70,98,missing?null:84,66,92,81,72]
  const recorded = values.filter(n=>n!==null)
  const total = recorded.reduce((sum,n)=>sum+n,0)
  const mean = (total/recorded.length).toFixed(1)
  const day = f.day??2
  const date = i=>days[i]+', '+dates+' '+(i+(older?25:1))
  const title = n=>n===null?'No reading':n+' min'
  const explanation = values[day]===null?'This day has no synced activity record.':
    values[day]===0?'The ring recorded zero active minutes.':'Active minutes recorded for this day.'
  const bar = (n,i)=>`<button data-day="${i}" aria-pressed="${day===i}" aria-label="${date(i)}, ${n===null?'no reading':n+' active minutes'}">
      <span class="oura-value">${n??'—'}</span>
      <span class="oura-track">${n===null?'<i class="oura-gap"></i>':`<i class="oura-fill" style="height:${n}%"></i>`}</span>
      <span class="oura-weekday">${days[i].slice(0,3)}</span>
    </button>`
  return `<section class="work oura-week">
    <div class="brandbar"><strong>ŌURA</strong><span>My trends</span><button data-view="info">Week guide</button></div>
    <div class="oura-story">
      <div>
        <span>Activity journal</span>
        <h2>Your week</h2>
        <div class="oura-day" role="status">
          <strong>${date(day)}</strong>
          <h3>${title(values[day])}</h3>
          <p>${explanation}</p>
        </div>
      </div>
      <div class="oura-photo" role="img" aria-label="Gold ring in soft afternoon light"></div>
    </div>
    <div class="oura-data">
      <div class="oura-top">
        <div><h3>Daily activity</h3><span>${week}, 2026 · Minutes</span></div>
        <button data-week>${older?'Next week':'Previous week'}</button>
      </div>
      <div class="oura-chart" role="group" aria-label="Active minutes by day">${values.map(bar).join('')}</div>
      ${ux && (day!==2 || (!missing&&!older))?`<div class="oura-selection" aria-hidden="true">${date(day)} · ${title(values[day])}</div>`:''}
      <div class="oura-actions">
        <div role="status">
          <strong>${missing?'Wednesday missing':older?'Wednesday recorded · 0 min':'All days recorded'}</strong>
          ${ux?`<p>${missing?'No synced reading for June 3. This day is excluded from the average.':older?'The zero on May 27 counts toward the average.':'Average based on every day this week.'}</p>`:''}
        </div>
        ${ux?`<button data-alternate aria-expanded="${alternate}" aria-controls="oura-coverage">${alternate?labels.undo:labels.action}</button>`:''}
      </div>
      ${ux?`<div id="oura-coverage" class="decision-note" role="status" ${alternate?'':'hidden'}>
        ${alternate?`<div><span>Recorded</span><strong>${recorded.length} of 7 days</strong></div>
        <div><span>Daily average</span><strong>${mean} min</strong></div>
        <p>${total} minutes across ${recorded.length} recorded days.</p>`:''}
      </div>`:''}
      <div class="oura-sync"><span>${older?'May 27 · Archived reading':'June 3 · Sync simulation'}</span>
        ${older?'':`<button data-sync>${missing?'Restore reading':'Remove Wednesday'}</button>`}
      </div>
    </div>
  </section>`
}

function bindActivityWeek(scene,state,draw) {
  const root = scene.querySelector('.oura-week')
  const f = state.flow
  const refresh = selector=>{
    draw()
    scene.querySelector('.oura-week '+selector).focus()
  }
  const select = day=>{
    f.day = day
    refresh('[data-day="'+day+'"]')
  }
  root.onkeydown = event=>{
    if (!event.target.hasAttribute('data-day')) return
    const i = Number(event.target.dataset.day)
    const day = {ArrowLeft:Math.max(0,i-1),ArrowRight:Math.min(6,i+1),Home:0,End:6}[event.key]
    if (typeof day!=='number') return
    event.preventDefault()
    event.stopPropagation()
    select(day)
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('day' in d) return select(Number(d.day))
    if ('week' in d) {
      f.older = !f.older
      return refresh('[data-week]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('sync' in d && !f.older) {
      state.step = Number(!state.step)
      refresh('[data-sync]')
    }
  }
}
