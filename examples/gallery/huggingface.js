// Fictional repositories and evaluation records. No requests leave the browser.
const atlasModels = [
  { owner: 'studio', license: 'Apache-2.0', downloads: '24,618', focus: 'general support',
    history: [10, 11, 9, 15, 13, 16, 12, 13, 19, 17, 13, 20, 23, 18, 14, 23, 18, 22, 20, 26, 29, 24, 28, 26, 31, 36, 30, 34, 40, 39],
    versions: [
      { tag: 'a19', sha: 'a19c58be1228f5794d0aba09af0130c39c4cbb2f', scores: [91, 86, 95] },
      { tag: 'a18', sha: 'a18d749b92985ca4c7d29665de08cd1d3db3faf3', scores: [90, 81, 94] },
    ] },
  { owner: 'field', license: 'MIT', downloads: '8,392', focus: 'order fulfillment',
    history: [12, 9, 8, 11, 18, 15, 19, 11, 15, 13, 16, 19, 14, 21, 25, 26, 23, 28, 21, 19, 27, 32, 25, 32, 30, 38, 34, 36, 39, 36],
    versions: [
      { tag: 'b22', sha: 'b22f51a6eb3407bc8662d8f82eefefc8a15e6729', scores: [89, 96, 92] },
      { tag: 'b21', sha: 'b21e533d50a49df866132efe513991a70e094ec4', scores: [86, 92, 91] },
    ] },
]

function atlasIcon(name) {
  const paths = {
    find: 'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
    copy: 'M9 9h11v12H9z M5 16H3V3h12v2',
    book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    file: 'M5 3h9l5 5v13H5z M14 3v6h5M9 13h6M9 17h4',
    code: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
    tag: 'M3 3h9l9 9-9 9-9-9zM8 8h.1',
    tick: 'M4 13l5 5 11-12',
    down: 'M6 9l6 6 6-6',
    tree: 'M5 3v12q0 3 3 3h11M5 8h14M16 5l3 3-3 3M16 15l3 3-3 3',
    globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',
    scale: 'M12 3v17M6 21h12M3 6h18M5 6l-4 9q4 4 8 0zM19 6l-4 9q4 4 8 0z',
    task: 'M4 4h16v16H4zM8 9h8M12 9v7',
  }
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}

// A different ridgeline identifies each fork even when the names match.
function atlasCover(field) {
  const colors = field ? ['#ffe7ab','#f6995a','#af5160','#692f58','#312341'] : ['#ffebbb','#91c9da','#4786af','#315083','#182c58']
  const peaks = field ? [75,66,50,57,43,29,39,46,26,38,10,27,20,39,34,52] : [78,63,70,56,33,47,25,51,39,24,5,24,36,23,48,37]
  const range = [1,2,3,4].map(layer => {
    const points = peaks.map((height, i) => [i * 40, height * (1 - layer * .13) + layer * 20 + 8 * Math.cos(i * layer)])
    const facets = points.slice(1).map(([x,y], i) => `<path fill="white" opacity=".${layer === 1 ? 32 : 13}" d="M${points[i].join(' ')}L${x} ${y}l-52 38z"/>`).join('')
    return `<path fill="${colors[layer]}" d="M0 150L${points.map(p=>p.join(' ')).join(' ')}V150Z"/>${facets}`
  }).join('')
  return `<div class="hf-cover" style="background:${colors[0]}">
    <svg viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="hf-mist"><stop stop-color="${colors[0]}"/><stop offset=".2" stop-color="${colors[0]}" stop-opacity=".93"/><stop offset=".65" stop-color="${colors[0]}" stop-opacity="0"/></linearGradient></defs>
      <circle cx="482" cy="49" r="35" fill="#fff9e7"/>${range}<path fill="url(#hf-mist)" d="M0 0H600V150H0z"/>
    </svg><div><b>Atlas</b><span>${field ? 'FIELD' : 'STUDIO'} / NLP</span></div></div>`
}

function atlasSelection(state, index = state.step) {
  const model = atlasModels[index]
  const position = state.flow.releases?.[index] || 0
  const version = model.versions[position]
  const id = model.owner + '/atlas'
  return { ...model, ...version, id, ref: id + '@' + version.tag,
    missing: position > 0 && !state.flow.resolved?.[index] }
}

function atlasImport(model, pinned) {
  return `from huggingface_hub import snapshot_download

snapshot_download(
    repo_id="${model.id}",
    revision="${pinned ? model.sha : 'main'}"
)`
}

function atlasResults(state, model) {
  const columns = state.ux ? atlasModels.map((_,i) => atlasSelection(state,i)) : [model]
  const score = (item,i) => item.missing ? '<td>Unavailable</td>' :
    `<td class="${item.id === model.id ? 'hf-current' : ''}"><span style="--score:${item.scores[i]}%">${item.scores[i]}%</span></td>`
  return `${atlasCover(state.step)}
    <h3>Atlas for text classification</h3>
    <p>Route English support tickets to billing, shipping or account teams. This version is tuned for ${model.focus}.</p>
    <h4>Evaluation results</h4>
    <p>F1 scores on the same 1,200 held-out tickets. Higher is better.</p>
    <table><thead><tr><th>Topic</th>${columns.map(item => `<th>${item.owner} · ${item.tag}</th>`).join('')}</tr></thead>
    <tbody>${['Billing','Shipping','Account'].map((name,i) =>
      `<tr><th>${name}</th>${columns.map(item => score(item,i)).join('')}</tr>`).join('')}</tbody></table>
    <h4>Intended use</h4><p>Use the top label for inbox routing. Send low-confidence messages to a human reviewer. Use at most 256 characters per ticket.</p>`
}

function atlasPage(state, labels) {
  const { step, ux, alternate, flow } = state
  const model = atlasSelection(state)
  const open = ux ? alternate : flow.open
  const pinned = ux || flow.pin
  const name = owner => `<i class="hf-${owner}" aria-hidden="true"></i><span>${owner}<wbr>/atlas</span>`
  const chart = model.history.map((v,i) => i * 5 + ',' + (43 - v)).join(' ')
  const picker = `<div class="hf-picker">
    <button data-picker aria-expanded="false" aria-controls="hf-releases" aria-label="Revision ${model.tag}">${atlasIcon('tag')}${model.tag}${atlasIcon('down')}</button>
    <div id="hf-releases" class="hf-popup" hidden><strong>Choose a revision</strong>
      ${model.versions.map(({tag},i) => `<button data-release="${i}" aria-pressed="${tag === model.tag}"><b>${tag}</b>${i ? 'Previous' : 'Latest'}${tag === model.tag ? atlasIcon('tick') : ''}</button>`).join('')}
    </div></div>`
  const button = ux ? (open ? labels.undo : labels.action) : (open ? 'Close import' : 'Use this model')
  const snippet = open && !model.missing ? `<div id="hf-code">
    <div class="hf-line"><strong>Python · huggingface_hub</strong><button data-copy="code">${atlasIcon('copy')}Copy code</button></div>
    ${ux ? `<p>Locked to ${model.ref} · ${model.license}</p>` : `<label><input type="checkbox" data-pin ${flow.pin ? 'checked' : ''}>Pin to ${model.tag}</label> ${flow.pin ? '' : 'Follows main'}`}
    <div class="hf-code-status" role="status"></div><pre>${atlasImport(model,pinned)}</pre></div>` : ''
  const files = `<h3>Files and versions</h3><p>Commit <code>${model.sha}</code></p>
    <table><thead><tr><th>File</th><th>Size</th></tr></thead><tbody>
    ${[['config.json','812 B'],['model.safetensors',step ? '68.1 MB' : '67.9 MB'],['README.md','2.4 kB'],['tokenizer.json','711 kB']].map(([file,size]) => `<tr><th>${file}</th><td>${size}</td></tr>`).join('')}</tbody></table>`
  return `<div class="work hf-hub">
    <div class="hf-band"><div class="brandbar"><strong><span aria-hidden="true">🤗</span> Hugging Face</strong>
      <div class="hf-search">${atlasIcon('find')}<input placeholder="Search models" aria-label="Search models" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="hf-options" autocomplete="off">
      <div class="hf-popup" hidden><div id="hf-options" role="listbox" aria-label="Matching repositories">${atlasModels.map(({owner},i) => `<div role="option" id="hf-option-${i}" data-match="${i}">${name(owner)}</div>`).join('')}</div>
      <div data-empty role="status" hidden>No matching models. Try “atlas”.</div></div></div>
      <button data-view="info">${atlasIcon('book')}Evaluation brief</button><b class="hf-avatar" aria-label="Billy">B</b></div></div>
    <div class="hf-band hf-top"><div class="hf-wrap">
      <div class="hf-line"><h2>${name(model.owner)}</h2>${picker}
      <button data-copy="ref" aria-label="Copy model reference" ${model.missing ? 'disabled' : ''}>${atlasIcon('copy')}</button></div>
      <div class="hf-tags"><span>${atlasIcon('task')}Text Classification</span><span>${atlasIcon('code')}Transformers</span><span>${atlasIcon('globe')}English</span><span>${atlasIcon('scale')}License: ${model.license}</span></div>
      <div class="hf-nav">${['Model card','Files and versions'].map((label,i) => `<button data-tab="${i}" aria-pressed="${!!i === !!flow.files}">${atlasIcon(i ? 'file' : 'book')}${label}</button>`).join('')}
      <button class="hf-cta" ${ux ? 'data-alternate' : 'data-use'} aria-expanded="${!!open && !model.missing}" ${model.missing ? 'disabled' : ''}>${atlasIcon('code')}${button}</button></div></div></div>
    <div class="hf-wrap">
      <div class="hf-feedback" role="status"></div>
      ${model.missing ? `<div class="hf-alert" role="alert">Couldn’t load ${model.ref}. Copying is paused.<button data-retry>Retry</button><button data-latest>Use ${model.versions[0].tag}</button></div>` : snippet}
      <div class="hf-grid">
        <div class="hf-content">${model.missing ? '<p>Choose a loaded revision to view its files and evaluation.</p>' : flow.files ? files : atlasResults(state,model)}</div>
        <div class="hf-side">
          <div class="hf-stats"><div>Downloads last month<b>${model.downloads}</b></div>
            <svg viewBox="0 0 145 46" aria-hidden="true"><polygon points="0,46 ${chart} 145,46" fill="#fff5cf"/><polyline points="${chart}" stroke="#e9a20c" fill="none" stroke-width="1.8"/></svg></div>
          <h4>${atlasIcon('tree')}${ux ? 'Compare repositories' : 'Related models'}</h4>
          ${atlasModels.map((_,i) => {
            const item = atlasSelection(state,i)
            return `<button data-repo="${i}" aria-label="${item.id}" aria-pressed="${step === i}">${name(item.owner)}
              ${ux ? `<small>${item.tag} · ${item.license}</small>` : ''}${step === i ? atlasIcon('tick') : ''}</button>`
          }).join('')}
          <div class="hf-reference" aria-live="polite"><span>Model reference</span><code>${model.missing ? 'Unavailable' : model.ref}</code>
          ${ux && !model.missing ? `<div class="hf-commit revision">${atlasIcon('tick')}Pinned commit · ${model.sha.slice(0,8)}</div>` : ''}</div>
          <h4>Model details</h4>
          <dl><dt>Architecture</dt><dd>DistilBERT</dd><dt>Parameters</dt><dd>34M</dd><dt>Format</dt><dd>Safetensors</dd></dl>
        </div>
      </div>
      <div class="hf-foot">Offline example · Fictional model IDs, commits and evaluation data</div>
    </div></div>`
}

function bindHub(scene, state, draw) {
  const root = scene.querySelector('.hf-hub')
  const find = selector => root.querySelector(selector)
  const { flow } = state
  const model = atlasSelection(state)
  const picker = find('[data-picker]')
  const releases = find('#hf-releases')
  const search = find('.hf-search input')
  const popup = find('.hf-search .hf-popup')
  const matches = [...root.querySelectorAll('[data-match]')]
  const feedback = find('.hf-feedback')
  const trigger = '.hf-cta'
  function redraw(selector, announcement = '') {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll: true})
    const bounds = target.getBoundingClientRect()
    if (bounds.top < 70 || bounds.bottom > innerHeight) target.scrollIntoView({block:'center'})
    if (announcement) scene.querySelector('.hf-feedback').textContent = announcement
  }
  function select(index, fromSearch = false) {
    state.step = index
    redraw(fromSearch ? '.hf-search input' : `[data-repo="${index}"]`)
  }
  function switchRelease(position) {
    flow.releases ??= {}
    flow.releases[state.step] = position
    const next = atlasSelection(state)
    redraw(next.missing ? '[data-retry]' : '[data-picker]', next.missing ? '' : next.ref)
  }
  function closeReleases() {
    picker.setAttribute('aria-expanded','false')
    releases.hidden = true
  }
  function showReleases() {
    closeSearch()
    releases.hidden = false
    picker.setAttribute('aria-expanded','true')
    releases.querySelector('[aria-pressed=true]').focus()
  }
  function closeSearch() {
    popup.hidden = true
    search.setAttribute('aria-expanded','false')
    search.removeAttribute('aria-activedescendant')
  }
  function filter(direction = 0) {
    closeReleases()
    const query = search.value.toLowerCase().trim()
    for (const item of matches) item.hidden = !item.textContent.includes(query)
    const visible = matches.filter(item => !item.hidden)
    const current = visible.findIndex(item => item.id === search.getAttribute('aria-activedescendant'))
    const active = visible[direction && current >= 0 ? (current + direction + visible.length) % visible.length : 0]
    for (const item of matches) item.setAttribute('aria-selected', String(item === active))
    find('[data-empty]').hidden = !!visible.length
    if (active) search.setAttribute('aria-activedescendant',active.id)
    else search.removeAttribute('aria-activedescendant')
    search.setAttribute('aria-expanded','true')
    popup.hidden = false
  }
  search.onclick = search.oninput = () => filter()
  search.onkeydown = event => {
    if (event.isComposing) return
    if (['ArrowUp','ArrowDown'].includes(event.key)) {
      event.preventDefault()
      filter(event.key === 'ArrowDown' ? 1 : -1)
    } else if (event.key === 'Enter' && !popup.hidden) {
      event.preventDefault()
      const option = find('[aria-selected=true]')
      if (option) select(Number(option.dataset.match),true)
    }
  }
  popup.onmousedown = event => event.preventDefault()
  root.onkeydown = event => {
    if (event.isComposing) return
    if (event.key === 'Tab') closeSearch()
    if (event.key === 'Escape') {
      if (!popup.hidden) closeSearch()
      else if (!releases.hidden) { closeReleases(); picker.focus() }
      else if (find('#hf-code')) find(trigger).click()
      else return
      event.preventDefault()
    }
    if (event.target === picker && ['ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault()
      showReleases()
    } else if (releases.contains(event.target) && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault()
      const choices = [...releases.querySelectorAll('button')]
      const index = choices.indexOf(event.target)
      const delta = event.key === 'ArrowDown' ? 1 : -1
      choices[event.key === 'Home' ? 0 : event.key === 'End' ? choices.length - 1 :
        (index + delta + choices.length) % choices.length].focus()
    }
  }
  function dismiss(event) {
    if (!find('.hf-picker').contains(event.target)) closeReleases()
    if (!find('.hf-search').contains(event.target)) closeSearch()
  }
  document.addEventListener('pointerdown',dismiss)
  document.addEventListener('focusin',dismiss)
  async function copy(button) {
    const isCode = button.dataset.copy === 'code'
    const value = isCode ? find('pre').textContent : model.ref
    const status = isCode ? find('.hf-code-status') : feedback
    status.textContent = 'Copying…'
    if (button.getAttribute('aria-busy') === 'true') return
    button.setAttribute('aria-busy','true')
    try {
      await navigator.clipboard.writeText(value)
      status.textContent = 'Copied ' + (isCode && !(state.ux || flow.pin) ? model.id + '@main' : model.ref)
    } catch {
      if (!root.isConnected) return
      status.textContent = 'Clipboard unavailable. Copy the selected text manually.'
      const area = document.createElement('textarea')
      area.readOnly = true
      area.setAttribute('aria-label','Text to copy')
      area.value = value
      area.rows = isCode ? 7 : 1
      status.append(area)
      area.focus()
      area.select()
    } finally {
      button.removeAttribute('aria-busy')
    }
  }
  root.onclick = event => {
    const el = event.target.closest('button,[data-match]')
    if (!el || el.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = el.dataset
    if ('repo' in d) select(Number(d.repo))
    if ('match' in d) select(Number(d.match),true)
    if ('picker' in d) releases.hidden ? showReleases() : closeReleases()
    if ('release' in d) switchRelease(Number(d.release))
    if ('latest' in d) switchRelease(0)
    if ('retry' in d) {
      flow.resolved ??= {}
      flow.resolved[state.step] = true
      switchRelease(1)
    }
    if ('tab' in d) {
      flow.files = !!Number(d.tab)
      redraw(`[data-tab="${d.tab}"]`)
    }
    if ('alternate' in d || 'use' in d) {
      if (state.ux) state.alternate = !state.alternate
      else flow.open = !flow.open
      redraw(trigger)
    }
    if ('copy' in d) copy(el)
  }
  root.onchange = event => {
    if (!event.target.matches('[data-pin]')) return
    flow.pin = event.target.checked
    redraw('[data-pin]')
  }
  return () => {
    document.removeEventListener('pointerdown',dismiss)
    document.removeEventListener('focusin',dismiss)
  }
}
