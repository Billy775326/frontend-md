// One judged answer per query. Counts summarize paired outcomes at rank five.
// The query in each row illustrates one disagreement, not the full population.
const retrievalSets = [
  {
    name: 'Product manuals',
    version: 'Manuals v3',
    file: 'manuals-v3',
    topics: [
      {
        name: 'Installation',
        count: 480,
        both: 396,
        a: 56,
        b: 16,
        query: 'How do I set up an offline workspace?',
        answer: 'Offline installation guide',
        ranks: [2, 9],
      },
      {
        name: 'Troubleshooting',
        count: 400,
        both: 325,
        a: 35,
        b: 21,
        query: 'Why is the status light blinking amber?',
        answer: 'Reading device status lights',
        ranks: [4, 8],
      },
      {
        name: 'Account access',
        count: 320,
        both: 268,
        a: 12,
        b: 30,
        query: 'Can I transfer ownership before I leave?',
        answer: 'Changing the workspace owner',
        ranks: [11, 3],
      },
    ],
  },
  {
    name: 'Support tickets',
    version: 'Tickets v2',
    file: 'tickets-v2',
    topics: [
      {
        name: 'Billing',
        count: 240,
        both: 198,
        a: 8,
        b: 26,
        query: 'Where is my receipt after upgrading?',
        answer: 'Download an invoice',
        ranks: [9, 2],
      },
      {
        name: 'Sync issues',
        count: 180,
        both: 144,
        a: 8,
        b: 20,
        query: 'My notes only show up on one device.',
        answer: 'Restart workspace sync',
        ranks: [7, 1],
      },
      {
        name: 'Account access',
        count: 140,
        both: 94,
        a: 18,
        b: 8,
        query: 'I lost my phone. How do I sign in?',
        answer: 'Recover access with a backup code',
        ranks: [3, 12],
      },
    ],
  },
]
const retrievalFiles = [
  { version: 'Tickets v1', file: 'tickets-v1', count: 500 },
  { version: 'Tickets v2', file: 'tickets-v2', count: 560 },
]
const benchNum = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 1 })
const benchPct = (n, total) => benchNum((100 * n) / total) + '%'
function retrievalReport(state) {
  const set = retrievalSets[state.step]
  const count = set.topics.reduce((sum, t) => sum + t.count, 0)
  const matches = (file) => file.file === set.file && file.count === count
  const ready =
    state.step === 0 || retrievalFiles.some((file) => file.file === state.flow.loaded && matches(file))
  const rows = set.topics.map((t) => ({
    ...t,
    hitsA: t.both + t.a,
    hitsB: ready ? t.both + t.b : null,
  }))
  const sum = (key) => rows.reduce((total, row) => total + row[key], 0)
  const hitsA = sum('hitsA'),
    hitsB = ready ? sum('hitsB') : null
  const gap = ready ? hitsB - hitsA : null
  const exception = ready ? rows.findIndex((t) => (t.hitsB - t.hitsA) * gap < 0) : -1
  return { set, count, rows, hitsA, hitsB, ready, matches, gap, exception }
}

function retrievalCsv(report, compare) {
  const { set, rows, hitsA, hitsB, count, ready } = report
  const record = (name, n, a, b) => [
    set.version,
    name,
    n,
    a,
    benchPct(a, n),
    b,
    ready ? benchPct(b, n) : '',
    ...(compare ? [ready ? b - a : ''] : []),
  ]
  const data = [
    [
      'Dataset',
      'Topic',
      'Queries',
      'A hits',
      'A recall at 5',
      'B hits',
      'B recall at 5',
      ...(compare ? ['B minus A hits'] : []),
    ],
    record('All topics', count, hitsA, hitsB),
    ...rows.map((t) => record(t.name, t.count, t.hitsA, t.hitsB)),
  ]
  return (
    'data:text/csv;charset=utf-8,' + encodeURIComponent(data.map((r) => r.join(',')).join('\r\n') + '\r\n')
  )
}

function retrievalPage(state, control = '') {
  const { step, flow } = state
  const ux = Boolean(control)
  const report = retrievalReport(state)
  const { set, count, rows, hitsA, hitsB, ready, matches, gap, exception } = report
  const comparing = ux && state.alternate && ready
  const choice = flow.openTopic?.[step]
  const action = (id, label, cls = '', attrs = '') =>
    `<button type="button" data-bench="${id}" class="${cls}" ${attrs}>${label}</button>`
  const signed = (n) => (n > 0 ? '+' + n : String(n))
  const run = (
    id,
    name,
    hits,
  ) => `<div class="co-run co-${id}" role="group" tabindex="-1" aria-label="Run ${id} · ${hits === null ? 'Not loaded' : benchPct(hits, count)}">
    <div class="co-label"><span class="co-dot" aria-hidden="true"></span>Run ${id}<span>${name}</span></div>
    ${
      hits === null
        ? `<div class="co-empty"><strong>Run B unavailable</strong><span>${ux ? 'Matching results are available locally.' : 'No results loaded for this dataset.'}</span></div>
    ${action('load', 'Load Run B', 'co-pill')}`
        : `<div class="co-value"><strong>${benchPct(hits, count)}</strong><span>${benchNum(hits)} / ${benchNum(count)} hits</span></div>
    <div class="co-track" aria-hidden="true"><i style="width:${(100 * hits) / count}%"></i></div>`
    }
    </div>`
  const risk = rows[exception]
  const lead = gap > 0 ? 'B' : 'A'
  const pairs = (topics, total) => {
    const sum = (key) => topics.reduce((n, t) => n + t[key], 0)
    const values = [sum('both'), sum('a'), sum('b'), total - sum('both') - sum('a') - sum('b')]
    return `<div class="co-split" aria-hidden="true">${values.map((n) => `<i style="width:${(100 * n) / total}%"></i>`).join('')}</div>
      <div class="co-pairs">${['Both hit', 'A only', 'B only', 'Both miss'].map((label, i) => `<span>${label} <b>${benchNum(values[i])}</b></span>`).join('')}</div>`
  }
  const comparison = () => {
    if (!ux) return ''
    if (!ready)
      return `<div class="co-analysis co-missing" role="status">
      <div><strong>${state.alternate ? 'No paired score · 0 of ' + count + ' queries paired' : 'No paired score'}</strong>
      <p>${state.alternate ? 'Run A covers all ' + count + ' queries. Run B has no results loaded for this set.' : 'The manuals score cannot be used for support tickets.'}</p></div>
      <span>Required · ${set.version} / ${count} queries</span></div>`
    const title =
      gap === 0
        ? 'Equal recall'
        : comparing
          ? 'Run ' + lead + ' leads by ' + benchNum((Math.abs(gap) * 100) / count) + ' percentage points'
          : 'Run ' + lead + ' leads overall'
    return `<div class="co-analysis" role="status">
      <div><strong>${title}</strong>
      ${risk ? `<p>On ${risk.name.toLowerCase()} queries, Run ${lead} finds ${Math.abs(risk.hitsB - risk.hitsA)} fewer answers.</p>` : ''}</div>
      ${risk ? action('risk', 'Inspect ' + risk.name.toLowerCase() + ' ↓', 'co-link') : ''}
      ${comparing ? `<div class="co-paired-summary">${pairs(rows, count)}</div>` : ''}
    </div>`
  }
  const sample = (t, i) => `<tr class="co-detail"><td colspan="${comparing ? 5 : 4}">
    <div class="co-evidence"><div><span>Example query</span><h4>“${t.query}”</h4>
    <p>Expected answer · ${t.answer}</p></div>
    <div>${t.ranks.map((rank, j) => `<p>Run ${j ? 'B' : 'A'}<b>${j && !ready ? 'Not loaded' : 'Rank ' + rank + ' · ' + (rank <= 5 ? 'Hit' : 'Miss')}</b></p>`).join('')}</div></div>
    ${ux && ready ? pairs([t], t.count) : ''}
    ${action('close-' + i, 'Close example', 'co-link')}</td></tr>`
  const topic = (t, i) => `<tr class="${choice === i ? 'co-selected' : ''}">
    <th scope="row">${action('topic-' + i, `<span aria-hidden="true">${choice === i ? '−' : '+'}</span>${t.name}`, 'co-topic', 'aria-expanded="' + (choice === i) + '"')}
    ${ux && i === exception ? `<span class="co-flag">Run ${lead} trails by ${Math.abs(t.hitsB - t.hitsA)} hits</span>` : ''}</th>
    <td data-label="Queries">${t.count}</td><td data-label="Run A">${benchPct(t.hitsA, t.count)}</td><td data-label="Run B">${ready ? benchPct(t.hitsB, t.count) : '<span aria-label="No result">—</span>'}</td>
    ${comparing ? `<td data-label="B − A hits">${signed(t.hitsB - t.hitsA)}</td>` : ''}</tr>${choice === i ? sample(t, i) : ''}`
  const picker =
    step === 1 && !ready
      ? `<dialog class="co-picker" aria-labelledby="co-pick-title">
    <form><h3 id="co-pick-title">Load Run B</h3>
    <p>Choose a local result for ${set.version} · ${count} queries.</p>
    ${retrievalFiles
      .map(
        (
          file,
        ) => `<label><input type="radio" name="snapshot" value="${file.file}" ${ux && !matches(file) ? 'disabled' : ''} required>
    <span><strong>${file.version}</strong> · ${file.count} queries${ux ? '<small>' + (matches(file) ? 'Same query set as Run A' : 'Different queries · cannot compare') + '</small>' : ''}</span></label>`,
      )
      .join('')}
    <p role="alert"></p><div><button type="button" data-dismiss>Cancel</button><button class="co-pill" type="submit" disabled>Use results</button></div>
    </form></dialog>`
      : ''
  return `<div class="work co-lab">
    <div class="imprint co-nav">
      <strong><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M5 13C3 7 8 2 15 2h11c7 0 10 8 5 12L20 21C12 26 7 21 5 13Z" fill="#39584c"/><path d="M3 23Q5 17 12 20L17 26Q21 34 12 34H7Q0 33 3 23" fill="#fc805c"/><rect x="21" y="18" width="13" height="16" rx="6.5" fill="#8977cb"/></svg>cohere</strong>
      <span>Evaluation lab</span><button type="button" data-view="info">Evaluation setup</button>
      <a class="co-pill" href="${retrievalCsv(report, comparing)}" download="${set.file}-recall.csv">Export CSV <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 1v9M4 7l4 4 4-4M2 11v3h12v-3"/></svg></a>
    </div>
    <div class="co-hero">
      <div class="co-hero-copy"><div class="co-eyebrow">Search evaluation</div>
      <h2>Retrieval benchmarks</h2>
      <div class="co-tabs" role="group" aria-label="Dataset">${retrievalSets.map((s, i) => action('set-' + i, s.name, '', 'aria-pressed="' + (step === i) + '"')).join('')}</div>
      </div>${retrievalArt()}
    </div>
    <div class="co-main">
      <div class="co-heading"><div><h3>Recall at 5</h3>
      <p>${set.version} · ${benchNum(count)} queries · One relevant answer per query</p></div>
      ${ux && !ready ? '<span class="co-coverage decision-note">1 of 2 runs loaded</span>' : ''}
      ${control}</div>
      <div class="co-scores">${run('A', 'Dense retrieval', hitsA)}${run('B', 'Hybrid retrieval', hitsB)}</div>
      ${comparison()}
      <div class="co-heading co-sub"><h3>Results by topic</h3>${step && ready ? action('unload', 'Unload Run B', 'co-link') : '<span>Open a topic to inspect a query</span>'}</div>
      <table class="co-table" aria-label="Recall by topic"><thead><tr><th scope="col">Topic</th><th scope="col">Queries</th><th scope="col">Run A</th><th scope="col">Run B</th>
      ${comparing ? '<th scope="col">B − A <span>(hits)</span></th>' : ''}</tr></thead><tbody>${rows.map(topic).join('')}</tbody></table>
      <div class="co-foot"><span>${set.version} / Recall at 5</span><span>Local sample data</span></div>
    </div>
    ${picker}
  </div>`
}
function bindRetrieval(scene, state, draw) {
  const root = scene.querySelector('.co-lab')
  const modal = root.querySelector('.co-picker')
  const flow = state.flow
  const refresh = (key, center = false) => {
    draw()
    const target = scene.querySelector(key === 'score' ? '.co-B' : '[data-bench="' + key + '"]')
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: center ? 'center' : 'nearest' })
  }
  root.onclick = (event) => {
    const button = event.target.closest('[data-bench]')
    if (!button) return
    event.stopPropagation()
    const key = button.dataset.bench
    const [op, num] = key.split('-')
    if (op === 'set') {
      state.step = Number(num)
      refresh(key)
    } else if (op === 'load') {
      modal.showModal()
    } else if (op === 'unload') {
      delete flow.loaded
      refresh('load')
    } else {
      const report = retrievalReport(state)
      const index = op === 'risk' ? report.exception : Number(num)
      flow.openTopic ??= {}
      const close = op === 'close' || (op === 'topic' && flow.openTopic[state.step] === index)
      flow.openTopic[state.step] = close ? null : index
      refresh('topic-' + index, !close)
    }
  }
  if (!modal) return
  const form = modal.querySelector('form')
  const error = form.querySelector('[role=alert]')
  form.querySelector('[data-dismiss]').onclick = () => modal.close()
  form.onchange = () => {
    error.textContent = ''
    form.querySelector('[type=submit]').disabled = false
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    const selected = new FormData(form).get('snapshot')
    const file = retrievalFiles.find((item) => item.file === selected)
    const report = retrievalReport(state)
    if (!file || !report.matches(file)) {
      error.textContent =
        'The queries differ. Choose ' + report.set.version + ' with ' + report.count + ' queries.'
      return
    }
    flow.loaded = file.file
    modal.close()
    if (state.ux) state.alternate = true
    refresh('score', true)
  }
}

// Isometric retrieval field. Each raised tile is drawn back to front.
function retrievalArt() {
  const tiles = []
  for (let row = 0; row < 9; row++) {
    for (let column = 0; column < 10; column++) {
      const x = 225 + (column - row) * 27
      const y = 64 + (row + column) * 13
      const wave = Math.cos(column * 0.77 + row * 0.44)
      const rise = Math.round(13 + 10 * wave + 35 * Math.exp(-((row - 3) ** 2 + (column - 5) ** 2) / 5))
      const picked = (row === 6 && column === 4) || (row === 2 && column === 6) || (row === 5 && column === 7)
      const mint = (row + column) % 5 === 1
      const height = picked ? 58 + rise : rise
      const top = picked ? '#ff906d' : mint ? '#e5fde3' : wave < -0.3 ? '#9f9ee4' : '#98e5bf'
      const left = picked ? '#e96b4b' : mint ? '#82c5a6' : wave < -0.3 ? '#767aa9' : '#43947b'
      const right = picked ? '#a44931' : mint ? '#4c9579' : wave < -0.3 ? '#52567c' : '#266b5d'
      tiles.push(`<g transform="translate(${x} ${y - height})">
        <path fill="${left}" d="M-25 0L0 12v${height}l-25-12Z"/>
        <path fill="${right}" d="M25 0L0 12v${height}l25-12Z"/>
        <path fill="${top}" d="M0-12L25 0 0 12-25 0Z"/>
        ${picked ? '<path d="M0-7L15 0 0 7-15 0Z" stroke="#fff1cb" fill="none" stroke-width="1.4"/>' : ''}
        </g>`)
    }
  }
  return `<svg class="co-art" aria-hidden="true" viewBox="-30 -14 560 330" fill="none">
    <g stroke="#69b999" stroke-width=".75" opacity=".6">
    ${Array.from({ length: 15 }, (_, i) => `<path d="M${i * 27 - 180} ${240 - i * 13}l540 260M${660 - i * 27} ${240 - i * 13}l-540 260"/>`).join('')}
    </g>
    <g stroke="#003c33" stroke-width=".8" stroke-linejoin="round">${tiles.join('')}</g>
    </svg>`
}
