// A journey owns both renderings, the same records and the transitions between them.
const journeys = new Map()
function journey(id, example) {
  journeys.set(id, example)
  const { title, action, outcome, why, zh, extra, undo, expected, render } = example
  demo(id, title, action, outcome, render)
  adapt(id, why, zh, extra, undo, expected, render)
}
function intent(key, text, classes = '', attributes = '') {
  return (
    '<button type="button" class="' +
    classes +
    '" data-intent="' +
    key +
    '" ' +
    attributes +
    '>' +
    plain(text) +
    '</button>'
  )
}
function renderJourney(example, state) {
  const reference = pageSpecs.get(current.id).reference
  const info = '<button class="ref" data-view="info">' + plain(reference) + '</button>'
  const extra = state.ux
    ? '<button type="button" data-alternate>' +
      plain(state.alternate ? example.undo : example.extra) +
      '</button>'
    : ''
  return '<div class="journey work">' + example.render(state.flow, state.ux, extra, info) + '</div>'
}
function runJourneyEvent(kind, event, key) {
  const example = journeys.get(current.id)
  if (!example?.[kind] || state.view !== 'main') return false
  const focus = example[kind](state.flow, state.ux, event, key)
  if (!focus) return false
  const caret = kind === 'input' ? event.target.selectionStart : null
  event.preventDefault()
  draw()
  const target = scene.querySelector('[data-intent="' + focus + '"]')
  if (!target) throw Error('Missing return target ' + focus)
  target.focus({ preventScroll: true })
  if (caret !== null) target.setSelectionRange(caret, caret)
  target.scrollIntoView({ block: target.tabIndex === -1 ? 'center' : 'nearest' })
  return true
}

// Both operations examples use the same immutable sample. Edits belong to this visit.
const runs = [
  {
    id: 2,
    title: 'Search visibility',
    provider: 'Cedar',
    model: 'Orion',
    done: 4,
    total: 12,
    time: '09:36',
    scope: 'Discoverability across product searches',
    sample: 'Where can I find the mobile release notes?',
  },
  {
    id: 3,
    title: 'Support answers',
    provider: 'North',
    model: 'Atlas',
    done: 8,
    total: 8,
    time: '09:21',
    scope: 'Help coverage for mobile accounts',
    sample: 'How do I recover a saved draft?',
  },
]
const runStatus = (run) => (run.done === run.total ? 'Complete' : 'Running')
const runCount = (run) => run.done + ' / ' + run.total
function runRail(run) {
  return (
    '<div class="rails" aria-hidden="true">' +
    Array.from(
      { length: run.total },
      (_, i) => '<i class="' + (i < run.done ? 'filled' : '') + '"></i>',
    ).join('') +
    '</div>'
  )
}
