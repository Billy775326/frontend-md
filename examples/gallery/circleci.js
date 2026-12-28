// Attempts and pins are local to a revision, even when the branch name is unchanged.
function ciGroup() {
  return {attempts:['failed'],selected:0,pin:false,hold:false}
}
function retryHistory(state,labels) {
  const {flow:f,ux} = state
  f.groups ??= {'20dc':ciGroup(),'4ca1':ciGroup()}
  f.commit ??= '20dc'
  const group = f.groups[f.commit]
  const {attempts,selected,pin,hold} = group
  const pending = attempts.at(-1)==='running'
  const pinned = ux&&pin
  const passed = attempts.filter(s=>s==='passed').length
  const failed = attempts.filter(s=>s==='failed').length
  const stamp = i=>'Attempt '+(i+1)+' '+attempts[i]
  function log(i,first) {
    const result = attempts[i]
    const line = {
      failed:'5000 ms   Timeout waiting for order summary\n          checkout.spec.ts:82',
      passed:'1230 ms   Order summary visible\n          Assertion passed',
      cancelled:'          Retry cancelled before assertion',
      running:'          Waiting for the test runner…',
    }[result]
    return `<div class="cc-log" data-log="${first?'pinned':'selected'}">
      <small>${first?'Pinned failure':'Selected log'}</small>
      <strong>${f.commit}${first?' · ':' / '}Attempt ${i+1}</strong>
      <pre>checkout.spec.ts\nrun ${f.commit}-${i+1}\n${line}</pre>
    </div>`
  }
  return `<section class="work cc-history">
    <div class="brandbar"><strong><svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="69 8" transform="rotate(-165 16 16)"/><circle cx="16" cy="16" r="5" fill="currentColor"/></svg>CircleCI</strong><button data-view="info">Test context</button></div>
    <div class="cc-main">
      <small>Atlas &nbsp; / &nbsp; Browser tests &nbsp; / &nbsp; main</small>
      <h2>Test history</h2>
      <div class="cc-row cc-commits">
        <div role="group" aria-label="Commit">${Object.keys(f.groups).map(id=>`<button data-commit="${id}" aria-pressed="${f.commit===id}">Commit ${id}</button>`).join('')}</div>
        <span>${failed} failed · ${passed} passed${pending?' · 1 running':''}</span>
      </div>
      <div class="cc-row cc-title"><h3>checkout.spec.ts</h3>
        ${ux?`<button data-alternate aria-pressed="${pin}">${pinned?labels.undo:labels.action}</button>`:''}
        <button class="cc-run" data-retry ${pending?'disabled':''}>${pending?'Running…':'Run again'}</button>
      </div>
      ${ux?`<div class="decision-note" role="status">${passed?
        'Mixed results on '+f.commit+'. A passing retry does not establish a code fix.':
        'Retries use commit '+f.commit+'. Each attempt keeps its own log.'}</div>`:''}
      <div class="cc-attempts" role="group" aria-label="Attempts for ${f.commit}">
        ${attempts.map((outcome,i)=>`<button data-attempt="${i}" aria-label="${i?'View attempt '+(i+1):'View first attempt'}" aria-pressed="${selected===i}" aria-describedby="cc-result-${i}">
          <span id="cc-result-${i}" class="cc-${outcome}">${stamp(i)}</span>
          <code>${f.commit}-${i+1}</code><span>${{failed:'5.00 s',passed:'1.23 s',running:'In progress',cancelled:'Stopped'}[outcome]}</span>
          <span>${selected===i?'Viewing':'View log'}</span>
        </button>`).join('')}
      </div>
      <div class="cc-lab">
        <div class="cc-row"><span>Local simulation</span>
          ${pending?`<button data-finish="cancelled">Cancel retry</button><button data-finish="failed">Finish failed</button><button data-finish="passed">Finish passed</button>`:
            `<button data-hold aria-pressed="${hold}">${hold?'Use immediate result':'Hold next retry'}</button>`}
        </div>
      </div>
    </div>
    <div class="cc-diagnostics">
      <div class="cc-row"><h3>Test output</h3><span role="status">${stamp(selected)}</span></div>
      ${ux&&selected!==0&&!pinned?`<div class="cc-evidence">
        <span>First failure · ${f.commit}-1</span><strong>Order summary timed out after 5.00 s</strong>
        <span>checkout.spec.ts:82</span>
      </div>`:''}
      <div class="cc-logs">${pinned?log(0,true):''}${!pinned||selected?log(selected,false):''}</div>
      ${pinned&&selected===0?`<p>Viewing the pinned failure for ${f.commit}.</p>`:''}
    </div>
  </section>`
}
function bindRetryHistory(scene,state,draw) {
  const root = scene.querySelector('.cc-history')
  const f = state.flow
  const group = f.groups[f.commit]
  function show(selector) {
    const current = f.groups[f.commit]
    state.step = current.attempts.length-1
    state.alternate = current.pin
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function select(index) {
    group.selected = index
    show('[data-attempt="'+index+'"]')
  }
  root.onkeydown = e=>{
    if (e.isComposing||e.altKey||e.metaKey||e.ctrlKey) return
    if (e.key==='Escape'&&state.ux&&group.pin) {
      e.preventDefault()
      return root.querySelector('[data-alternate]').click()
    }
    const i = Number(e.target.dataset.attempt)
    if (!Number.isInteger(i)) return
    const end = group.attempts.length-1
    const next = {Home:0,End:end,ArrowDown:Math.min(i+1,end),ArrowUp:Math.max(0,i-1)}[e.key]
    if (next===undefined) return
    e.preventDefault()
    select(next)
  }
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('commit' in d) {
      f.commit = d.commit
      return show('[data-commit="'+d.commit+'"]')
    }
    if ('attempt' in d) return select(Number(d.attempt))
    if ('alternate' in d) {group.pin = !group.pin;return show('[data-alternate]')}
    if ('hold' in d) {group.hold = !group.hold;return show('[data-hold]')}
    if ('retry' in d&&group.attempts.at(-1)!=='running') {
      group.attempts.push(group.hold?'running':'passed')
      group.hold = false
      return select(group.attempts.length-1)
    }
    if ('finish' in d&&group.attempts.at(-1)==='running') {
      const last = group.attempts.length-1
      group.attempts[last] = d.finish
      select(last)
    }
  }
}
