'use strict'
const demos = new Map()
const drafts = new Map()

// All input stays in memory. Only escaped values may enter a template.
function escapeText(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function controls(state) {
  const l = (pair) => {
    const [zh, en] = pair.split('|')
    return escapeText(lang ? zh : (en ?? zh))
  }
  const field = (key, text, type = 'text', locked = false) => {
    const value = escapeText(state[key])
    const attrs = `data-field="${key}" ${locked ? 'disabled' : ''}`
    const control =
      type === 'memo'
        ? `<textarea ${attrs}>${value}</textarea>`
        : `<input type="${type}" ${attrs} value="${value}" ${type === 'number' ? 'step="any"' : ''}>`
    return `<label>${l(text)}${control}</label>`
  }
  const button = (key, text, style = '', disabled = false) =>
    `<button type="button" data-toggle="${key}" class="${style}" ${disabled ? 'disabled' : ''}>${l(text)}</button>`
  const pick = (key, ...options) =>
    `<div class="choices">${options
      .map(
        (text, i) =>
          `<button type="button" aria-pressed="${(state[key] ?? 0) === i}" data-choice="${key}" data-value="${i}">${l(text)}</button>`
      )
      .join('')}</div>`
  const mark = (key, text, disabled = false) =>
    `<label class="check"><input type="checkbox" data-mark="${key}" ${state[key] ? 'checked' : ''} ${disabled ? 'disabled' : ''}>${l(text)}</label>`
  const note = (text, kind = '') => `<div class="notice ${kind}" role="status">${l(text)}</div>`
  const title = (text) => `<h3>${l(text)}</h3>`
  const box = (text, body, style = '') => `<section class="box ${style}">${title(text)}${body}</section>`
  const row = (...items) => `<div class="row">${items.join('')}</div>`
  const split = (...items) => `<div class="split">${items.join('')}</div>`
  const table = (headers, rows) =>
    `<div class="scroll"><table><thead><tr>${headers.map((h) => '<th>' + l(h) + '</th>').join('')}</tr></thead><tbody>${rows
      .map((cells) => '<tr>' + cells.map((value) => '<td>' + value + '</td>').join('') + '</tr>')
      .join('')}</tbody></table></div>`
  const metric = (text, value) =>
    `<div class="metric"><span>${l(text)}</span><b>${escapeText(value ?? '—')}</b></div>`
  const finish = (text, result, error = '') => {
    if (state.done) return note(result, 'success') + button('done', '撤销本次操作|Undo this action')
    const feedback = error && (state.attempt || enhanced) ? note(error, 'warning') : ''
    return feedback + button(error ? 'attempt' : 'done', text, 'primary', Boolean(error && enhanced))
  }
  return {
    s: state,
    finish,
    ux: enhanced,
    l,
    field,
    button,
    pick,
    mark,
    note,
    title,
    box,
    row,
    split,
    table,
    metric,
  }
}

function mountDemo(panel, id, item) {
  const demo = demos.get(id)
  if (!drafts.has(id)) drafts.set(id, { ...demo.initial })
  const state = drafts.get(id)
  const workspace = element(panel, 'div', null, { class: 'workspace ' + demo.theme })
  const crumb = element(workspace, 'div', null, { class: 'crumb' })
  element(crumb, 'strong', item.category + '　/　' + item.role[lang])
  const reset = element(crumb, 'button', t('Reset', '重置'))
  element(workspace, 'h2', item.title[lang])
  const body = element(workspace, 'div', null, { class: 'surface' })
  const draw = (focus, previous) => {
    body.innerHTML = demo.view(controls(state))
    if (state.done) {
      for (const control of body.querySelectorAll('input, textarea, button:not([data-toggle="done"])'))
        control.disabled = true
    }
    if (focus) {
      let target = body.querySelector(focus)
      if (target && previous && !target.disabled) {
        target.replaceWith(previous)
        target = previous
      }
      if (target && !target.disabled) target.focus({ preventScroll: true })
      else body.querySelector('input:enabled,button:enabled,textarea')?.focus({ preventScroll: true })
    }
  }
  reset.onclick = () => {
    for (const key of Object.keys(state)) delete state[key]
    Object.assign(state, demo.initial)
    draw()
  }
  body.oninput = ({ target, isComposing: eventIsComposing }) => {
    if (target.dataset.field) {
      state[target.dataset.field] = target.value
      // Explicit reviews reflect the current input, including edits after an error.
      if (!eventIsComposing && (state.review || state.attempt || demo.live)) {
        const position = target.selectionStart
        draw(`[data-field="${target.dataset.field}"]`, target)
        if (position != null && document.activeElement.matches('input, textarea'))
          document.activeElement.setSelectionRange(position, position)
      }
    }
  }
  body.oncompositionend = ({ target }) => body.oninput({ target })
  body.onchange = ({ target }) => {
    const key = target.dataset.mark
    if (key) {
      state[key] = target.checked
      if (demo.onMark) demo.onMark(state, key)
      state.review = false
      draw(`[data-mark="${key}"]`)
    }
  }
  body.onclick = ({ target }) => {
    const { choice, value, toggle } = target.dataset
    if (choice) {
      state[choice] = Number(value)
      if (demo.onChoice) demo.onChoice(state, choice)
      state.review = false
      draw(`[data-choice="${choice}"][data-value="${value}"]`)
    } else if (toggle) {
      state[toggle] = toggle === 'attempt' || !state[toggle]
      if (demo.onToggle) demo.onToggle(state, toggle)
      draw(`[data-toggle="${toggle}"]`)
    }
  }
  draw()
}
