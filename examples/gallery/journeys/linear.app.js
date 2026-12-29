journey('linear.app', {
  title: 'Monitoring tasks',
  action: 'Mobile support answers',
  outcome: '#3 · Complete',
  why: 'Move between the two selected plans without leaving the split view. Recalculate remaining questions from the active result and retain the mobile scope.',
  zh: '在常驻详情中核对剩余问题，切换任务时更新对应计划和题数，保留移动端范围。',
  extra: 'Inspect question plan',
  undo: 'Hide plan',
  expected: 'Orion · 8 pending',
  journey:
    'Review the two mobile plans with the arrow keys. Mark a plan reviewed, filter to running tasks and reverse the review.',
  journeyZh: '用方向键连续审阅两个移动端计划。标记已审、只看运行中，再撤销审阅。',
  visible(f) {
    const tasks = runs.map(r=>({
      ...r,
      title:f.duplicates?'Support answers':r.title,
      done:f.finished?r.total:r.done,
    }))
    return f.onlyRunning?tasks.filter(r=>r.done<r.total):tasks
  },
  act(f, ux, event, key) {
    if (key.startsWith('select-')) {
      f.selected = Number(key.slice('select-'.length))
      f.closed = false
      return scene.clientWidth<=700 && event.type==='click'?'back':key
    }
    if (key==='running'||key==='finish'||key==='clear') {
      if (key==='finish') f.finished = !f.finished
      else f.onlyRunning = key==='running'&&!f.onlyRunning
      const list = this.visible(f)
      if (!list.some(r=>r.id===f.selected)) f.selected = list[0]?.id
      f.closed = false
      return !list.length?'clear':key==='clear'?'select-'+f.selected:key
    }
    if (key==='names') {
      f.duplicates = !f.duplicates
      return key
    }
    if (key==='back') {
      f.closed = true
      return 'select-'+f.selected
    }
    if (key==='review'||key==='fail') {
      const id = f.selected
      if (f.closed||!this.visible(f).some(r=>r.id===id)) return
      if (key==='fail') {
        if (f.fail.has(id)) f.fail.delete(id)
        else f.fail.add(id)
      } else if (f.fail.delete(id)) {
        f.failed.add(id)
      } else {
        f.failed.delete(id)
        if (f.reviewed.has(id)) f.reviewed.delete(id)
        else f.reviewed.add(id)
      }
      return key
    }
  },
  key(f, ux, event) {
    if (event.key==='Escape'&&!f.closed&&f.selected) return this.act(f,ux,event,'back')
    const key = event.target.dataset.intent||''
    if (!ux||!key.startsWith('select-')||!['ArrowDown','ArrowUp'].includes(event.key)) return
    const list = this.visible(f)
    const at = list.findIndex(r=>'select-'+r.id===key)
    const next = list[at+(event.key==='ArrowDown'?1:-1)]||list[at]
    return this.act(f,ux,event,'select-'+next.id)
  },
  render(f, ux, extra, info) {
    f.reviewed ??= new Set()
    f.failed ??= new Set()
    f.fail ??= new Set()
    const list = this.visible(f)
    f.selected ??= list[0]?.id
    const selected = list.find(r=>r.id===f.selected)
    const title = r=>'Mobile '+r.title.toLowerCase()
    const reviewState = r=>f.reviewed.has(r.id)?'Reviewed':'Not reviewed'
    const choice = r=>{
      const label = title(r)+(f.duplicates?' · #'+r.id+' '+r.model:'')
      return `<button type="button" class="run-choice" data-intent="select-${r.id}" aria-label="${label}" aria-pressed="${selected===r&&!f.closed}">
        <span>${title(r)}</span>
        <small>#${r.id} · ${r.model} · ${runStatus(r)}</small>
        <small>${reviewState(r)}${f.failed.has(r.id)?' · Save failed':''}</small>
      </button>`
    }
    function plan(r) {
      const action = f.reviewed.has(r.id)?'Undo review':'Mark reviewed'
      const failed = f.failed.has(r.id)
      const pending = r.total-r.done
      const failure = f.fail.has(r.id)
      return `<section class="plan" aria-label="Active plan">
        <div class="bar"><span role="status">#${r.id} · ${runStatus(r)} · ${reviewState(r)}</span>${intent('back','Back to tasks')}</div>
        <h3>${title(r)}</h3>
        <div class="plan-meta">${r.provider} / ${r.model} · ${r.time} UTC</div>
        <div class="run-meter">${runRail(r)}<span>${runCount(r)} questions</span></div>
        <h4>Sampling plan</h4>
        <p>${r.scope}</p>
        <blockquote>${r.sample}</blockquote>
        ${ux&&state.alternate?`<p class="pending">${r.model} · ${pending} pending<br>${pending?'Next question · '+(r.done+1)+' of '+r.total:'All questions processed'}</p>`:''}
        ${failed?`<p role="alert">Review change for #${r.id} was not saved. ${reviewState(r)}.</p>`:''}
        <div class="plan-actions">${intent('review',failed?'Retry '+(f.reviewed.has(r.id)?'undo':'review'):action,'review')}${extra}</div>
        <div class="simulation">${intent('fail',failure?'Allow next save':'Fail next save','filter','aria-pressed="'+failure+'"')}<span>For #${r.id} only</span></div>
      </section>`
    }
    const active = !f.closed&&selected
    return `<div class="triage">
      <div class="imprint"><strong>Linear</strong><span>Workspace / Mobile</span>${info}</div>
      <div class="desk-pad">
        <div class="bar"><h2>Monitoring tasks</h2>${intent('running',f.onlyRunning?'All tasks':'Running only','filter','aria-pressed="'+!!f.onlyRunning+'"')}</div>
        <div class="queue ${ux&&active?'split':''}">
          <div class="run-list">
            <div class="bar"><span>Mobile · ${list.length} ${list.length===1?'result':'results'}</span><small role="status">${f.reviewed.size} of ${runs.length} reviewed</small></div>
            ${list.map(choice).join('')}
            ${list.length?ux?'<div class="hint">↑ ↓ &nbsp; Select a task</div>':'':`
              <p role="status">No running tasks. All samples are complete.</p>${intent('clear','Clear filter','filter')}`}
          </div>
          ${active?plan(selected):''}
        </div>
        <div class="simulation"><span>Local simulation</span>
          ${intent('finish',f.finished?'Restart sample run':'Finish sample run','filter')}
          ${intent('names',f.duplicates?'Restore task names':'Match task names','filter','aria-pressed="'+!!f.duplicates+'"')}
        </div>
      </div>
    </div>`
  },
})
