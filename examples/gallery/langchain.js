const railTotal = railTrace.calls.reduce((sum,call) => sum + call.ms,0)
const railRanked = [...railTrace.calls].sort((a,b) => b.ms - a.ms)
const railName = call => 'Search 0' + (railTrace.calls.indexOf(call)+1)

function railIcon(name) {
  const paths = {
    info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.4',
    export:'M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6',
    copy:'M8 8h12v13H8zM15 5V3H4v13h1',
    graph:'M3 9h6v6H3zM15 2h6v6h-6zM15 16h6v6h-6zM9 12h3V5h3m-3 7v7h3',
    search:'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0M15 15l6 6',
    result:'M3 6h18M3 12h14M3 18h10',
    chart:'M3 3v18h18M7 6h7m-7 5h13M7 16h4',
    time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
    check:'M4 12l5 5L20 6',
    lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
    up:'M4 15l8-8 8 8',
  }
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}

// Dotted paths, rather than a bitmap, keep the wave sharp at any width.
function railWave() {
  const lines = Array.from({length:36},(_,i) => {
    const t = i/35
    return `<path stroke-width="${1.4+t*.9}" stroke-dasharray=".1 ${5+t*2}" opacity="${.36+t*.63}"
      d="M-5 ${74+t*90} C125 ${-130+t*420} 232 ${303-t*220} 356 ${113-t*62} S534 ${13+t*225} 730 ${148-t*120}"/>`
  })
  return `<svg class="lc-wave" aria-hidden="true" viewBox="0 0 720 215" preserveAspectRatio="none" fill="none" stroke="#7fc8ff" stroke-linecap="round">${lines.join('')}</svg>`
}

function railWire(active, reverse) {
  const lines = [27,99,171].map((y,i) => `<path class="${i===active?'lc-lit':''}" d="M0 99 C52 99 48 ${y} 100 ${y}"/>`)
  return `<svg class="lc-wire ${reverse?'lc-reverse':''}" aria-hidden="true" viewBox="0 0 100 198" preserveAspectRatio="none" fill="none">${lines.join('')}</svg>`
}

function railGraph(selected, ux, plot, sorted) {
  const calls = plot && sorted ? railRanked : railTrace.calls
  const active = ux ? calls.indexOf(selected) : -1
  const nodes = calls.map(call => {
    const name = railName(call)
    const chosen = call === selected
    return `<div class="lc-branch"><button data-call="${call.id}" aria-label="${name}" aria-pressed="${chosen}" aria-describedby="lc-${call.id}">
      <span class="lc-name">${railIcon(chosen ? 'check' : 'search')}${name}</span>
      <span class="lc-topic" id="lc-${call.id}">${call.topic}</span>
      ${plot ? `<span class="lc-duration">${call.ms} ms</span>` : ''}
      ${ux ? `<span class="lc-track" aria-hidden="true"><span style="width:${call.ms/railRanked[0].ms*100}%"></span></span>` : ''}
    </button></div>`
  }).join('')
  return `<div class="lc-graph ${plot ? 'lc-plot' : ''}">
    <div class="lc-terminal">${railIcon('graph')}<div>Planner<small>${railTrace.parent}</small></div></div>
    ${railWire(active,false)}
    <div class="lc-nodes" role="group" aria-label="Search calls">${nodes}</div>
    ${railWire(active,true)}
    <div class="lc-terminal">${railIcon('result')}<div>Results<small>${calls.reduce((sum,c)=>sum+c.hits,0)} hits</small></div></div>
  </div>`
}

function railReference(call) {
  return [railTrace.run, railTrace.parent, call.id, railName(call), call.ms+' ms'].join(' / ')
}
function railInspector(call,ux,raw) {
  const longest = call === railRanked[0]
  const difference = longest ? call.ms - railRanked[1].ms : railRanked[0].ms - call.ms
  const output = call.restricted ? `<p class="lc-restricted">${railIcon('lock')}Ticket details restricted</p>` : `<p>${call.result}</p>`
  const record = {run:railTrace.run,parent:railTrace.parent,...call}
  return `<div class="lc-inspect"><div class="lc-inner">
    <div class="lc-section">
      <div><div class="lc-label">Selected span</div><h3 tabindex="-1">${railName(call)} <span>· ${call.topic}</span></h3></div>
      <div class="lc-tools"><button data-raw aria-expanded="${raw}">${raw?'Hide JSON':'View JSON'}</button>
        <button data-copy>${railIcon('copy')}${ux?'Copy reference':'Copy span ID'}</button></div>
    </div>
    <div class="lc-path" aria-live="polite">${ux ? `<code>${railTrace.run}</code><span>/</span>` : ''}<code>${railTrace.parent}</code><span>/</span><code>${call.id}</code>
      <span class="lc-ms">${railIcon('time')}${call.ms} ms</span>
    </div>
    <div class="lc-feedback" role="status"></div>
    ${ux ? `<div class="lc-finding decision-note">${railIcon('chart')}<div><strong>${longest?'Longest search': 'Search '+(railRanked.indexOf(call)+1)+' of 3 by duration'}</strong> · ${Math.round(call.ms/railTotal*100)}% of combined search time · ${difference} ms ${longest?'longer than the next call':'shorter than the longest call'}</div></div>` : ''}
    ${raw ? `<pre tabindex="0" aria-label="Selected span JSON">${JSON.stringify(record,null,2)}</pre>` : ''}
    <div class="lc-io"><div><span class="lc-label">Input</span><p>${call.query}</p></div>
      <div><span class="lc-label">Output · ${call.hits} hits</span>${output}</div></div>
    <div class="lc-footer">Offline sample · Fictional trace data
      ${ux ? `<button data-back>${railIcon('up')}Back to graph</button>` : ''}</div>
  </div></div>`
}

function railSelected(flow) {
  return railTrace.calls.find(call=>call.id === flow.span) || railTrace.calls[0]
}

function railPage(state,labels) {
  const {flow,ux} = state
  const selected = railSelected(flow)
  const plot = ux && state.alternate
  return `<div class="work lc-trace">
    <div class="lc-inner">
      <div class="brandbar">
        <strong><svg viewBox="0 0 44 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round">
          <path d="M25 12a9 9 0 0 0-14-1l-6 6a8 8 0 0 0 12 11l5-5M19 20a9 9 0 0 0 14 1l6-6A8 8 0 0 0 27 4l-5 5"/>
        </svg>LangChain</strong>
        <span>Observability / Traces</span>
        <div class="lc-tools"><button data-view="info">${railIcon('info')}Run details</button>
        <button data-export>${railIcon('export')}Export JSON</button></div>
      </div>
      <div class="lc-feedback" role="status" data-download></div>
      <div class="lc-hero">${railWave()}
        <div class="lc-label">Run 084 <i></i> Completed</div>
        <h2>Travel planner</h2><p>${railTrace.request}</p>
      </div>
      <div class="lc-section lc-head"><h3>Execution graph</h3>
        ${ux ? `<button data-alternate aria-expanded="${!!plot}">${railIcon(plot?'up':'chart')}${plot ? labels.undo : labels.action}</button>` : `<span>3 searches · ${railTotal} ms combined</span>`}
      </div>
      <div class="lc-canvas">
        ${plot ? `<div class="lc-scale"><span>Duration · 0 – ${railRanked[0].ms} ms</span>
          <div role="group" aria-label="Order calls">
            <button data-order="sequence" aria-pressed="${!flow.sorted}">${labels.sequence}</button>
            <button data-order="duration" aria-pressed="${!!flow.sorted}">${labels.duration}</button>
          </div></div>` : ''}
        ${railGraph(selected,ux,plot,flow.sorted)}
        ${ux ? `<div class="lc-legend"><span aria-live="polite">${selected.id} · ${selected.ms} ms of ${railTotal} ms combined</span>
          <div class="lc-tools"><button data-slowest>${railIcon('time')}${labels.jump}</button>
            <button data-inspect>Inspect span ↓</button></div></div>` : ''}
      </div>
    </div>
    ${railInspector(selected,ux,!!flow.raw)}
  </div>`
}

function bindRail(scene,state,draw) {
  const root = scene.querySelector('.lc-trace')
  const {flow,ux} = state
  const current = () => railSelected(flow)
  function refresh(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const box = target.getBoundingClientRect()
    if (box.top < 72 || box.bottom > innerHeight) target.scrollIntoView({block:'center'})
  }
  function select(call) {
    flow.span = call.id
    state.step = railTrace.calls.indexOf(call)
    refresh(`[data-call="${call.id}"]`)
  }
  async function copy(button) {
    if (button.getAttribute('aria-busy') === 'true') return
    const call = current()
    const text = ux ? railReference(call) : call.id
    const area = root.querySelector('.lc-inspect .lc-feedback')
    button.setAttribute('aria-busy','true')
    area.textContent = 'Copying…'
    try {
      await navigator.clipboard.writeText(text)
      area.textContent = 'Copied ' + text
    } catch {
      if (!root.isConnected) return
      area.textContent = 'Clipboard unavailable. Copy the selected reference manually.'
      const input = document.createElement('textarea')
      input.readOnly = true
      input.rows = ux ? 3 : 1
      input.setAttribute('aria-label','Text to copy')
      input.value = text
      area.append(input)
      input.focus()
      input.select()
    } finally {
      button.removeAttribute('aria-busy')
    }
  }
  function download() {
    const file = new Blob([JSON.stringify(railTrace,null,2)],{type:'application/json'})
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = railTrace.run+'.json'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),1000)
    root.querySelector('[data-download]').textContent = 'Export requested · '+link.download+' · Restricted ticket details omitted.'
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.call) select(railTrace.calls.find(c=>c.id===d.call))
    if ('slowest' in d) select(railRanked[0])
    if ('inspect' in d || 'back' in d) {
      const target = root.querySelector('inspect' in d ? '.lc-inspect h3' : '[data-call][aria-pressed=true]')
      target.focus({preventScroll:true})
      target.scrollIntoView({block:'inspect' in d ? 'start' : 'center'})
    }
    if ('order' in d) {
      flow.sorted = d.order === 'duration'
      refresh(`[data-order="${d.order}"]`)
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      refresh('[data-alternate]')
    }
    if ('raw' in d) {
      flow.raw = !flow.raw
      refresh('[data-raw]')
    }
    if ('copy' in d) copy(button)
    if ('export' in d) download()
  }
  root.onkeydown = event => {
    if (event.isComposing) return
    if (event.key === 'Escape') {
      if (flow.raw) root.querySelector('[data-raw]').click()
      else if (ux && state.alternate) root.querySelector('[data-alternate]').click()
      else return
      event.preventDefault()
    }
    if (event.target.hasAttribute('data-call') && ['ArrowUp','ArrowDown','Home','End'].includes(event.key)) {
      event.preventDefault()
      const nodes = [...root.querySelectorAll('[data-call]')]
      const next = nodes.indexOf(event.target) + (event.key==='ArrowUp'?-1:1)
      nodes[event.key==='Home'?0:event.key==='End'?nodes.length-1:(next+nodes.length)%nodes.length].click()
    }
  }
}
