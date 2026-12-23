journey('ibm', {
  title: 'Monitoring tasks',
  action: 'Search visibility',
  outcome: 'Task #2',
  why: 'Keep task names as the row entry and compare planned versus remaining work by model. Leave editing out of running rows.',
  zh: '用任务名进入详情，在表格原位切换剩余题数。运行中不放编辑和删除入口。',
  extra: 'Show remaining questions',
  undo: 'Show progress',
  expected: '8 left',
  journey:
    'Compare both batches, filter to Atlas, open the completed task and cancel a rename. Clear the filter and inspect the running task.',
  journeyZh: '比较两组批次，筛选 Atlas，进入已完成任务并取消改名。清除筛选后核对运行中任务的限制。',
  input(f, ux, event) {
    const el = event.target
    if (el.dataset.intent === 'filter') {
      if (event.isComposing) return
      f.query = el.value
      f.selected = null
      return 'filter'
    }
    if (el.dataset.intent === 'name') f.draft = el.value
  },
  act(f, ux, event, key) {
    if (key === 'clear') {
      f.query = ''
      f.selected = null
      return 'filter'
    }
    if (key === 'close' && f.edit) {
      f.edit = false
      return 'rename'
    }
    if (key === 'close') {
      const target = 'run-' + f.selected
      f.selected = null
      f.edit = false
      return target
    }
    if (key.startsWith('run-')) {
      f.selected = Number(key.slice(-1))
      f.edit = false
      f.notice = ''
      return 'close'
    }
    if (key === 'rename') {
      f.draft = f.name || runs[1].title
      f.error = ''
      f.edit = true
      return 'name'
    }
    if (key === 'save') {
      const value = f.draft.trim()
      if (!value || value.toLowerCase() === runs[0].title.toLowerCase()) {
        f.error = value ? 'This task name is in use. Choose another.' : 'Enter a task name.'
        return 'name'
      }
      f.name = value
      const hidden =
        f.query &&
        ![value, runs[1].provider, runs[1].model]
          .join(' ')
          .toLowerCase()
          .includes(f.query.trim().toLowerCase())
      if (hidden) f.query = ''
      f.notice = 'Name saved · Task #3' + (hidden ? ' · Filter cleared to show the renamed task' : '')
    }
    if (key === 'cancel' || key === 'save') {
      f.edit = false
      return 'rename'
    }
  },
  key(f, ux, event) {
    if (event.key === 'Escape' && f.selected) return this.act(f, ux, event, f.edit ? 'cancel' : 'close')
    if (event.key === 'Enter' && !event.isComposing && event.target.dataset.intent === 'name')
      return this.act(f, ux, event, 'save')
  },
  render(f, ux, extra, info) {
    const query = ux ? f.query || '' : ''
    const names = (run) => (run.id === 3 && f.name ? f.name : run.title)
    const visible = runs.filter((r) =>
      [names(r), r.provider, r.model].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
    )
    const selected = runs.find((r) => r.id === f.selected)
    const pending = ux && state.alternate
    const cols = ['Task', 'Provider / Model', pending ? 'Remaining' : 'Latest batch', 'Last run · UTC']
    const table = `<div role="table" aria-label="Mobile runs">
      <div role="row" class="run-row run-labels">${cols.map((h) => '<span role="columnheader">' + h + '</span>').join('')}</div>
      ${visible
        .map(
          (r) => `<div role="row" class="run-row ${selected === r ? 'chosen' : ''}">
        <span role="cell">${intent('run-' + r.id, names(r), 'task-link', f.edit ? 'disabled' : '')}</span>
        <span role="cell">${r.provider} / ${r.model}</span>
        <span role="cell">${pending ? r.total - r.done + ' left' : runCount(r)} · ${runStatus(r)}</span>
        <span role="cell">${r.time} UTC</span>
      </div>`,
        )
        .join('')}</div>`
    function detail(r) {
      return `<section class="batch" aria-label="Task #${r.id}">
        <div class="bar"><strong>Task #${r.id}　 /　 ${plain(names(r))}</strong>${intent('close', f.edit ? 'Cancel editing' : 'Close detail')}</div>
        <div class="batch-body">
          <div><small>${r.provider} / ${r.model}　 ·　 ${r.time} UTC</small>
            <h3>${runCount(r)}　 ${runStatus(r)}</h3>
            ${ux ? runRail(r) + '<p>' + (r.total - r.done) + ' questions remaining</p>' : ''}
          </div>
          <div><small>Sampling plan　 /　 Mobile</small><p>${r.scope}</p>
            ${ux ? '<blockquote>' + r.sample + '</blockquote>' : ''}
            ${
              r.id === 2
                ? 'Editing locked while this batch is running.'
                : f.edit
                  ? `<label>Task name<input data-intent="name" value="${plain(f.draft)}" maxlength="80" aria-describedby="name-error"></label>
             <div id="name-error" role="alert">${f.error}</div>
             ${intent('save', 'Save name', 'save')}${intent('cancel', 'Cancel')}`
                  : intent('rename', 'Rename') + '<div role="status">' + (f.notice || '') + '</div>'
            }
          </div>
        </div></section>`
    }
    return `<div class="operations">
      <div class="imprint"><strong>IBM</strong><span>Field Lab　 /　 Operations</span>${info}</div>
      <div class="desk-pad">
      <div class="crumb">Workspace　 /　 Monitoring　 /　 Mobile</div>
      <h2>Monitoring tasks</h2>
      <div class="bar"><span>Mobile　 ·　 <span role="status">${visible.length} of 2 tasks</span></span>${extra}</div>
      ${
        ux
          ? `<div class="tools"><input type="search" data-intent="filter" aria-label="Filter rows" placeholder="Filter by task, provider or model" value="${plain(query)}" ${f.edit ? 'disabled' : ''}>
        ${query && !f.edit ? intent('clear', 'Clear filter') : ''}</div>`
          : ''
      }
      ${table}
      ${!visible.length ? '<p role="status">No matching tasks. Clear the filter to see both batches.</p>' : ''}
      ${selected ? detail(selected) : '<p class="instruction">Select a task name to review its sampling plan.</p>'}
      </div></div>`
  },
})
