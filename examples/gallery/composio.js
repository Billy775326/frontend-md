function calendarConsent(state,labels) {
  const {flow:f,ux} = state
  f.account ??= 'demo@example.org'
  f.phase ??= 'review'
  const connected = f.phase==='linked'
  const waiting = f.phase==='unknown'
  const reviewing = f.phase==='review'
  const expanded = ux && state.alternate
  const status = {
    review:'Awaiting consent',cancel:'Disconnected',linked:'Connected',
    revoked:'Disconnected',unknown:'Status unknown',denied:'Disconnected',
  }[f.phase]
  const message = {
    review:'No access granted.',
    cancel:ux?'Studio cannot read '+f.account+'. No access granted.':'Authorization cancelled. No access granted.',
    linked:f.tested?'Test passed. One busy slot returned.':'Read-only connection verified.',
    revoked:'Provider access revoked. Test data cleared.',
    unknown:'Callback interrupted. Check the provider before retrying.',
    denied:'Provider confirmed that no access was granted.',
  }[f.phase]
  const effective = connected?'Busy slots only':waiting?'Unverified':'None'
  function pane(number,title,body) {
    return `<section class="cp-pane"><h3><span>${number}</span>${title}</h3>${body}</section>`
  }
  const destination = `<strong>Studio</strong><span>Scheduling assistant</span>
    <code>workspace / studio</code>`
  const account = `<strong>${f.account}</strong><span>Calendar · Sample account</span>
    ${reviewing?'<button data-switch>Switch account</button>':''}`
  const request = `<strong>Calendar availability</strong><pre>calendar.freebusy.read</pre>
    ${ux?`<button data-alternate aria-expanded="${expanded}">${expanded?labels.undo:labels.action}</button>
    ${expanded?`<div class="cp-breakdown"><b>Read requested</b> · Busy time slots only
      <span>Write not requested</span>
      <div class="cp-preview"><b>Preview if approved</b>
        <code>Busy · 13:00–14:00 UTC</code>
        <span>Event name and guests excluded</span>
      </div></div>`:''}`:''}`
  const result = `<div class="cp-result" role="status" data-phase="${f.phase}">
    <strong>${status}</strong><span>${message}</span>
    ${ux?`<div class="cp-access"><div>Read <b>${effective}</b></div><div>Write <b>None</b></div></div>`:''}
    ${connected&&f.tested?'<code>Busy · 09:00–09:30 UTC</code>':''}
    </div>`
  function actions() {
    if (waiting) return '<button data-verify class="cp-blue">Check provider status</button>'
    if (connected) return '<button data-test class="cp-blue">Test connection</button><button data-revoke>Revoke access</button>'
    if (reviewing) return '<button data-connect class="cp-blue">Connect calendar</button><button data-cancel>Cancel authorization</button>'
    return '<button data-connect class="cp-blue">Connect calendar</button><button data-review>Review access</button>'
  }
  return `<section class="work cp-consent">
    <div class="brandbar"><strong><svg height="28" width="28" viewBox="0 0 28 28" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="5" d="M25 8H9Q3 8 3 14T9 20H25M15 3V25"/></svg>Composio</strong><button data-view="info">Access details</button></div>
    <div class="cp-body">
      <small>Studio &nbsp; / &nbsp; Connections</small>
      <h2>Connect a calendar</h2>
      <div class="cp-grid">
        ${pane('01','Recipient',destination)}
        ${pane('02','Provider account',account)}
        ${pane('03','Requested scope',request)}
        ${pane('04','Current access',result)}
      </div>
      <div class="cp-footer"><span>Local simulation</span>${actions()}</div>
    </div>
    <dialog aria-labelledby="cp-title">
      <h3 id="cp-title">${connected?'Revoke calendar access?':'Allow busy-time access?'}</h3>
      <strong>${f.account}</strong>
      <p>${connected?'Studio will lose access to busy slots. The last test result will be removed.':'Studio’s scheduling assistant can read busy slots. It cannot see event titles or change your calendar.'}</p>
      ${ux&&!connected?'<div class="cp-preview"><b>Example response</b><span>Busy · 13:00–14:00 UTC</span></div>':''}
      ${connected?`<button data-back autofocus>Keep connection</button><button data-confirm-revoke>Confirm revocation</button>`:
      `<button data-back autofocus>Cancel</button><button data-allow class="cp-blue">Allow read access</button>
      <div class="cp-sim">Local simulation<button data-interrupt>Interrupt callback</button></div>`}
    </dialog>
  </section>`
}
function bindCalendarConsent(scene,state,draw) {
  const root = scene.querySelector('.cp-consent')
  const dialog = root.querySelector('dialog')
  const f = state.flow
  function show(selector) {
    if (dialog.open) dialog.close()
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function change(phase,selector) {
    f.phase = phase
    f.tested = false
    state.step = phase==='review'?0:1
    state.alternate = false
    show(selector)
  }
  dialog.oncancel = e=>{
    e.preventDefault()
    if (f.phase==='linked') dialog.close()
    else change('cancel','[data-connect]')
  }
  root.onkeydown = e=>{
    if (e.key==='Escape'&&!dialog.open&&state.ux&&state.alternate) {
      e.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return show('[data-alternate]')
    }
    if ('switch' in d) {
      f.account = f.account==='demo@example.org'?'ops@example.org':'demo@example.org'
      return change('review','[data-switch]')
    }
    if ('review' in d) return change('review','[data-connect]')
    if ('connect' in d||'revoke' in d) return dialog.showModal()
    if ('back' in d&&f.phase==='linked') return dialog.close()
    if ('back' in d||'cancel' in d) return change('cancel','[data-connect]')
    if ('interrupt' in d) return change('unknown','[data-verify]')
    if ('verify' in d) return change('denied','[data-connect]')
    if ('allow' in d) return change('linked','[data-test]')
    if ('confirmRevoke' in d) return change('revoked','[data-connect]')
    if ('test' in d) {
      f.tested = true
      show('[data-test]')
    }
  }
}
