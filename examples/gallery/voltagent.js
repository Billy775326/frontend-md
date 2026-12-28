// A local replay exposes the same transport boundaries in both editions.
const traceEvents = [
  ['auth','OK',32,'Importer session accepted.'],
  ['fetch','Timeout',900,'No response from the article index within 900 ms.'],
  ['retry','OK',248,'The second fetch returned 18 articles. No further retries.'],
  ['parse','OK',130,'Parsed all 18 articles.'],
  ['store','OK',78,'Stored 18 documents in the sample collection.'],
  ['exit','OK',9,'Content importer finished.'],
  ['metrics','OK',24,'Recorded one failed attempt and one successful retry.'],
  ['summary','OK',12,'18 documents imported. Trace closed.'],
].map(([operation,outcome,ms,detail],i) => ({id:i+1,time:'09:12:'+(43+i),operation,outcome,ms,detail}))

function tracePage(state,labels) {
  const {flow,ux} = state
  flow.visible ??= [1,2,3]
  flow.buffer ??= []
  flow.anchor ??= 3
  flow.link ??= 'connected'
  const filtered = ux && state.alternate
  const offline = flow.link === 'offline'
  const gap = flow.link === 'gap'
  const following = !flow.paused
  const records = flow.visible.map(id => traceEvents[id-1])
  const rows = records.filter(item => !filtered || item.outcome === 'Timeout')
  const current = traceEvents[flow.anchor-1]
  const unread = flow.buffer.length
  const resume = unread ? unread + ' newer ' + (unread === 1 ? 'event' : 'events') + ' · Resume' : 'Resume following'
  const count = filtered ? '1 timeout' : records.length + ' events'
  const closed = flow.link === 'complete'
  const status = offline ? 'Disconnected' : gap ? 'Reconnected · Gap at #7' : closed ? 'Replay complete' : 'Connected'
  const marker = rows.some(item=>item.id === current.id)
  const detail = `<div class="va-detail"><div class="va-reading reading">
    <div class="va-detail-title"><strong>#${current.id} / ${current.operation}</strong><span>${current.time} UTC · ${current.ms} ms</span></div>
    <p>${current.detail}</p></div>
    ${ux && current.id === 2 ? `<div class="va-attempts">
      ${traceEvents.slice(1,3).map(item=>`<div>
        <span>Attempt ${item.id-1} · ${item.outcome}</span>
        <div class="va-track" aria-hidden="true"><div style="width:${100*item.ms/900}%"></div></div>
        <span>${item.ms} ms</span>
      </div>`).join('')}
    </div>` : ''}
    <div class="va-actions">
      <button data-payload aria-expanded="${!!flow.payload}">${flow.payload?'Hide':'Show'} event JSON</button>
      ${ux ? '<button data-freeze>Capture visible events</button>' : ''}
    </div>
    ${flow.payload ? '<pre tabindex="0">' + JSON.stringify(current,null,2) + '</pre>' : ''}
  </div>`
  const shot = flow.shot
  return `<div class="work va-stream">
    <div class="brandbar"><strong><span aria-hidden="true">❯_</span> VoltAgent</strong><button data-view="info">Trace context</button></div>
    <div class="va-content">
      <div class="va-intro">
        <div><div class="va-meta">Observability / Run 083</div><h2>Live event stream</h2><p>Content importer · Local replay · UTC</p></div>
        <svg aria-hidden="true" viewBox="0 0 400 108"><path stroke="#373737" stroke-dasharray="4 6" d="M0 54H400"/>
          ${traceEvents.map((item,i)=>`<path stroke="${flow.anchor===item.id?'#00d992':flow.visible.includes(item.id)?'#bdbdbd':'#454545'}" stroke-width="3" fill="none" d="M${i*50} 54h10l5 ${8+item.ms/25}l12 -${16+item.ms/12.5}l5 ${8+item.ms/25}h18"/>`).join('')}
        </svg>
      </div>
      <div class="va-console">
        <div class="va-bar">
          <div class="va-file">importer.trace <span>/ ${count}</span></div>
          ${ux ? `<button data-alternate aria-pressed="${filtered}">${filtered ? labels.undo : labels.action}</button>` : ''}
          <button data-to="1">${following ? 'Pause and inspect' : resume}</button>
        </div>
        <div class="va-report" role="status" aria-atomic="true">${status} · ${following ? 'Following' : 'Paused'} ${unread ? '· ' + unread + ' waiting ' : ''}· Last received ${traceEvents[Math.max(...flow.visible,...flow.buffer)-1].time} UTC</div>
        <div class="va-log" aria-label="Recorded events" role="group">
          ${rows.map(item => `<button data-event="${item.id}" aria-pressed="${item.id === current.id}">
            <span>#${item.id}</span><time>${item.time}</time><strong>${item.operation}</strong><span>${item.outcome}</span><span>${item.ms} ms</span>
          </button>`).join('')}
        </div>
        ${!marker ? '<p class="va-filter">Current event #' + current.id + ' is outside this filter.</p>' : ''}
        ${detail}
      </div>
      <div class="va-link">
        <div>
          <h3>Replay connection</h3>
          <p>${offline ? 'Last received events are still available. Reconnect to check for gaps.' :
            gap ? 'Missing event #7. Event #8 arrived out of sequence.' :
            closed ? 'All eight event IDs received.' :
            unread ? 'The stream is still receiving events. Resume to read the waiting batch.' :
            flow.visible.length > 3 ? 'The first six events have arrived. Simulate a connection loss to replay recovery.' :
            'Pause to inspect the timeout. The next batch arrives during inspection.'}</p>
        </div>
        <button data-link>${offline ? 'Reconnect' : gap ? 'Recover #7' : closed ? 'Replay run' : 'Simulate disconnect'}</button>
      </div>
      ${ux && shot ? `<div class="va-link" role="status"><div><h3>Captured events · ${shot.events.map(e=>'#'+e.id).join(', ')}</h3>
        <p>Run 083 · ${shot.connection} · ${shot.buffered} buffered at capture</p></div>
        <a download="importer-083.json" href="data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(shot,null,2))}">Download JSON</a></div>` : ''}
    </div>
  </div>`
}

function bindTrace(scene,state,draw) {
  const { flow } = state
  const root = scene.querySelector('.va-stream')
  const log = root.querySelector('.va-log')
  log.scrollTop = flow.scroll || 0
  const receive = ids => {
    const incoming = ids.filter(id=>!flow.visible.includes(id) && !flow.buffer.includes(id))
    if (flow.paused) flow.buffer.push(...incoming)
    else {
      flow.visible.push(...incoming)
      flow.visible.sort((a,b)=>a-b)
      flow.anchor = flow.visible.at(-1)
    }
  }
  const inspect = id => {
    flow.paused = true
    flow.anchor = id
    flow.payload = false
    if (flow.link === 'connected') receive([4,5,6])
  }
  function activate(button) {
    const data = button.dataset
    let focus = '[data-to]'
    if ('alternate' in data) {
      state.alternate = !state.alternate
      focus = '[data-alternate]'
    } else if ('event' in data) {
      inspect(Number(data.event))
      focus = '[data-event="' + data.event + '"]'
    } else if ('to' in data) {
      if (!flow.paused) inspect(2)
      else {
        flow.paused = false
        const batch = flow.buffer
        flow.buffer = []
        receive(batch)
        flow.payload = false
        state.alternate = false
        flow.scroll = 0
      }
    } else if ('payload' in data) {
      flow.payload = !flow.payload
      focus = '[data-payload]'
    } else if ('freeze' in data) {
      const events = [...log.querySelectorAll('button')].map(row=>traceEvents[Number(row.dataset.event)-1])
      flow.shot = {run:'083',connection:flow.link,buffered:flow.buffer.length,events}
      focus = '[data-freeze]'
    } else if ('link' in data) {
      focus = '[data-link]'
      if (flow.link === 'connected') flow.link = 'offline'
      else if (flow.link === 'offline') {
        flow.link = 'gap'
        receive([3,4,5,6,8])
      } else if (flow.link === 'gap') {
        flow.link = 'complete'
        receive([6,7,8])
      } else {
        state.flow = {shot:flow.shot}
        state.alternate = false
        focus = '[data-to]'
      }
    }
    state.step = Number(!!state.flow.paused)
    draw()
    const next = scene.querySelector(focus)
    next.focus()
    if (state.flow.paused && 'to' in data) {
      const selected = scene.querySelector('[data-event][aria-pressed=true]')
      const list = scene.querySelector('.va-log')
      list.scrollTop = selected.offsetTop - list.clientHeight / 2 + selected.clientHeight / 2
    }
    if (!state.flow.paused && !state.alternate) {
      const list = scene.querySelector('.va-log')
      list.scrollTop = list.scrollHeight
    }
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    activate(button)
  }
  root.onkeydown = event => {
    if (event.key === 'Escape' && flow.payload) {
      event.preventDefault()
      activate(root.querySelector('[data-payload]'))
    }
  }
  return () => {
    if (log.querySelectorAll('button').length > 1) flow.scroll = log.scrollTop
  }
}
