const byId = id => document.getElementById(id)
const { profile, locale, title, create, query, count, trash, feedback, workspace, records,
  inspector, detail, editor, confirm: promptBox, cancel, save, error, keep, accept, fail } =
  Object.fromEntries([...document.querySelectorAll('[id]')].map(node => [node.id, node]))
const field = byId('name')
const narrow = matchMedia('(max-width: 760px)')
let zh = navigator.language.startsWith('zh')
const t = (english, chinese) => zh ? chinese : english
const tasks = [
  ['Weekly product mentions', '每周产品提及情况', 'Atlas', 'North', 18, '09:42'],
  ['Mobile search visibility', '移动端搜索表现', 'Orion', 'Cedar', 12, '09:36'],
  ['Mobile support answers', '移动端客服回答', 'Atlas', 'North', 8, '09:21'],
  ['International delivery', '跨境配送时效', 'Nova', 'Lake', 16, '08:54'],
  ['Return policy accuracy', '退换货政策准确性', 'Orion', 'Cedar', 10, '08:12']
].map(([en, cn, model, provider, size, time], index) => ({
  id: index + 1, en, cn, model, provider, size, time, running: index === 1, removed: false
}))
let nextId = tasks.length + 1
let bin = false
let selected = null
let editing = null
let pending = false
const split = () => profile.value === 'split' && !narrow.matches
const nameOf = item => item.name ?? t(item.en, item.cn)
const rowId = item => 'task-' + item.id
const visible = () => tasks.filter(item => item.removed === bin &&
  nameOf(item).toLowerCase().includes(query.value.trim().toLowerCase()))
const status = item => !item.size ? t('Draft', '草稿') :
  item.running ? t('Running', '执行中') : t('Complete', '已完成')
const samples = item => item.size ? (item.running ? 4 : item.size) + ' / ' + item.size : '—'
const timeOf = item => item.time ? item.time + ' UTC' : '—'
const el = (tag, text, cls) => {
  const node = document.createElement(tag)
  if (text !== undefined) node.textContent = text
  if (cls) node.className = cls
  return node
}
function button(label, handler, cls) {
  const node = el('button', label, cls)
  node.onclick = handler
  return node
}
function focusRow(item) {
  const target = item && byId(rowId(item))
  const destination = target || query
  destination.focus({ preventScroll: true })
  if (target) target.scrollIntoView({ block: 'nearest' })
}
function labels() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en'
  document.documentElement.dataset.view = profile.value
  locale.textContent = t('中文', 'English')
  locale.lang = t('zh-CN', 'en')
  profile.setAttribute('aria-label', t('Layout', '布局'))
  profile.options[0].text = t('IBM · Compare', 'IBM · 对比')
  profile.options[1].text = t('Linear · Review', 'Linear · 审阅')
  title.textContent = bin ? t('Trash', '回收站') : t('Monitoring tasks', '监测任务')
  document.title = 'frontend-md · ' + title.textContent
  create.hidden = bin
  create.textContent = t('+ New task', '＋ 新建任务')
  query.placeholder = t('Search by task name', '搜索任务名称')
  query.setAttribute('aria-label', query.placeholder)
  trash.textContent = bin ? t('Back to tasks', '返回任务') :
    t('Trash', '回收站') + ' (' + tasks.filter(item => item.removed).length + ')'
  byId('note').textContent = t('Sample data · Reload to reset all changes', '示例数据 · 刷新后重置所有更改')
  byId('failLabel').textContent = t('Simulate one failed save', '模拟下一次保存失败')
}
function render() {
  labels()
  const list = visible()
  if (!list.includes(selected)) selected = list[0]
  count.textContent = list.length + t(' of ', ' / ') + tasks.filter(item => item.removed === bin).length
  records.replaceChildren()
  inspector.replaceChildren()
  inspector.removeAttribute('aria-labelledby')
  inspector.hidden = !split() || !list.length
  workspace.classList.toggle('split', !inspector.hidden)
  if (!list.length) {
    const empty = el('div', undefined, 'empty')
    const filtered = query.value.trim()
    empty.append(el('p', filtered ? t('No matching tasks', '没有匹配的任务') :
      bin ? t('Trash is empty', '回收站为空') : t('No tasks yet', '还没有监测任务')))
    if (filtered) empty.append(button(t('Clear search', '清除搜索'), () => {
      query.value = ''
      query.oninput()
      query.focus()
    }))
    else if (!bin) empty.append(button(t('Create your first task', '新建第一条任务'), () => openEditor(null)))
    records.append(empty)
    return
  }
  if (profile.value === 'table') {
    const table = el('table')
    table.setAttribute('aria-label', title.textContent)
    const columns = [t('Task', '任务'), t('Provider / model', '供应商 / 模型'),
      t('Latest batch', '最近批次'), t('Last run', '执行时间')]
    const head = table.createTHead().insertRow()
    columns.forEach(label => head.append(el('th', label)))
    const body = table.createTBody()
    for (const item of list) {
      const row = body.insertRow()
      const cells = columns.map((label, i) => {
        const cell = row.insertCell()
        if (i) cell.dataset.label = label
        return cell
      })
      cells[0].append(trigger(item, 'name'))
      cells[1].append(item.model ? item.provider + ' / ' + item.model : t('Unassigned', '未配置'))
      cells[2].append(el('span', status(item), 'state ' + (item.running ? 'running' : item.size ? '' : 'draft')),
        el('small', samples(item)))
      cells[3].textContent = timeOf(item)
    }
    records.append(table)
  } else {
    for (const item of list) {
      const entry = trigger(item, 'entry')
      entry.append(el('small', status(item) + ' · ' + (item.model || t('Unassigned', '未配置'))))
      records.append(entry)
    }
    if (split()) showRecord(inspector, selected)
  }
}
function trigger(item, cls) {
  const node = button(nameOf(item), () => {
    selected = item
    if (split()) {
      records.querySelector('[aria-current]')?.removeAttribute('aria-current')
      node.setAttribute('aria-current', 'true')
      showRecord(inspector, item)
    } else {
      showRecord(detail, item)
      detail.showModal()
    }
  }, cls)
  node.id = rowId(item)
  if (split() && item === selected) node.setAttribute('aria-current', 'true')
  if (!split()) node.setAttribute('aria-haspopup', 'dialog')
  return node
}
function showRecord(host, item) {
  const heading = el('h2', nameOf(item))
  heading.id = host === detail ? 'recordTitle' : 'inspectorTitle'
  host.setAttribute('aria-labelledby', heading.id)
  const data = el('dl')
  for (const [label, value] of [
    [t('Task ID', '任务编号'), '#' + item.id],
    [t('Latest batch', '最近批次'), status(item) + ' · ' + samples(item)],
    [t('Monitoring plan', '监测计划'), item.size ?
      item.provider + ' / ' + item.model + ' · ' + item.size + t(' questions', ' 道题') :
      t('No model assigned', '尚未配置模型')],
    [t('Last run', '执行时间'), timeOf(item)]
  ]) data.append(el('dt', label), el('dd', value))
  const actions = el('div', undefined, 'actions')
  host.replaceChildren(heading, data)
  if (item.removed) actions.append(button(t('Restore', '恢复'), () => move(item), 'primary'))
  else if (item.running) host.append(el('p', t('You can rename or remove this task after the run finishes.',
    '本次执行结束后可重命名或移至回收站。')))
  else actions.append(button(t('Move to trash', '移至回收站'), () => ask(
    t('Move this task to trash?', '将任务移至回收站？'),
    nameOf(item) + t(' can be restored from Trash until reload.', ' 可在刷新前从回收站恢复。'),
    t('Move to trash', '移至回收站'), () => move(item)), 'remove'),
    button(t('Rename', '重命名'), () => openEditor(item), 'primary'))
  if (host === detail) {
    const close = button(t('Close', '关闭'), () => detail.close())
    close.autofocus = true
    actions.append(close)
  }
  host.append(actions)
}
function move(item) {
  const index = visible().indexOf(item)
  detail.close()
  item.removed = !item.removed
  selected = visible()[index] || visible().at(-1)
  render()
  feedback.textContent = nameOf(item) + (item.removed ? t(' moved to Trash.', ' 已移至回收站。') :
    t(' restored to tasks.', ' 已恢复至任务列表。'))
  focusRow(selected)
}
function ask(question, impact, action, proceed) {
  byId('question').textContent = question
  byId('impact').textContent = impact
  keep.textContent = t('Cancel', '取消')
  keep.onclick = () => promptBox.close()
  accept.textContent = action
  accept.onclick = () => { promptBox.close(); proceed() }
  promptBox.showModal()
}
function openEditor(item) {
  editing = item
  byId('editTitle').textContent = item ? t('Rename task', '重命名任务') : t('New task', '新建任务')
  byId('nameLabel').textContent = t('Task name (required)', '任务名称（必填）')
  field.value = item ? nameOf(item) : ''
  field.removeAttribute('aria-invalid')
  error.textContent = ''
  cancel.textContent = t('Cancel', '取消')
  save.textContent = t('Save', '保存')
  editor.showModal()
  field.focus()
}
function dismiss() {
  if (pending) return
  if (field.value === (editing ? nameOf(editing) : '')) return editor.close()
  ask(t('Discard changes?', '放弃更改？'), t('Your edits will be lost.', '未保存的修改将丢失。'),
    t('Discard', '放弃修改'), () => editor.close())
}
editor.oncancel = event => { event.preventDefault(); dismiss() }
cancel.onclick = dismiss
editor.querySelector('form').onsubmit = async event => {
  event.preventDefault()
  if (pending) return
  const name = field.value.trim()
  if (!name) {
    error.textContent = t('Enter a task name.', '请输入任务名称。')
    field.setAttribute('aria-invalid', 'true')
    field.focus()
    return
  }
  field.removeAttribute('aria-invalid')
  error.textContent = ''
  pending = save.disabled = cancel.disabled = field.readOnly = true
  save.textContent = t('Saving…', '保存中…')
  await new Promise(resolve => setTimeout(resolve, 280))
  pending = save.disabled = cancel.disabled = field.readOnly = false
  save.textContent = t('Save', '保存')
  if (fail.checked) {
    fail.checked = false
    error.textContent = t('Save failed. Your draft is here. Try Save again.', '保存失败，草稿已保留，请再次保存。')
    field.focus()
    return
  }
  const item = editing || { id: nextId++, removed: false }
  item.name = name
  if (!editing) tasks.unshift(item)
  editor.close()
  detail.close()
  selected = item
  render()
  feedback.textContent = t('Saved ', '已保存 ') + '#' + item.id + ' · ' + name
  if (!visible().includes(item)) {
    feedback.append(' ', button(t('Show saved task (clear search)', '清除搜索并查看已保存任务'), () => {
      query.value = ''
      selected = item
      render()
      feedback.textContent = ''
      focusRow(item)
    }))
    feedback.querySelector('button').focus()
  } else focusRow(item)
}
query.oninput = () => { feedback.textContent = ''; render() }
trash.onclick = () => {
  bin = !bin
  query.value = ''
  query.oninput()
}
profile.onchange = query.oninput
locale.onclick = () => { zh = !zh; query.oninput() }
create.onclick = () => openEditor(null)
// Changing layouts must not destroy a draft or the control behind a confirmation.
function adaptLayout() {
  if (profile.value !== 'split' || editor.open || promptBox.open) return
  if (workspace.classList.contains('split') === split()) return
  const active = document.activeElement
  const inList = records.contains(active) || inspector.contains(active)
  const wasOpen = detail.open
  if (wasOpen) detail.close()
  render()
  if (inList || wasOpen) focusRow(selected)
}
narrow.onchange = adaptLayout
editor.onclose = promptBox.onclose = adaptLayout
render()
