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
      if (event.isComposing || f.edit) return
      f.query = el.value
      f.selected = null
      return 'filter'
    }
    if (el.dataset.intent === 'name') {
      f.draft = el.value
      f.error = ''
      el.removeAttribute('aria-invalid')
      el.closest('.batch').querySelector('#name-error').textContent = ''
    }
  },
  act(f, ux, event, key) {
    if (key === 'simulate') {
      f.outage = !f.outage
      return 'simulate'
    }
    if (key === 'refresh') {
      // Only the running batch advances between the two local snapshots.
      f.stale = !!f.outage
      f.outage = false
      if (!f.stale) f.updated = true
      return 'refresh'
    }
    if (f.edit && (key === 'clear' || key === 'close' || key.startsWith('run-'))) return 'name'
    if (key === 'clear') {
      f.query = ''
      f.selected = null
      return 'filter'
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
    if ((key === 'rename' || key === 'save') && (f.selected !== 3 || f.stale))
      return f.stale ? 'refresh' : 'close'
    if (key === 'rename') {
      f.notice = ''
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
      delete f.draft
      return f.stale ? 'close' : 'rename'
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
    const snapshot = f.updated ? [{ ...runs[0], done:7, time:'09:42' },runs[1]] : runs
    const visible = snapshot.filter((r) =>
      [names(r), r.provider, r.model].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
    )
    const selected = snapshot.find((r) => r.id === f.selected)
    const pending = ux && state.alternate
    const readout = (r) => pending ? r.total - r.done + ' left' : runCount(r)
    const update = `<div class="snapshot">
      <div role="${f.stale?'alert':'status'}">
        <strong>${f.stale?'Refresh failed · Last known':f.updated?'Updated':'Snapshot'} · ${snapshot[0].time} UTC</strong>
        ${f.stale ? '<span>Changes paused. Retry to check the latest runs.</span>' : ''}
      </div>
      ${f.outage?'<span>Next refresh will simulate a failure.</span>':''}
      ${intent('refresh',f.stale?'Retry refresh':'Refresh runs','refresh')}
    </div>`
    const cols = ['Task', 'Provider / Model', pending ? 'Remaining' : 'Latest batch', 'Last run · UTC']
    const table = `<div class="${pending?'remaining':'progress'}" role="table" aria-label="Mobile runs">
      <div role="row" class="run-row run-labels">${cols.map((h) => '<span role="columnheader">' + h + '</span>').join('')}</div>
      ${visible
        .map(
          (r) => `<div role="row" class="run-row ${selected === r ? 'chosen' : ''}">
        <span role="cell">${intent('run-' + r.id, names(r), 'task-link', f.edit ? 'disabled' : '')}</span>
        <span role="cell">${r.provider} / ${r.model}</span>
        <div role="cell"><strong>${readout(r)}</strong> · ${runStatus(r)}
          ${ux ? runRail(pending ? {...r,done:r.total-r.done} : r) : ''}</div>
        <span role="cell">${r.time} UTC</span>
      </div>`,
        )
        .join('')}</div>`
    function detail(r) {
      return `<section class="batch" aria-label="Task #${r.id}">
        <div class="bar"><strong>Task #${r.id}　 /　 ${plain(names(r))}</strong>${f.edit ? '' : intent('close', 'Close detail')}</div>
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
                  ? `<label>Task name<input data-intent="name" value="${plain(f.draft)}" maxlength="80" aria-invalid="${!!f.error}" aria-describedby="name-error"></label>
             <div id="name-error" role="alert">${f.error}</div>
             ${f.stale ? '<p>Draft kept. Retry refresh before saving.</p>' : ''}
             ${intent('save', 'Save name', 'save', f.stale?'disabled':'')}${intent('cancel', 'Cancel')}`
                  : f.stale ? 'Refresh before renaming this task.'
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
      ${update}
      <div class="bar"><span>Mobile　 ·　 <span role="status">${visible.length} of 2 tasks</span></span>${extra.replace('data-alternate','data-alternate aria-pressed="'+pending+'"')}</div>
      ${
        ux
          ? `<div class="tools"><input type="search" data-intent="filter" aria-label="Filter rows" placeholder="Filter by task, provider or model" value="${plain(query)}" ${f.edit ? 'disabled' : ''}>
        ${query && !f.edit ? intent('clear', 'Clear filter') : ''}</div>`
          : ''
      }
      ${table}
      ${!visible.length ? '<p role="status">No matching tasks. Clear the filter to see both batches.</p>' : ''}
      ${selected ? detail(selected) : '<p class="instruction">Select a task name to review its sampling plan.</p>'}
      <div class="simulation"><span>Local simulation</span>
      ${intent('simulate','Fail next refresh','simulate','aria-pressed="'+!!f.outage+'"')}
      </div>
      </div></div>`
  },
})
