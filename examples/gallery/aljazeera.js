const railDispatches = [
  ['10:45','First passengers arrive','The first train has pulled into Central after a seven-minute trip. Passengers leaving the station can now reach the market square on foot.'],
  ['10:38','Service begins at Riverfront','The train has left platform three. A station attendant waved the driver through as the final doors closed.'],
  ['10:33','Doors open for boarding','Staff have opened all four carriages. The first passengers are taking seats near the windows overlooking the river.'],
  ['10:30','Platform opens to visitors','Passengers have begun filing on to platform three at Riverfront. Families are waiting behind the yellow line for the first train to Central.'],
  ['10:15','A shorter route into the city','Until today, commuters from the riverfront had to change buses at the north bridge. The new train runs straight to the central district.'],
  ['10:00','Queues form outside Riverfront','The gates are still closed. Station staff are directing passengers to the east entrance, where a temporary ticket desk has opened.'],
]

function railCoverage(state,labels) {
  const {step,ux,flow:f} = state
  const mark = ux && state.alternate
  const paused = ux && f.paused
  const control = `<button data-updates aria-expanded="${!!step}" ${paused&&!f.received?'disabled':''}>${step?'Hide new entries':'Show 3 updates'}</button>`
  const stories = railDispatches.map(([time,title,body],i)=>{
    if (i<3&&!step) return ''
    const original = i===3
    return `<section class="dispatch-entry" data-time="${time}">
      ${original&&ux?`<div class="dispatch-tools decision-note">
        ${control}
        ${step?'<button data-latest>Read latest</button>':f.received?'<span>3 saved updates</span>':'<span>3 updates waiting</span>'}
      </div>`:''}
      <div class="dispatch-meta">
        <time datetime="${time}">${original&&mark?'Marked · ':''}${time}</time>
        ${original&&ux?`<button data-alternate aria-pressed="${mark}">${mark?labels.undo:labels.action}</button>`:''}
      </div>
      <h3 tabindex="-1">${title}</h3><p>${body}</p>
      ${i===0&&mark?'<button data-return>Back to 10:30</button>':''}
      ${original?`<div class="dispatch-correction">
        <strong>Correction · Platform three</strong>
        <button data-correction aria-expanded="${!!f.correction}">${f.correction?'Close correction':'What changed?'}</button>
        ${f.correction?'<p>An earlier version said platform two. The station has confirmed that the departure is from platform three.</p>':''}
      </div>`:''}
    </section>`
  }).join('')
  return `<section class="work dispatch-blog">
    <div class="brandbar"><strong>Al Jazeera</strong><span>News</span><span>Transport</span><button data-view="info">Background</button></div>
    <div class="dispatch-page">
      <div class="dispatch-lead">
        <div class="dispatch-kicker"><b>LIVE</b> Transport</div>
        <h2>New rail line opens between Riverfront and Central</h2>
        <p>Follow the first passenger train on the new link into the city centre.</p>
        <small>By the transport desk · All times local</small>
      </div>
      <div class="dispatch-content">
        <div>
          <div class="dispatch-feed">
            <strong>${paused?'Coverage interrupted':'Live updates'}</strong>
            <span role="status">Last received ${f.received?'10:45':'10:30'}</span>
            ${ux?`<button data-feed>${paused?'Retry connection':'Simulate interruption'}</button>`:control}
          </div>
          ${stories}
        </div>
        <div class="dispatch-context">
          <figure><div class="dispatch-photo" role="img" aria-label="Passengers waiting beside a commuter train"></div>
            <figcaption>Passengers wait at Riverfront station. <span>Illustration</span></figcaption>
          </figure>
          <h3>What we know</h3>
          <ul><li>The new line connects two districts without a bus transfer.</li>
            <li>Trains leave from platform three at Riverfront.</li>
            <li>Step-free access is available at the east entrance.</li></ul>
        </div>
      </div>
    </div>
  </section>`
}

function bindRailCoverage(scene,state,draw) {
  const root = scene.querySelector('.dispatch-blog')
  const anchor = '[data-time="10:30"] h3'
  const heading = selector=>scene.querySelector(selector)
  function read(selector) {
    const target = heading(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'center'})
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('latest' in d) return read('[data-time="10:45"] h3')
    if ('return' in d) return read(anchor)
    const before = heading(anchor).getBoundingClientRect().top
    const f = state.flow
    if ('updates' in d) {
      state.step = 1-state.step
      f.received = true
    }
    if ('alternate' in d) state.alternate = !state.alternate
    if ('correction' in d) f.correction = !f.correction
    if ('feed' in d) f.paused = !f.paused
    draw()
    const next = heading('[data-'+Object.keys(d)[0]+']')
    next.focus({preventScroll:true})
    if (state.ux&&('updates' in d||'alternate' in d)) {
      window.scrollBy(0,heading(anchor).getBoundingClientRect().top-before)
    } else if (next.getBoundingClientRect().bottom>innerHeight) next.scrollIntoView({block:'center'})
  }
}
