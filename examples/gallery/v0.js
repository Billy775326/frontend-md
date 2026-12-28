function revisionText(text) {
  return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}

function revisionArtwork(warm, key) {
  const colors = warm ? ['#f29a61','#fce6b4','#fff3b1','#cf7652','#ac4e36','#702f29','#341e22']
    : ['#8eb7d1','#f9ead4','#fff5d9','#8ca7b7','#517593','#274769','#132b46']
  const ridges = [
    'M0 255 L84 212 120 216 227 117 260 146 298 121 420 221 506 178 568 224 661 114 703 140 798 83 900 138',
    'M0 198 L89 138 130 174 145 155 286 254 353 214 437 247 501 227 636 265 738 203 870 251 900 234',
    'M0 247 Q115 201 281 283 T575 278 L747 219 872 179 900 175',
    'M0 274 Q90 267 208 310 Q479 382 703 284 Q839 227 900 233',
  ]
  return `<svg viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="horizon-${key}" x2="0" y2="1"><stop stop-color="${colors[0]}"/><stop offset=".7" stop-color="${colors[1]}"/></linearGradient></defs>
    <path fill="url(#horizon-${key})" d="M0 0h900v420H0z"/>
    <circle cx="${warm ? 320 : 590}" cy="120" r="66" fill="${colors[2]}"/>
    ${ridges.map((d,i)=>`<path fill="${colors[i+3]}" d="${d} V420 H0Z"/>`).join('')}
    <path fill="#ffffff4a" d="M500 349 C790 335 440 366 400 420 H461 Q524 370 626 356 Q658 342 500 349"/>
  </svg>`
}

function revisionPage(state, labels) {
  const { flow, ux, alternate } = state
  flow.versions ??= [
    { title:'Terra', warm:true },
    { title:'Blue horizon', warm:false },
    { title:'Blue horizon', warm:false, failed:true },
  ]
  flow.active ??= 2
  flow.draft ??= 'Beyond the ridge'
  flow.open ??= {}
  const active = flow.versions[flow.active - 1]
  const searching = ux && alternate
  const restored = active.origin === 1
  const target = restored ? 2 : 1
  const preview = (item, number, key, label) => `
    <section class="vr-preview" aria-label="${label} v${number}">
      <div class="vr-caption"><strong>${label} · v${number}</strong><span>${item.warm?'Terra':'Horizon'}</span></div>
      <div class="vr-site">
        <div class="vr-site-bar">Range Journal <span>Field guide / 07</span></div>
        <div class="vr-cover">${revisionArtwork(item.warm, key)}
          <div class="vr-type"><span>HIGH COUNTRY</span><strong>${revisionText(item.title)}</strong></div>
        </div>
        <details data-guide="${key}" ${flow.open[key] ? 'open' : ''}>
          <summary>${item.menu ? 'Routes & access' : 'View trail notes'}</summary>
          <p>${item.warm ? 'Mesa walk · 6 km · Sunrise' : 'North pass · 9 km · Morning'}${item.menu ? ' · Start at the east gate.' : ''}</p>
        </details>
      </div>
    </section>`
  const history = flow.versions.map((item,index) => {
    const id = index + 1
    const current = flow.active === id
    const failed = item.failed
    const name = failed ? 'Build failed' : item.origin ? 'Copy of v' + item.origin : revisionText(item.title)
    return `<li ${current ? 'aria-current="true"' : ''}>
      <div class="vr-head"><span>v${id}</span><strong>${name}</strong>
        ${current ? '<span>Active</span>' : failed || id < 3 ? '' : `<button data-open="${id}">Open v${id}</button>`}
      </div>
      ${failed ? `<p>${revisionText(item.title)} · The route menu could not load routes.json.</p>
        ${ux && !item.retried ? `<button data-retry="${id}">Retry v${id} with local routes</button>` : ''}
        ${item.retried ? `<p>Recovered in v${item.retried}</p>` : ''}` : ''}
    </li>`
  }).reverse().join('')
  return `<div class="work vr-app">
    <div class="brandbar"><strong>v0</strong><span>Projects / Horizon</span><button data-view="info">Revision notes</button></div>
    <div class="vr-main">
      <div class="vr-title"><h2>Landing page revisions</h2><span>Local preview</span></div>
      <div class="vr-grid">
        <div class="vr-compose">
          <div class="vr-prompt">
            <label for="vr-copy">New cover headline</label>
            <textarea rows="2" maxlength="80" id="vr-copy" aria-describedby="vr-error" placeholder="Write the new headline…">${revisionText(flow.draft)}</textarea>
            <div id="vr-error" role="alert"></div>
            <label class="vr-option"><input type="checkbox" ${flow.remote ? 'checked' : ''}>Import route menu</label>
            <button data-build>Build preview</button>
          </div>
          <h3>Version history</h3>
          <ol class="vr-history" reversed>${history}</ol>
        </div>
        <div class="vr-display">
          <div class="vr-tools">
            ${ux ? `<button data-alternate aria-expanded="${searching}">${searching ? labels.undo : restored ? 'Compare with v2' : labels.action}</button>` : ''}
            <button data-restore>${active.origin === 1 || flow.active === 1 ? 'Return to v2' : 'Restore v1'}</button>
            ${flow.active !== 2 && active.origin !== 1 && flow.active !== 1 ? '<button data-return>Return to v2</button>' : ''}
          </div>
          <div class="vr-status" role="status" tabindex="-1">${flow.message || 'Showing the last working preview · v2'}</div>
          <div class="vr-previews ${searching ? 'vr-pair' : ''}">
            ${preview(active,flow.active,'active','Active preview')}
            ${searching ? preview(flow.versions[target-1],target,'target',target === 1 ? 'Restore target' : 'Approved preview') : ''}
          </div>
          ${ux ? `<div class="decision-note vr-note">${active.origin === 1
            ? 'Restored as a copy. The approved v2 and failed v3 remain in history.'
            : 'Restore creates a copy. Your headline draft and later versions stay available.'}</div>` : ''}
        </div>
      </div>
    </div>
  </div>`
}

function bindRevisions(scene,state,draw) {
  const {flow} = state
  const root = scene.querySelector('.vr-app')
  const get = selector => root.querySelector(selector)
  const input = get('#vr-copy')
  const menu = get('.vr-option input')
  const validate = () => {
    const empty = !input.value.trim()
    get('[data-build]').disabled = empty || Boolean(flow.pending)
    get('#vr-error').textContent = empty ? 'Enter a headline to build a preview.' : ''
    input.setAttribute('aria-invalid',String(empty))
  }
  input.oninput = () => {flow.draft = input.value; validate()}
  menu.onchange = () => {flow.remote = menu.checked}
  validate()
  const saveNotes = () => {
    for (const note of root.querySelectorAll('details')) flow.open[note.dataset.guide] = note.open
  }
  const repaint = selector => {
    draw()
    scene.querySelector(selector).focus()
  }
  const switchTo = (id,message, focus = '.vr-status') => {
    flow.active = id
    flow.message = message
    state.step = Number(id !== 2)
    state.alternate = state.ux && flow.versions[id - 1].origin === 1
    flow.open = {}
    switching = true
    repaint(focus)
  }
  function build(button) {
    const retry = Number(button.dataset.retry)
    if (flow.pending) return
    const source = flow.versions[(retry || flow.active) - 1]
    const item = retry
      ? {title:source.title, warm:source.warm, menu:true}
      : {title:flow.draft.trim(), warm:source.warm, menu:source.menu, failed:Boolean(flow.remote)}
    flow.pending = true
    button.dataset.idle = button.textContent
    button.textContent = retry ? 'Retrying…' : 'Building…'
    for (const button of root.querySelectorAll('button:not([data-view])')) button.disabled = true
    get('.vr-status').textContent = 'Building a local preview…'
    timer = setTimeout(() => {
      flow.pending = false
      // A pending build must not take the cursor from the next draft.
      const editing = document.activeElement === input
      const selection = [input.selectionStart, input.selectionEnd, input.selectionDirection]
      const focus = editing ? '#vr-copy' : document.activeElement === menu ? '.vr-option input' : '.vr-status'
      const id = flow.versions.push(item)
      if (item.failed) {
        flow.message = 'v' + id + ' failed · Still showing v' + flow.active
        repaint(focus)
      } else {
        if (retry) source.retried = id
        switchTo(id, 'v' + id + ' ready' + (retry ? ' · Recovered from v' + retry : ''), focus)
      }
      if (editing) scene.querySelector('#vr-copy').setSelectionRange(...selection)
    }, 650)
  }
  let timer
  let switching = false
  function interrupt() {
    clearTimeout(timer)
    if (!flow.pending) return
    flow.pending = false
    flow.message = 'Build interrupted · Review the draft and try again.'
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button) return
    const data = button.dataset
    if ('view' in data) {
      if (flow.pending) {
        interrupt()
        get('.vr-status').textContent = flow.message
        for (const control of root.querySelectorAll('button')) control.disabled = false
        const busy = get('[data-idle]')
        busy.textContent = busy.dataset.idle
        delete busy.dataset.idle
        validate()
      }
      saveNotes()
      return
    }
    event.stopPropagation()
    if ('alternate' in data) {
      state.alternate = !state.alternate
      repaint('[data-alternate]')
    } else if ('build' in data || 'retry' in data) {
      build(button)
    } else if ('open' in data) {
      switchTo(Number(data.open),'Opened v' + data.open)
    } else if ('return' in data || flow.versions[flow.active - 1].origin === 1 || flow.active === 1) {
      switchTo(2,'Back to the approved preview · v2')
    } else if ('restore' in data) {
      const id = flow.versions.push({...flow.versions[0],origin:1})
      switchTo(id,'v1 restored as v' + id + ' · v2 retained')
    }
  }
  root.onkeydown = event => {
    if (event.key !== 'Escape' || event.isComposing || flow.pending) return
    const note = event.target.closest('details[open]')
    if (note) {
      event.preventDefault()
      note.open = false
      note.querySelector('summary').focus()
    } else if (state.ux && state.alternate) {
      event.preventDefault()
      get('[data-alternate]').click()
    }
  }
  return () => {
    interrupt()
    if (!switching) saveNotes()
  }
}
