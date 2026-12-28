// Atlas is a local simulation. Job dependencies, eligibility and logs share one snapshot.
const pipelineJobs = [
  {name:'Build',id:1041,needs:null,detail:'Bundle the form editor',log:'asset: atlas-web.tar\nSaved artifact · 14 MB'},
  {name:'Tests',id:1042,needs:0,detail:'Exercise input recovery',log:'test:forms · failed\nExpected input value to survive a retry\nExpected "Atlas", received ""'},
  {name:'Docs',id:1043,needs:1,detail:'Generate form examples',log:'Waiting for Tests before rendering examples.'},
  {name:'Package',id:1044,needs:1,detail:'Prepare an internal archive',log:'Waiting for Tests before creating the archive.'},
]
function pipelineSnapshot(flow) {
  const tested = !!flow.external || flow.running==='downstream' || flow.done
  return pipelineJobs.map((job,index)=>{
    const status = index===0||flow.done?'Passed':index===1?
      tested?'Passed':flow.running==='tests'?'Running':'Failed':
      flow.running==='downstream'?'Running':tested?'Ready':'Blocked'
    const log = status==='Passed' && index ? [
      '', 'test:forms · passed\nRecovered input: "Atlas"', 'Rendered 6 examples.', 'Archive ready · atlas-internal.zip',
    ][index] : status==='Running'?'Running on linux-02…':status==='Ready'?'Prerequisite passed. Ready to start.':job.log
    return {...job,status,log}
  })
}
function pipelineReview(state,labels) {
  const {flow,ux,alternate,step} = state
  const jobs = pipelineSnapshot(flow)
  const selected = flow.job ?? 1
  const job = jobs[selected]
  const expanded = ux && alternate
  const preview = step===1
  const outdated = preview && flow.version!==flow.reviewed
  const scope = jobs.filter(item=>item.status!=='Passed')
  const reused = jobs.filter(item=>item.status==='Passed').map(item=>item.name).join(' and ')
  const title = flow.done?'Passed':flow.running?'Running':flow.external?'Ready to resume':'Failed'
  const details = flow.running?'Retry in progress.':flow.external?'Tests passed on another runner.':'Tests failed in the form editor.'
  const tile = i => {
    const {name,status,id} = jobs[i]
    const icon = {Failed:'×',Passed:'✓',Blocked:'Ⅱ',Ready:'→',Running:'…'}[status]
    return `<button class="gl-job" data-job="${i}" aria-pressed="${i===selected}">
      <span>#${id}</span><strong>${name}</strong><span><b aria-hidden="true">${icon}</b> ${status}</span>
    </button>`
  }
  const tag = flow.done?'Complete':flow.running?'In progress':flow.external?'Tests passed':'Needs review'
  return `<div class="work gl-pipe">
    <div class="brandbar"><strong><svg width="30" height="28" viewBox="0 0 30 28" aria-hidden="true"><path fill="#fc6d26" d="m1 16 4-15 5 11h10l5-11 4 15-14 11Z"/><path fill="#e24329" d="m10 12 5 15 5-15Z"/></svg>GitLab</strong><span>Atlas / CI</span><button data-view="info">Pipeline details</button></div>
    <div class="gl-cover">
      <div class="gl-print" aria-hidden="true"></div>
      <div class="gl-wrap">
        <div class="gl-mono">forms/input-recovery · f4ae92d</div>
        <h2>Pipeline #240</h2>
        <p role="status"><strong>${title}</strong> · ${flow.done?'All four jobs passed.':details}</p>
      </div>
    </div>
    <div class="gl-wrap">
      <div class="gl-row gl-over"><h3>Job dependencies</h3>
        ${ux?`<button data-alternate aria-expanded="${expanded}">${expanded?labels.undo:flow.external||flow.running||flow.done?'Show dependencies':labels.action}</button>`:'<span class="gl-mono">4 jobs</span>'}
      </div>
      <div class="gl-graph" role="group" aria-label="Pipeline jobs">
        ${tile(0)}<div class="gl-wire" aria-hidden="true"></div>${tile(1)}<div class="gl-fork" aria-hidden="true"></div>
        <div class="gl-children">${tile(2)}${tile(3)}</div>
      </div>
      ${expanded?`<div class="gl-paths"><span>Build → Tests</span><span>Tests → Docs</span><span>Tests → Package</span></div>`:''}
      <div class="gl-console">
        <div class="gl-row"><h3 tabindex="-1">${job.name} · ${job.detail}</h3><span class="gl-mono">#${job.id} / ${job.status}</span></div>
        <pre>${job.log}</pre>
        ${ux&&job.needs!==null?`<button data-parent="${job.needs}">Inspect prerequisite · ${jobs[job.needs].name}</button>`:''}
      </div>
      <section class="gl-scope" aria-label="Retry plan">
        ${flow.done?`<h3 tabindex="-1" role="status">Pipeline complete</h3>
          <p>${flow.external?'Docs and Package ran. Build and Tests were reused.':'Tests, Docs and Package ran. Build was reused.'}</p>
          <button data-reset>Restart exercise</button>`:
        flow.running?`<h3 tabindex="-1" role="status">${flow.running==='tests'?'Tests running · 2 waiting':'Docs and Package running'}</h3>
          <p>Build #1041 is reused. Advance the local runner to see the next result.</p>
          <button class="gl-primary" data-next>Advance runner</button>`:
        outdated?`<h3 tabindex="-1" role="alert">Retry plan changed</h3>
          <p>Another runner passed Tests. Review the remaining jobs before continuing.</p>
          <div class="gl-actions"><button data-refresh class="gl-primary">Refresh scope</button><button data-cancel>Cancel retry</button></div>`:
        preview?`<div class="gl-row"><h3 tabindex="-1">${scope.length} jobs in scope</h3><span class="gl-mono">Preview only</span></div>
          ${ux?`<div class="gl-plan">${scope.map(item=>`<div><strong>${item.name}</strong><span>${item.status==='Failed'?'Retry first':item.status==='Blocked'?'After Tests pass':'Ready now'}</span></div>`).join('')}</div>
            <p><strong>Excluded</strong> · ${reused} already passed. Keep the existing results.</p>`:
            `<p>${scope.map(item=>item.name).join(', ')}. Reuse ${reused}.</p>`}
          <div class="gl-actions"><button data-confirm class="gl-primary">Start ${scope.length} jobs</button>
            <button data-cancel>Cancel retry</button>
            ${!flow.external?'<button class="gl-text" data-race>Simulate Tests passing elsewhere</button>':''}
          </div>`:
          `<div class="gl-row"><div><strong>${tag}</strong><p>${ux?flow.external?'Two dependent jobs are ready. Build and Tests stay complete.':'One failed test blocks two jobs. Keep the successful Build.':'No retry scheduled.'}</p></div>
            <button data-preview class="gl-primary">Preview retry</button></div>`}
      </section>
      <p class="gl-foot">Local pipeline simulation · No deployment or remote execution</p>
    </div>
  </div>`
}

function bindPipeline(scene,state,draw) {
  const root = scene.querySelector('.gl-pipe')
  const {flow} = state
  flow.version ??= 0
  function show(selector) {
    draw()
    scene.querySelector(selector).focus()
  }
  function cancel() {
    state.step = 0
    show('[data-preview]')
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('job' in d || 'parent' in d) {
      flow.job = Number(d.job ?? d.parent)
      show('[data-job="'+flow.job+'"]')
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      show('[data-alternate]')
    } else if ('cancel' in d) cancel()
    else if ('preview' in d || 'refresh' in d) {
      flow.reviewed = flow.version
      state.step = 1
      show('.gl-scope h3')
    } else if ('race' in d) {
      flow.external = true
      flow.version++
      show('.gl-scope h3')
    } else if ('confirm' in d && state.step===1 && flow.reviewed===flow.version) {
      state.step = 0
      flow.running = flow.external?'downstream':'tests'
      show('[data-next]')
    } else if ('next' in d) {
      if (flow.running==='tests') {
        flow.running = 'downstream'
        show('[data-next]')
      } else {
        flow.running = null
        flow.done = true
        show('.gl-scope h3')
      }
    } else if ('reset' in d) {
      state.step = 0
      state.alternate = false
      state.flow = {}
      show('[data-job="1"]')
    }
  }
  root.onkeydown = event=>{
    if (event.isComposing || event.key!=='Escape' || !state.step) return
    event.preventDefault()
    cancel()
  }
}
