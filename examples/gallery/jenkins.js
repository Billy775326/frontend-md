// A local console excerpt. Build 419 retains its original line numbers after rotation.
const buildOutput = [
  'Agent linux-03 assigned', 'Checking out forms/input-recovery',
  'Workspace ready', 'Installing test dependencies', 'Cache restored', 'Preparing test data',
  'Starting unit tests', 'Form validation suite', 'Loading fixture',
  'missing sample.csv', 'Unit tests stopped', 'Exit code 1',
  'Skipping package step', 'Starting post-build actions', 'Reading test-results.xml',
  'Collecting browser trace', 'Saving diagnostic output', 'Compressing workspace logs',
  'Collecting logs', 'Writing report', 'Build failed',
  'Publishing diagnostic archive', 'Report index updated', 'Saving timing data',
  'Archiving form-validation.log', 'Cleaning temporary workspace', 'Agent released',
]
const buildStage = n => n<79?'Prepare':n<86?'Unit tests':'Report'
const buildLine = n => String(n).padStart(3,'0')
const latestButton = '<button class="jk-primary" data-latest>Back to latest</button>'
function consoleReview(state,labels) {
  const {step,ux,flow,alternate} = state
  const end = flow.end ?? 93
  const start = flow.start ?? 73
  const saved = ux && alternate
  const expired = start>82
  const absent = expired && step>0 && step<start
  const excerpt = flow.excerpt && saved
  const paused = step!==0
  const first = excerpt?80:start
  const last = excerpt?84:end
  const title = excerpt?'Saved excerpt · Build 419':absent?'Line no longer retained':
    step?'Line '+buildLine(step)+' · '+buildStage(step):'Latest output'
  const unread = end-(flow.seen??end)
  const log = Array.from({length:last-first+1},(_,i)=>{
    const n = i+first
    return `<span class="jk-entry" data-line="${n}" ${(step===n&&!absent||excerpt&&n===82)?'aria-current="location"':''}><b>${buildLine(n)}</b><code>${buildOutput[n-73]}</code></span>`
  }).join('')
  const exportLog = (from,to)=>Array.from({length:to-from+1},(_,i)=>buildLine(i+from)+' '+buildOutput[i+from-73]).join('\n')+'\n'
  const download = (from,to,label)=>`<a download="atlas-419-${from}-${to}.log" href="data:text/plain;charset=utf-8,${encodeURIComponent(exportLog(from,to))}">${label}</a>`
  return `<div class="work jk-build">
    <div class="brandbar"><strong><svg width="38" height="42" viewBox="0 0 38 42" aria-hidden="true"><path fill="#ebedf0" d="M3 42V32L14 26H24L35 32V42Z"/><ellipse cx="19" cy="16" rx="13" ry="15" fill="#ffe2c7"/><path d="M6 17Q1 3 17 1L9 8ZM32 17Q37 3 23 1L29 8Z" fill="#abb4bd"/><path d="M12 14h4m6 0h4m-11 8q4 4 8 0" fill="none" stroke="#212529" stroke-width="2"/><path d="M10 30 19 34 28 30V41L19 37 10 41Z" fill="#e24237"/></svg>Jenkins</strong><span>Atlas / Build history</span><button data-view="info">Build metadata</button></div>
    <div class="jk-body">
      <div class="jk-top"><div><p>Form validation / #419</p><h2>Console output</h2></div><strong>× Build failed</strong></div>
      <div class="jk-layout">
        <div class="jk-index" role="group" aria-label="Build stages">
          <h3>Stages</h3>
          ${[[73,'Prepare'],[79,'Unit tests'],[86,'Report']].map(([line,name])=>
            `<button data-stage="${line}" aria-pressed="${!!step&&!absent&&!excerpt&&buildStage(step)===name}"><span>${buildLine(line)}</span>${name}</button>`).join('')}
          <button class="jk-primary" data-error>Jump to error</button>
        </div>
        <section class="jk-reading" aria-label="Build 419 output">
          <div class="jk-toolbar"><h3>${title}</h3>
            ${ux?`<button data-alternate ${expired&&!saved?'disabled':''}>${saved?labels.undo:labels.action}</button>`:''}
          </div>
          ${ux&&step===82&&!expired&&!saved&&!flow.manual?`<div class="jk-pin decision-note">
            <div><strong>Fixture missing · sample.csv</strong>
              <p>081 Loading fixture → 082 Missing file → 084 Exit code 1</p></div>
            ${download(80,84,'Save five lines')}
          </div>`:''}
          ${saved?`<div class="jk-pin decision-note"><strong>082 · missing sample.csv</strong>
            <span>Build 419 · ${expired?'Saved before rotation':'Unit tests'}</span>
            <div class="jk-actions"><button data-return>${expired?'View saved excerpt':'Return to line 082'}</button>${download(80,84,'Save five lines')}</div></div>`:''}
          <div class="jk-reading-status" role="status">
            ${excerpt?'Saved lines 080–084 · Outside the current log':absent?'Build 419 now retains '+buildLine(start)+'–'+buildLine(end)+'. Return to the latest output.':
              paused?'Following paused'+(unread?' · '+unread+' newer lines':''):end===99?'End of log':'Following latest'}
          </div>
          ${!absent||excerpt?`<pre aria-label="Numbered output" tabindex="0" class="jk-log">${log}</pre>`:''}
          <div class="jk-toolbar">
            <span>Retained · ${buildLine(start)}–${buildLine(end)}</span>
            ${paused||excerpt?latestButton:download(start,end,'Download log')}
          </div>
          <div class="jk-tools"><h3 tabindex="-1">Log simulation</h3>
            <div class="jk-actions"><button data-append ${end===99?'disabled':''}>Append 3 lines</button>
            <button data-trim ${expired?'disabled':''}>Rotate log</button>
            <button data-reset>Restart</button></div>
            <p>Rotation keeps the last eight lines of this local sample.</p>
          </div>
        </section>
      </div>
    </div>
    <div class="jk-footer">Jenkins · Atlas / Build 419 · Local console exercise</div>
  </div>`
}

function bindConsoleReview(scene,state,draw) {
  const root = scene.querySelector('.jk-build')
  const {flow} = state
  flow.end ??= 93
  flow.start ??= 73
  const log = root.querySelector('.jk-log')
  const get = selector=>scene.querySelector(selector)
  if (log) {
    const dest = log.querySelector('[aria-current]')
    log.scrollTop = flow.excerpt && state.ux ? 0 : state.step ? flow.top ?? Math.max(0,dest.offsetTop-56) : log.scrollHeight
    log.scrollLeft = flow.left ?? 0
    log.onscroll = () => {
      if (!log.isConnected || (flow.excerpt && state.ux)) return
      flow.top = log.scrollTop
      flow.left = log.scrollLeft
      // Keep the scroll node alive through a Home key animation or a touch fling.
      if (state.ux && !state.step && log.scrollTop+log.clientHeight<log.scrollHeight-2) {
        flow.manual = true
        flow.seen = flow.end
        get('.jk-reading-status').textContent = 'Following paused'
        get('.jk-toolbar a').outerHTML = latestButton
      }
      if (flow.manual) {
        const rows = log.children
        state.step = flow.start + Math.floor(log.scrollTop/rows[0].offsetHeight)
        const stage = buildStage(state.step)
        get('.jk-reading h3').textContent = 'Line '+buildLine(state.step)+' · '+stage
        log.querySelector('[aria-current]')?.removeAttribute('aria-current')
        rows[state.step-flow.start].setAttribute('aria-current','location')
        root.querySelectorAll('[data-stage]').forEach(button=>{
          button.setAttribute('aria-pressed',String(buildStage(Number(button.dataset.stage))===stage))
        })
      }
    }
  }
  function show(selector) {
    draw()
    get(selector).focus({preventScroll:true})
    get(selector).scrollIntoView({block:'nearest'})
  }
  function jump(line) {
    flow.excerpt = false
    flow.manual = false
    state.step = line
    flow.top = null
    flow.left = 0
    flow.seen = flow.end
    show(line && line<flow.start?'[data-latest]':'.jk-log')
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (log && !flow.excerpt) {
      flow.top = log.scrollTop
      flow.left = log.scrollLeft
    }
    if ('latest' in d) jump(0)
    else if ('stage' in d) jump(Number(d.stage))
    else if ('error' in d) jump(82)
    else if ('alternate' in d) {
      state.alternate = !state.alternate
      flow.excerpt = false
      show(flow.start>82?'[data-error]':'[data-alternate]')
    } else if ('return' in d) {
      if (flow.start<=82) jump(82)
      else {
        flow.excerpt = true
        show('.jk-log')
      }
    } else if ('append' in d) {
      flow.end += 3
      if (!state.step) flow.seen = flow.end
      show(flow.end===99?'.jk-tools h3':'[data-append]')
    } else if ('trim' in d) {
      flow.manual = false
      flow.start = flow.end-7
      flow.top = null
      flow.left = 0
      show(state.step?'[data-latest]':'.jk-log')
    } else if ('reset' in d) {
      state.flow = {}
      state.step = 0
      state.alternate = false
      show('[data-error]')
    }
  }
}
