function apiManual(state,labels) {
  const f = state.flow
  f.raw ??= '25'
  f.limit ??= 25
  return `<section class="work mi-doc">
    <div class="mi-banner">
      <div class="brandbar"><strong><i aria-hidden="true"></i> Mintlify</strong><button data-view="info">Request fields</button></div>
      <div class="mi-lead"><span>API reference / Files</span><h2>List documents</h2></div>
      <svg viewBox="0 0 720 180" aria-hidden="true">
        <path fill="#fff" opacity=".5" d="M0 180Q0 145 95 145Q125 98 203 125Q280 24 370 89Q420 84 449 133Q560 120 609 180"/>
        <path fill="#fff" opacity=".7" d="M122 180Q205 134 298 149Q369 85 446 112Q489 4 618 59Q673 41 720 72V180"/>
      </svg>
    </div>
    <div class="mi-layout">
      <section class="mi-params">
        <div class="mi-endpoint"><b>GET</b> /documents</div>
        <h3>Query parameters</h3>
        <label for="mi-limit">limit <small>integer</small></label>
        <p id="mi-help">Maximum records per page. Enter 1–50. Default 25.</p>
        <input id="mi-limit" type="text" inputmode="numeric" autocomplete="off" maxlength="8" aria-describedby="mi-help mi-feedback">
        <p id="mi-feedback" role="status"></p>
        ${state.ux?`<button data-alternate aria-pressed="${!!state.alternate}">${state.alternate?labels.undo:labels.action}</button>`:''}
      </section>
      <section class="mi-examples">
        <div class="mi-code">
          <div class="mi-top">
            <div role="group" aria-label="Example language">
              ${['JavaScript','Python'].map((name,i)=>`<button data-language="${i}" aria-pressed="${i===state.step}">${name}</button>`).join('')}
            </div>
            <button data-copy>Copy code</button>
          </div>
          <span data-version></span>
          <pre tabindex="0" aria-label="Generated example"></pre>
          <div data-copied role="status"></div>
        </div>
        ${state.ux?`<div class="mi-compare">
          <h3>Compare requests</h3>
          <div class="mi-mapping"><span>JavaScript</span><code></code></div>
          <div class="mi-mapping"><span>Python</span><code></code></div>
          <p class="decision-note"></p>
        </div>`:''}
      </section>
      <section class="mi-response">
        <h3>Response</h3>
        <p>Local collection · 50 files</p>
        <button data-run>Run example</button>
        <p role="status" data-result></p>
        <pre tabindex="0" aria-label="Local response" hidden></pre>
      </section>
    </div>
  </section>`
}

function bindApiManual(scene,state,draw) {
  const root = scene.querySelector('.mi-doc')
  const {flow:f,ux} = state
  const el = css=>root.querySelector(css)
  const field = el('input')
  const copy = el('[data-copy]')
  const sample = el('.mi-code pre')
  const status = el('[data-copied]')
  const response = el('.mi-response pre')
  let revision = 0
  field.value = f.raw
  function paint() {
    revision++
    status.textContent = ''
    const valid = /^(?:[1-9]|[1-4][0-9]|50)$/.test(f.raw)
    if (valid) f.limit = Number(f.raw)
    const n = f.limit
    field.setAttribute('aria-invalid',String(!valid))
    el('#mi-feedback').textContent = valid?n+(n===1?' document':' documents'):'Use a whole number from 1 to 50 without leading zeros.'
    const snippets = ['await api.list({ limit: '+n+' })','client.list(limit='+n+')']
    sample.textContent = snippets[state.step]
    el('[data-version]').textContent = (valid?'Current example':'Last valid example')+' · limit '+n
    el('[data-run]').disabled = copy.disabled = !valid
    if (ux) {
      const mappings = root.querySelectorAll('.mi-mapping code')
      mappings[0].textContent = 'limit: '+n
      mappings[1].textContent = 'limit='+n
      el('.decision-note').textContent = valid?'Both use GET /documents?limit='+n:'Last valid limit shown. Correct the field before running.'
    }
    const stale = !valid||n!==f.result
    response.hidden = f.result==null
    el('[data-result]').textContent = f.result==null?'No request run yet.':
      (stale?'Previous response':'200 OK')+' · limit '+f.result+(ux&&stale?' · Run again after editing.':'')
    if (f.result!=null) {
      const rows = Array.from({length:f.result},(_,i)=>({id:i+1,title:'Note '+String(i+1).padStart(2,'0')}))
      response.textContent = JSON.stringify({count:rows.length,documents:rows},null,2)
    }
  }
  field.oninput = ()=>{
    f.raw = field.value
    if (ux&&state.alternate) {
      state.alternate = false
      el('[data-alternate]').textContent = 'Limit to 10'
      el('[data-alternate]').setAttribute('aria-pressed','false')
    }
    paint()
  }
  function render(selector) {
    draw()
    scene.querySelector(selector).focus()
  }
  async function copyExample() {
    const request = ++revision
    copy.disabled = true
    status.textContent = 'Copying…'
    try {
      await navigator.clipboard.writeText(sample.textContent)
      if (request===revision) status.textContent = 'Code copied.'
    } catch {
      if (request!==revision) return
      status.textContent = 'Clipboard unavailable. Copy the selected text manually.'
      const range = document.createRange()
      range.selectNodeContents(sample)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
    } finally {
      if (request===revision) copy.disabled = false
    }
  }
  root.onkeydown = event=>{
    if (!event.target.hasAttribute('data-language')||!['ArrowLeft','ArrowRight'].includes(event.key)) return
    event.preventDefault()
    el('[data-language="'+(1-state.step)+'"]').click()
  }
  root.onclick = event=>{
    const control = event.target.closest('button')
    if (!control||control.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = control.dataset
    if ('language' in d) {
      state.step = Number(d.language)
      return render('[data-language="'+state.step+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      f.raw = state.alternate?'10':'25'
      return render('[data-alternate]')
    }
    if ('run' in d) {
      f.result = f.limit
      paint()
      response.scrollTop = 0
    }
    if ('copy' in d) copyExample()
  }
  paint()
  return ()=>{revision++}
}
