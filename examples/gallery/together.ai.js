// Both views use one short-prompt workload. Hourly display never mutates the inputs.
const capacityDemand = 135
function capacityEstimate(flow, hourly) {
  const valid = /^[1-9]\d{0,3}$/.test(flow.rate)
  if (!valid) return null
  const rate = Number(flow.rate)
  const factor = hourly ? 60 : 1
  return {
    baseline: 8 * rate * factor,
    planned: flow.workers * rate * factor,
    demand: capacityDemand * factor,
    minimum: Math.ceil(capacityDemand / rate),
  }
}

function capacityRibbon() {
  const strands = Array.from({ length: 48 }, (_, i) => {
    const t = i / 47
    return '<path d="M -5 ' + (140 + 66*t) +
      ' C 112 ' + (298 - 380*t) + ' 148 ' + (-98 + 420*t) + ' 263 ' + (72 + 76*t) +
      ' S 409 ' + (252 - 362*t) + ' 540 ' + (114 + 76*t) + '"/>'
  })
  return `<svg viewBox="-8 -18 553 258" aria-hidden="true">
    <defs><linearGradient id="tg-spectrum"><stop stop-color="#fc4c02"/><stop offset=".47" stop-color="#ef2cc1"/><stop offset="1" stop-color="#bdbbff"/></linearGradient></defs>
    <g fill="none" stroke="url(#tg-spectrum)" stroke-width="1.65">${strands.join('')}</g></svg>`
}

function capacityPage(state, labels) {
  const { flow, ux, alternate } = state
  flow.rate ??= '10'
  flow.workers ??= 8
  return `<div class="work tg-plan">
    <div class="tg-band">
      <div class="brandbar"><strong>Together AI</strong><button data-view="info">Workload</button></div>
      <div class="tg-hero">
        <div><div class="tg-kicker">Inference / 01</div><h2>Capacity planner</h2>
        <p>Size a short-prompt queue for a steady stream of requests.</p></div>
        ${capacityRibbon()}
      </div>
    </div>
    <div class="tg-sheet">
      <div class="tg-row"><h3>Throughput estimate</h3>
        ${ux ? `<button data-alternate>${alternate ? labels.undo : labels.action}</button>` : ''}
      </div>
      <div class="tg-assume">
        <div><label for="tg-rate">Requests per worker / min</label>
          <div class="tg-field"><input id="tg-rate" inputmode="numeric" autocomplete="off" aria-describedby="tg-error">
          <button data-default>Restore 10</button></div>
          <div id="tg-error" role="alert"></div>
        </div>
        <div><div class="tg-kicker">Incoming traffic</div><strong data-demand></strong></div>
      </div>
      <div role="status" aria-atomic="true" class="tg-result"></div>
      <div class="tg-actions">
        <button data-to="1">Double concurrency</button>
        ${ux ? '<button data-fit></button>' : ''}
        <button data-reset>Reset scenario</button>
      </div>
      <p>Linear estimate for a sample queue. Startup and network time are excluded.</p>
    </div>
  </div>`
}

function bindCapacity(scene, state, draw, updateHint) {
  const root = scene.querySelector('.tg-plan')
  const get = selector => root.querySelector(selector)
  const { flow, ux } = state
  const input = get('#tg-rate')
  input.value = flow.rate
  const format = n => n.toLocaleString('en-US')
  function refresh() {
    const estimate = capacityEstimate(flow, ux && state.alternate)
    const unit = ux && state.alternate ? 'h' : 'min'
    const rate = value => format(value) + ' requests / ' + unit
    input.setAttribute('aria-invalid', String(!estimate))
    get('#tg-error').textContent = estimate ? '' : 'Enter a whole number from 1 to 9999 without leading zeros.'
    get('[data-demand]').textContent = rate(capacityDemand * (unit === 'h' ? 60 : 1))
    get('[data-default]').disabled = flow.rate === '10'
    get('[data-reset]').disabled = flow.workers === 8
    get('[data-to]').textContent = flow.workers === 8 ? 'Double concurrency' : 'Double baseline'
    get('[data-to]').disabled = !estimate || flow.workers === 16
    if (ux) {
      get('[data-fit]').disabled = !estimate || flow.workers === estimate.minimum
      get('[data-fit]').textContent = estimate
        ? 'Match demand · ' + estimate.minimum + (estimate.minimum === 1 ? ' worker' : ' workers')
        : 'Match demand'
    }
    const result = get('.tg-result')
    if (!estimate) {
      result.textContent = 'Estimates paused. Your scenario still has ' + flow.workers + (flow.workers === 1 ? ' worker.' : ' workers.')
      return
    }
    const { baseline, planned, demand } = estimate
    const scale = Math.max(demand, baseline, planned)
    const comparison = (title, workers, value) => `
      <div class="tg-comparison">
        <div class="tg-kicker">${title} · ${workers} ${workers === 1 ? 'worker' : 'workers'}</div>
        <strong>${rate(value)}</strong>
        <div class="tg-track" aria-hidden="true">
          <div style="width:${100*value/scale}%"></div>
          ${ux ? `<i style="left:${100*demand/scale}%"></i>` : ''}
        </div>
      </div>`
    const gap = planned - demand
    const change = planned - baseline
    result.innerHTML = comparison('Baseline', 8, baseline) + comparison('Scenario', flow.workers, planned) +
      (ux ? `<div class="decision-note tg-delta">
        <strong>${gap === 0 ? 'Exact match' : rate(Math.abs(gap)) + (gap > 0 ? ' spare' : ' short')}</strong>
        <span>${change ? rate(Math.abs(change)) + (change > 0 ? ' above' : ' below') + ' baseline' : 'Same as baseline'}</span>
        <span>Vertical mark = incoming traffic</span>
      </div>` : '')
  }
  input.oninput = () => {
    flow.rate = input.value
    refresh()
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    if (button.hasAttribute('data-alternate')) {
      state.alternate = !state.alternate
      draw()
      scene.querySelector('[data-alternate]').focus()
      return
    }
    if (button.hasAttribute('data-default')) {
      input.value = flow.rate = '10'
      refresh()
      input.focus()
      return
    }
    if (button.hasAttribute('data-fit')) flow.workers = capacityEstimate(flow, false).minimum
    if (button.hasAttribute('data-to')) flow.workers = 16
    if (button.hasAttribute('data-reset')) flow.workers = 8
    state.step = Number(flow.workers !== 8)
    refresh()
    get(state.step ? '[data-reset]' : '[data-to]:enabled, #tg-rate[aria-invalid=true]').focus()
    updateHint?.()
  }
  refresh()
}
