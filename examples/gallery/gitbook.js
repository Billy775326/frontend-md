function versionGuide(state,labels) {
  const {flow:f,ux} = state
  const version = state.step?1:2
  f.topic ??= 'schedule'
  f.period ??= 'daily'
  f.query ??= ''
  const topics = {
    source:['File source','Select the folder that contains your incoming files.'],
    schedule:['Scheduled runs','Check the source folder for new files at a regular interval.'],
    history:['Run history','Review the latest import and locate rejected rows.'],
  }
  const overview = ux&&state.alternate
  const [name,description] = topics[f.topic]
  const missing = version===1&&f.topic==='schedule'
  const path = '/v'+version+'/imports/'+f.topic+(f.topic==='schedule'?'#'+f.period:'')
  const examples = {
    source:version===1?'folder = "incoming"':'source.path = "incoming"',
    schedule:'schedule = '+f.period+(f.period==='weekly'?'\nday = monday':'')+'\ntime = "09:00 UTC"',
    history:version===1?'log = "last-run"':'history.limit = 10',
  }
  const pages = Object.entries(topics).filter(([id])=>version===2||id!=='schedule')
  const buttons = pages.map(([id,[title]])=>
    `<button data-topic="${id}" ${!overview&&id===f.topic?'aria-current="page"':''}>${title}</button>`).join('')
  const summary = version===1?'Choose a folder, start each import manually and inspect the last run.':'Choose a folder, set a schedule and check the history of recent runs.'
  const code = `<div class="gb-code"><span>Import settings · v${version}</span><pre>${examples[f.topic]}</pre></div>`
  const topic = missing?`<div class="gb-gap">
      <h3>Unavailable in v1</h3>
      <p>Scheduled runs start with v2. Version 1 only supports manual imports.</p>
      ${ux?'<p class="decision-note">Imports is the closest guide in v1. It covers file sources and run history.</p>':''}
    </div>`:
    `<p>${description}</p>
    ${f.topic==='schedule'?`<div role="group" aria-label="Repeat interval" class="gb-row">
      ${['daily','weekly'].map(period=>`<button data-period="${period}" aria-pressed="${period===f.period}">${period==='daily'?'Daily':'Weekly'}</button>`).join('')}
    </div>`:''}
    ${code}
    <h3>What to expect</h3>
    <p>${f.topic==='schedule'?(f.period==='daily'?'A run starts every day at 09:00 UTC.':'A run starts each Monday at 09:00 UTC.') :
      f.topic==='source'?'Files outside the incoming folder are skipped.':version===1?'The next run replaces the previous log.':'Up to ten recent runs appear in the history.'}</p>`
  return `<section class="work gb-guide">
    <div class="brandbar">
      <strong><svg aria-hidden="true" viewBox="0 0 32 32"><path d="M3 10 17 3 30 9 16 16Z" fill="#fe551b"/><path d="m3 16 13 6 14-7M3 22l13 6 14-7" fill="none" stroke="currentColor" stroke-width="3"/></svg>GitBook</strong>
      <button data-view="info">Related guides</button>
    </div>
    <div class="gb-paper">
      <div class="gb-head"><h2>Developer guide</h2>
        <div class="gb-row" role="group" aria-label="Documentation version">
          ${[2,1].map(v=>`<button data-version="${v}" aria-pressed="${version===v}">Version ${v}</button>`).join('')}
        </div>
      </div>
      <div class="gb-index">
        <button data-browse aria-label="Browse topics" aria-expanded="${!!f.open}" aria-controls="gb-list">Browse topics</button>
        <div class="gb-list" id="gb-list" ${f.open?'':'hidden'}>
          <label>Find in v${version}<input type="text" role="searchbox" autocomplete="off" placeholder="Filter topics"></label>
          <div class="gb-results">${buttons}</div>
          <p role="status"></p>
          <button data-clear>Clear filter</button>
          <button data-close>Close topics</button>
        </div>
        <span aria-label="Current path" role="navigation">Guides / Imports${overview?'':' / '+name}</span>
      </div>
      <div class="gb-page">
        <div class="gb-route" role="status">${overview?'/v'+version+'/imports':(missing?'Requested · ':'')+path}</div>
        <h3 tabindex="-1" class="gb-title">${overview?'Imports overview · v'+version:name+' · v'+version}</h3>
        ${overview?`<p>${summary}</p>
          <div class="gb-links">${buttons}</div>
          <p>Return point · ${name}${f.topic==='schedule'?' / '+f.period:''}</p>`:topic}
        <div class="gb-actions">
          ${ux?`<button data-alternate aria-pressed="${!!overview}">${overview?labels.undo:labels.action}</button>`:''}
          ${missing?'<button data-return>Return to v2</button>':
            ux&&version===1&&f.saved?'<button data-return>Return to Scheduled runs · v2</button>':''}
        </div>
      </div>
      <div class="gb-foot">Example import service · Local documentation</div>
    </div>
  </section>`
}

function bindVersionGuide(scene,state,draw) {
  const f = state.flow
  const root = scene.querySelector('.gb-guide')
  const el = css=>root.querySelector(css)
  const input = el('input')
  function filter() {
    const query = f.query.trim().toLowerCase()
    let count = 0
    for (const topic of root.querySelectorAll('.gb-results button')) {
      topic.hidden = !topic.textContent.toLowerCase().includes(query)
      if (!topic.hidden) count++
    }
    el('[data-clear]').disabled = !f.query
    el('.gb-list p').textContent = count?count+(count===1?' topic':' topics'):'No matching topics in this version.'
  }
  input.value = f.query
  input.oninput = ()=>{
    f.query = input.value
    filter()
  }
  filter()
  function show(open,focus=true) {
    f.open = open
    el('.gb-list').hidden = !open
    el('[data-browse]').setAttribute('aria-expanded',String(open))
    if (focus) (open?input:el('[data-browse]')).focus()
  }
  function render(selector) {
    f.open = false
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.key!=='Escape'||e.isComposing) return
    if (f.open) {
      e.preventDefault()
      e.stopPropagation()
      show(false)
    } else if (state.ux&&state.alternate) {
      e.preventDefault()
      el('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (f.open&&!e.target.closest('.gb-list,[data-browse]')) show(false,false)
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('browse' in d) return show(!f.open)
    if ('close' in d) return show(false)
    if ('clear' in d) {
      input.value = f.query = ''
      filter()
      return input.focus()
    }
    if ('topic' in d) {
      f.topic = d.topic
      state.alternate = false
      f.query = ''
      return render('.gb-title')
    }
    if ('period' in d) {
      f.period = d.period
      return render('[data-period="'+f.period+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('return' in d||'version' in d) {
      if ('return' in d) f.topic = 'schedule'
      if (state.step===0&&d.version==='1') f.saved = f.topic==='schedule'
      state.step = d.version==='1'?1:0
      state.alternate = false
      return render('return' in d?'.gb-title':'[data-version="'+d.version+'"]')
    }
  }
}
