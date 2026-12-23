// The task owns its alternative state. A version switch must not reset the task.
const interactions = new Map()
function adapt(id, why, zh, action, undo, expected, render) {
  if (!demos.has(id) || interactions.has(id)) throw Error('Invalid interaction ' + id)
  interactions.set(id, { why, zh, action, undo, expected, render })
}
function pageDifference(id) {
  const { why, zh } = interactions.get(id)
  return [why, zh]
}
function taskContent(id, state) {
  const { step, ux, entry, alternate } = state
  const base = demos.get(id).render(step, ux, entry)
  if (!ux) return base
  const { action, undo, render } = interactions.get(id)
  const control = '<button type="button" data-alternate>' + plain(alternate ? undo : action) + '</button>'
  return render(step, alternate, control, base)
}
