// Fictional fixtures for a release-note exercise. No API calls or executable input.
const releaseFixtures = [
  {version:'v2.0',date:'January 12',title:'Text replies',sample:'"hello"',
    change:'The response body contains one JSON string. The shared client reads the top-level value.'},
  {version:'v2.1',date:'March 18',title:'Structured replies',sample:'{\n  "result": {\n    "text": "hello"\n  }\n}',
    change:'The response now groups output fields inside an object. Read the message at result.text.'},
]

function releaseEscape(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}

function releaseCheck(raw, adapted) {
  let body
  if (!raw.trim()) return {error:'Enter a JSON response or restore the sample.'}
  try { body = JSON.parse(raw) }
  catch { return {error:'Invalid JSON. Check the quotes and brackets, or restore the sample.'} }
  const type = body === null ? 'null' : Array.isArray(body) ? 'array' : typeof body
  const direct = type === 'string'
  const value = direct ? body : adapted ? body?.result?.text : undefined
  if (typeof value === 'string') return {value, direct}
  const expected = adapted ? 'Expected a string or a string at result.text.' : 'Expected a top-level string.'
  return {mismatch:'Received ' + type + '. ' + expected}
}

function releasePage(state,labels) {
  const {step,flow,ux,alternate} = state
  const release = releaseFixtures[step]
  flow.drafts ??= releaseFixtures.map(item=>item.sample)
  const open = ux && alternate
  const safe = releaseEscape(release.sample)
  const original = releaseCheck(release.sample, false)
  const file = 'reply-' + release.version + '.json'
  return `<div class="work xa-release">
    <div class="brandbar"><strong>xAI</strong><span>Developers / Changelog</span><button data-view="info">Migration notes</button></div>
    <div class="xa-hero">
      <div class="xa-orbit" aria-hidden="true"></div>
      <div class="xa-inner"><div class="xa-overline">API / Sample changelog</div><h2>Model releases</h2>
      <div class="xa-versions" role="group" aria-label="Release version">
        ${releaseFixtures.map((item,i)=>`<button data-version="${i}" aria-pressed="${i===step}" tabindex="${i===step?0:-1}">${item.version}</button>`).join('')}
      </div></div>
    </div>
    <div class="xa-inner xa-body">
      <div class="xa-copy" aria-live="polite">
        <div class="xa-overline">${release.date} · Stable · ${release.version}</div>
        <h3>${release.title}</h3>
        <p>${release.change}</p>
        ${ux ? `<div class="xa-impact"><strong>Original parser · Web + desktop</strong>
          <div class="xa-diff"><span>Expected</span><code>string</code>
          <span>${release.version} returns</span><code>${original.direct ? 'string' : 'object → result.text'}</code></div>
          <p>${original.direct ? 'Both clients can read the original sample.' : 'The original reader rejects this object. Test result.text before updating both clients.'}</p></div>` : ''}
      </div>
      <div class="xa-sample">
        <div class="xa-bar"><strong>${open ? 'Client check' : 'Response body'}</strong>
          <a download="${file}" href="data:application/json;charset=utf-8,${encodeURIComponent(release.sample)}">Save original</a></div>
        ${open ? '' : `<pre tabindex="0" aria-label="Published example">${safe}</pre>`}
        ${ux ? `<div class="xa-bar xa-control">
            <button data-alternate aria-expanded="${open}">${open ? labels.undo : labels.action}</button>
            <span>${open ? 'Local trial' : 'Web + desktop'}</span>
          </div>
          ${open ? `<div class="xa-check">
            <label for="xa-input">Trial response · ${release.version}</label>
            <textarea id="xa-input" rows="5" maxlength="4000" spellcheck="false" aria-describedby="xa-verdict"></textarea>
            <div class="xa-bar">
              <label class="xa-adapter"><input type="checkbox" ${flow.adapted?'checked':''}>Also accept result.text</label>
              <button data-restore>Restore sample</button>
            </div>
            <div id="xa-verdict" role="status" aria-atomic="true"></div>
          </div>` : ''}` : ''}
      </div>
    </div>
  </div>`
}

function bindRelease(scene,state,draw) {
  const {flow,step} = state
  const root = scene.querySelector('.xa-release')
  const get = selector=>root.querySelector(selector)
  const input = get('#xa-input')
  const adapter = get('.xa-adapter input')
  function check() {
    const verdict = get('#xa-verdict')
    const result = releaseCheck(input.value,flow.adapted)
    const reason = result.error || result.mismatch
    const label = result.error ? 'Check the sample' : result.mismatch ? 'Web and desktop cannot read this reply' :
      result.direct ? 'String accepted' : 'Read result.text'
    verdict.dataset.result = reason ? 'error' : 'ok'
    const title = document.createElement('strong')
    title.textContent = label
    const text = document.createElement('p')
    text.textContent = reason || 'Parsed message · ' + JSON.stringify(result.value)
    verdict.replaceChildren(title,text)
    input.setAttribute('aria-invalid',String(!!result.error))
    get('[data-restore]').disabled = input.value === releaseFixtures[step].sample
  }
  if (input) {
    input.value = flow.drafts[step]
    input.oninput = () => {
      flow.drafts[step] = input.value
      check()
    }
    adapter.onchange = () => {
      flow.adapted = adapter.checked
      check()
    }
    check()
  }
  function showVersion(index) {
    state.step = index
    draw()
    scene.querySelector('[data-version="'+index+'"]').focus()
  }
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    if ('version' in button.dataset) showVersion(Number(button.dataset.version))
    if ('alternate' in button.dataset) {
      state.alternate = !state.alternate
      draw()
      scene.querySelector('[data-alternate]').focus()
    }
    if ('restore' in button.dataset) {
      input.value = flow.drafts[step] = releaseFixtures[step].sample
      check()
      input.focus()
    }
  }
  root.onkeydown = event => {
    if (event.isComposing) return
    if (event.key === 'Escape' && input) {
      event.preventDefault()
      get('[data-alternate]').click()
    }
    if (!event.target.hasAttribute('data-version')) return
    const keys = {ArrowLeft:1-step,ArrowRight:1-step,Home:0,End:1}
    if (Object.hasOwn(keys,event.key)) {
      event.preventDefault()
      showVersion(keys[event.key])
    }
  }
}
