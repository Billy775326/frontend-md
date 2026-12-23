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
    return f.onlyRunning ? runs.slice(0, 1) : runs
  },
  act(f, ux, event, key) {
    if (key.startsWith('select-')) {
      f.selected = Number(key.slice(-1))
      f.closed = false
      return scene.clientWidth <= 700 && event.type === 'click' ? 'back' : key
    }
    if (key === 'running') {
      f.onlyRunning = !f.onlyRunning
      if (!this.visible(f).some((r) => r.id === f.selected)) f.selected = runs[0].id
      f.closed = false
      return key
    }
    if (key === 'back') {
      f.closed = true
      return 'select-' + (f.selected || 2)
    }
    if (key === 'review') {
      const id = f.selected || 2
      f.reviewed ??= new Set()
      if (f.reviewed.has(id)) f.reviewed.delete(id)
      else f.reviewed.add(id)
      return key
    }
  },
  key(f, ux, event) {
    if (event.key === 'Escape' && !f.closed) return this.act(f, ux, event, 'back')
    const key = event.target.dataset.intent || ''
    if (!ux || !key.startsWith('select-') || !['ArrowDown', 'ArrowUp'].includes(event.key)) return
    const list = this.visible(f)
    const at = list.findIndex((r) => 'select-' + r.id === key)
    const next = list[at + (event.key === 'ArrowDown' ? 1 : -1)] || list[at]
    return this.act(f, ux, event, 'select-' + next.id)
  },
  render(f, ux, extra, info) {
    const list = this.visible(f)
    const selected = list.find((r) => r.id === (f.selected || 2))
    const reviewed = (r) => f.reviewed?.has(r.id)
    const pane = `<section class="plan" aria-label="Active plan">
      <div class="bar"><span role="status">#${selected.id} · ${runStatus(selected)}</span>${intent('back', 'Back to tasks')}</div>
      <h3>Mobile ${selected.title.toLowerCase()}</h3>
      <div class="plan-meta">${selected.provider} / ${selected.model}　 ·　 ${selected.time} UTC</div>
      <div class="run-meter">${runRail(selected)}<span>${runCount(selected)} questions</span></div>
      <h4>Sampling plan</h4>
      <p>${selected.scope}</p>
      <blockquote>${selected.sample}</blockquote>
      ${ux && state.alternate ? '<p>' + selected.model + ' · ' + (selected.total - selected.done) + ' pending</p>' : ''}
      <div class="plan-actions">${intent('review', reviewed(selected) ? 'Undo review' : 'Mark reviewed', 'review')}${extra}</div>
    </section>`
    return `<div class="triage">
      <div class="imprint"><strong>Linear</strong><span>Workspace　 /　 Mobile</span>${info}</div>
      <div class="desk-pad">
        <div class="bar"><h2>Monitoring tasks</h2>${intent('running', f.onlyRunning ? 'All tasks' : 'Running only', 'filter', 'aria-pressed="' + !!f.onlyRunning + '"')}</div>
        <div class="queue ${ux ? 'split' : ''}">
          <div class="run-list">
            <div class="bar"><span>Mobile · ${list.length} results</span><small role="status">${f.reviewed?.size || 0} of 2 reviewed</small></div>
            ${list
              .map(
                (
                  r,
                ) => `<button type="button" class="run-choice" data-intent="select-${r.id}" aria-label="Mobile ${r.title.toLowerCase()}" aria-pressed="${selected === r && !f.closed}">
              <span>Mobile ${r.title.toLowerCase()}</span>
              <small>${r.model}　 ·　 ${runStatus(r)}${reviewed(r) ? '　✓ Reviewed' : ''}</small>
            </button>`,
              )
              .join('')}
            ${ux ? '<div class="hint">↑ ↓　Select a task</div>' : ''}
          </div>
          ${f.closed ? '' : pane}
        </div>
      </div></div>`
  },
})
