// Task-specific checkpoints. The path names controls in the rendered task, in order.
// A checkpoint may insert information into its task, but cannot mutate the base record.
const routes = new Map()
function route(id, scenario) {
  if (!interactions.has(id) || routes.has(id) || journeys.has(id)) throw Error('Invalid route ' + id)
  routes.set(id, scenario)
}
const hint = (message) => '<p class="decision-note">' + plain(message) + '</p>'
function facts(...values) {
  const rows = []
  for (let i = 0; i < values.length; i += 2) {
    rows.push('<div><dt>' + plain(values[i]) + '</dt><dd>' + plain(values[i + 1]) + '</dd></div>')
  }
  return '<dl class="facts">' + rows.join('') + '</dl>'
}
function measure(name, value, total, units) {
  return (
    '<label class="reading">' +
    plain(name) +
    '<meter min="0" max="' +
    total +
    '" value="' +
    value +
    '"></meter><b>' +
    value +
    ' / ' +
    total +
    '</b> ' +
    plain(units) +
    '</label>'
  )
}
function trail(first, middle, last, selected) {
  return (
    '<ol class="trail">' +
    [first, middle, last]
      .map((value, i) => '<li' + (i === selected ? ' aria-current="step"' : '') + '>' + plain(value) + '</li>')
      .join('') +
    '</ol>'
  )
}
function choice(title, first, result, second, other) {
  const pick = state.flow.option || 0
  return (
    '<fieldset class="decision"><legend>' +
    plain(title) +
    '</legend>' +
    [first, second]
      .map(
        (value, i) =>
          '<label><input type="radio" name="scenario" data-option="' +
          i +
          '" value="' +
          plain(i ? other : result) +
          '"' +
          (i === pick ? ' checked' : '') +
          '> ' +
          plain(value) +
          '</label>',
      )
      .join('') +
    '<output>' +
    plain(pick ? other : result) +
    '</output></fieldset>'
  )
}
function rangeReview(label, start, end, unit) {
  const cursor = state.flow.cursor ?? start
  return (
    '<label class="reading">' +
    plain(label) +
    '<input type="range" data-cursor min="' +
    start +
    '" max="' +
    end +
    '" value="' +
    cursor +
    '"><output>' +
    cursor +
    '</output> ' +
    unit +
    '</label>'
  )
}
function checklist(title, ...conditions) {
  return (
    '<fieldset class="decision"><legend>' +
    plain(title) +
    '</legend>' +
    conditions
      .map(
        (text, i) =>
          '<label><input type="checkbox" data-check="' +
          i +
          '"' +
          (state.flow.checked?.has(i) ? ' checked' : '') +
          '> ' +
          plain(text) +
          '</label>',
      )
      .join('') +
    '</fieldset>'
  )
}
function showCheckpoint(surface, item, state) {
  if (!state.ux || state.step !== 1) return
  const checkpoint = routes.get(item.id)
  const html = checkpoint.render(state)
  if (!html) return
  const anchor = checkpoint.after && surface.querySelector(checkpoint.after)
  if (anchor) anchor.insertAdjacentHTML('afterend', html)
  else surface.insertAdjacentHTML(checkpoint.first ? 'afterbegin' : 'beforeend', html)
  checkpoint.mount?.(surface, state)
  surface.oninput = ({ target }) => {
    if (target.hasAttribute('data-option')) {
      state.flow.option = Number(target.dataset.option)
      target.closest('fieldset').querySelector('output').value = target.value
    } else if (target.hasAttribute('data-cursor')) {
      state.flow.cursor = target.valueAsNumber
      target.nextElementSibling.value = target.value
    } else if (target.hasAttribute('data-check')) {
      state.flow.checked ??= new Set()
      const index = Number(target.dataset.check)
      if (target.checked) state.flow.checked.add(index)
      else state.flow.checked.delete(index)
    }
  }
}

// Values share a zero baseline. Use only for quantities with compatible units.
function bars(unit, ...rows) {
  const peak = Math.max(...rows.map(([, value]) => value))
  return (
    '<dl class="scale">' +
    rows
      .map(
        ([key, count]) =>
          '<div><dt>' +
          plain(key) +
          '</dt><dd><i aria-hidden="true" style="width:' +
          (count / peak) * 100 +
          '%"></i><span>' +
          count +
          ' ' +
          plain(unit) +
          '</span></dd></div>',
      )
      .join('') +
    '</dl>'
  )
}
function ledger(...lines) {
  return (
    '<div class="ledger">' +
    lines
      .map(([label, value]) => '<div><span>' + plain(label) + '</span><b>' + plain(value) + '</b></div>')
      .join('') +
    '</div>'
  )
}
function compareValues(title, from, to) {
  return (
    '<div class="revision"><span>' +
    plain(title) +
    '</span> <del>' +
    plain(from) +
    '</del> <ins>' +
    plain(to) +
    '</ins></div>'
  )
}
