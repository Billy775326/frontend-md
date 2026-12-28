const rlChangeMessage = 'Draft changed. The preview shows the last run.'
const rlSafe = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function notebookStudio(state,labels) {
  const {flow:f,ux,alternate} = state
  f.projects ??= [
    {id:8,title:'Notebook API',stage:'failed',draft:'Collect study notes for the Friday workshop.'},
    {id:12,title:'Field notes',stage:'template',draft:'Record observations from a morning trail walk.'},
  ]
  f.index ??= 0
  const project = f.projects[f.index]
  const {id,title,stage,draft,reply,preview} = project
  const ready = !['template','creating'].includes(stage)
  const running = stage==='running'
  const unknown = stage==='unknown'
  const hasLog = ready&&stage!=='ready'
  const action = {
    template:'Create workspace',creating:'Finish setup',ready:'Start first run',
    failed:'Retry first run',unknown:'Check running process',running:preview?'Close preview':'Open preview',
  }[stage]
  const status = {
    template:'Not created',creating:'Preparing Node environment',ready:'Ready for first run',
    failed:'Port 3001 unavailable',unknown:'Retry status unknown',running:'Running on port 3000',
  }[stage]
  const updates = project.updates??0
  const history = updates?'Attempt '+(updates+2)+' · Updated on 3000':''
  const evidence = {
    template:'No environment reserved.',creating:'Setting up the template. You can still edit the brief.',
    ready:'Environment ready. The service has not started.',failed:'Retry in this workspace on port 3000. Your files stay in place.',
    unknown:'Response lost. Check this workspace before trying another launch.',
    running:project.updates?'The latest draft is running in workspace #'+id+'.':project.recovered?'Found the running service. No additional launch was needed.':'Port 3001 was busy. The same workspace now serves requests on 3000.',
  }[stage]
  const changed = running&&reply!==draft
  const identity = stage==='template'?'Node HTTP template':'Workspace #'+id
  return `<div class="work rl-notebook">
    <div class="brandbar"><strong><svg viewBox="0 0 30 36" width="30" height="36" fill="#ff3c00" aria-hidden="true"><rect x="1" y="1" width="14" height="11" rx="2"/><rect x="15" y="12" width="14" height="11" rx="2"/><rect x="1" y="23" width="14" height="11" rx="2"/></svg>Replit</strong><span>Student workspace</span><button data-view="info">Environment</button></div>
    <div class="rl-body">
      <h2>Build a notebook API</h2>
      <div class="rl-switch" role="group" aria-label="Choose a project">
        ${f.projects.map((p,i)=>`<button data-slot="${i}" aria-pressed="${i===f.index}">${p.title}</button>`).join('')}
      </div>
      <div class="rl-prompt">
        <div class="rl-line"><label for="rl-brief">Project brief</label><span>${identity}</span></div>
        <textarea id="rl-brief" rows="3" spellcheck="false" placeholder="Describe this notebook" ${project.invalid?'aria-invalid="true" aria-describedby="rl-error"':''}>\n${rlSafe(draft)}</textarea>
        ${project.invalid?'<p id="rl-error" role="alert">Enter a brief before starting the service.</p>':''}
        <div class="rl-line"><span>Node HTTP · /notes</span><button class="rl-primary" data-action>${action}</button></div>
      </div>
      <section class="rl-run" aria-label="Launch status">
        <div class="rl-tile">
          <svg width="52" height="45" viewBox="0 0 52 45" fill="none" stroke="#50241b" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
            <path fill="#ff764d" d="M3 16L26 28L49 16V30L26 43L3 30Z"/><path d="M26 28V43M3 16L26 3L49 16L26 28Z" fill="#ffd6c5"/>
            <path d="M15 9L37 22V30L42 27V19L20 6Z" fill="#fff6eb"/></svg>
          <h3>${title}</h3><p>${identity} · ${ready?'Ready':stage==='template'?'Template':'Preparing'}</p>
        </div>
        <div class="rl-report decision-note">
          <div class="rl-line"><strong>First run</strong>
          ${ux&&hasLog?`<button data-alternate aria-expanded="${alternate}">${alternate?labels.undo:labels.action}</button>`:''}</div>
          <div role="status"><h3>${status}</h3>${ux||!hasLog||unknown?`<p>${evidence}</p>`:''}</div>
          ${ux&&hasLog&&alternate?`<pre class="rl-log">workspace_${id}\nAttempt 1 · Port 3001 busy${running?'\nAttempt 2 · Listening on 3000':unknown?'\nAttempt 2 · Awaiting verification':''}${history?'\n'+history:''}</pre>`:''}
          ${running?`<p class="rl-changed" role="status">${changed?rlChangeMessage:''}</p>
            <button data-update ${changed?'':'hidden'}>Run latest draft</button>`:''}
          ${running&&preview?`<div class="rl-response"><h4 tabindex="-1">GET /notes · 200 OK</h4><pre>${rlSafe(JSON.stringify({workspace:id,port:3000,brief:reply},null,2))}</pre></div>`:''}
        </div>
      </section>
      <div class="rl-line rl-demo"><span>Local simulation</span>
        ${stage==='failed'?'<button data-lost>Simulate lost retry response</button>':''}
        ${running?'<button data-replay>Replay failure</button>':''}
      </div>
    </div>
  </div>`
}
function bindNotebook(scene,state,draw) {
  const root = scene.querySelector('.rl-notebook')
  const f = state.flow
  const project = f.projects[f.index]
  const brief = root.querySelector('#rl-brief')
  brief.oninput = ()=>{
    project.draft = brief.value
    if (brief.value.trim()) {
      project.invalid = false
      root.querySelector('#rl-error')?.remove()
      brief.removeAttribute('aria-invalid')
      brief.removeAttribute('aria-describedby')
    }
    const note = root.querySelector('.rl-changed')
    if (note) {
      const changed = project.reply!==brief.value
      note.textContent = changed?rlChangeMessage:''
      root.querySelector('[data-update]').hidden = !changed
    }
  }
  function show(selector) {
    state.step = Number(f.projects[f.index].stage==='running')
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing) return
    if (project.preview) {
      event.preventDefault()
      root.querySelector('[data-action]').click()
    } else if (state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('slot' in d) {
      f.index = Number(d.slot)
      state.alternate = !!f.projects[f.index].history
      return show('[data-slot="'+f.index+'"]')
    }
    if ('alternate' in d) {
      project.history = state.alternate = !state.alternate
      return show('[data-alternate]')
    }
    if ('replay' in d) {
      project.stage = 'failed'
      project.preview = project.recovered = false
      project.updates = 0
      delete project.reply
    } else if ('update' in d) {
      if (!project.draft.trim()) {
        project.invalid = true
        return show('#rl-brief')
      }
      project.reply = project.draft
      project.updates = (project.updates??0)+1
      project.preview = true
      return show('.rl-response h4')
    } else if (project.stage==='running') {
      project.preview = !project.preview
      if (project.preview) return show('.rl-response h4')
    } else if (project.stage==='unknown') {
      project.stage = 'running'
      project.recovered = true
    } else if (project.stage==='creating') {
      project.stage = 'ready'
    } else if (!project.draft.trim()) {
      project.invalid = true
      return show('#rl-brief')
    } else if (project.stage==='template') {
      project.stage = 'creating'
    } else if (project.stage==='ready') {
      project.stage = 'failed'
    } else if (project.stage==='failed') {
      project.reply = project.draft
      project.stage = 'lost' in d?'unknown':'running'
    }
    show('[data-action]')
  }
}
