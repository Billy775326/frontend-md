function weekendLetter(state,labels) {
  const {flow:f,ux,alternate,step} = state
  f.title ??= 'A new walking route'
  f.revision ??= 1
  f.delivery ??= 'instant'
  const audit = ux && alternate
  const test = f.test
  const older = test && test.revision!==f.revision
  const delivery = step?'Preview sent to editor':test?.pending?'Awaiting editor receipt':test?'Test failed':'Ready for a test'
  return `<section class="work journal-letter">
    <div class="brandbar"><strong>Ghost</strong><span>Newsletters / Drafts</span><button data-view="info">Publication</button></div>
    <div class="letter-mast"><div><span>Field notes　 /　 Issue 24</span><h2>Weekend dispatch</h2></div>
      <button data-edit aria-haspopup="dialog">Edit headline</button>
    </div>
    <div class="letter-paper">
      <div class="letter-copy">
        <strong>Draft · Revision ${f.revision}</strong>
        <h3 data-headline></h3>
        <p>The river path is open again, just in time for spring. From the old footbridge, follow the water east until the roofs give way to reeds.</p>
        <p>Allow an hour for the loop. The little ferry runs until dusk.</p>
      </div>
      <svg viewBox="0 0 580 370" role="img" aria-label="Illustrated walking loop from a footbridge to a ferry">
        <rect width="580" height="370" fill="#c8e1c8"/>
        <path fill="#f9efce" d="M0 52L238 0H580V220L320 148 0 322Z"/>
        <path fill="#97bf91" d="M0 0H227L185 97 70 100 0 130ZM320 370L295 299 417 225 580 295V370Z"/>
        <g fill="none" stroke="#fff" stroke-width="6">
          <path d="M-20 70L290 180 405 390M100 -40L35 391M0 280L228 257 324 348 600 287M150 390L193 166 328 91 570 49"/>
          <path d="M-12 23L236 83 499 -20M180 -14L387 415M431 -5L591 184"/>
        </g>
        <path fill="none" stroke="#678ed1" stroke-width="60" d="M-40 172C132 71 180 330 336 210S522 106 621 170"/>
        <path d="M109 197C145 233 219 305 312 280S410 163 487 177L498 97Q431 64 309 151T146 109Z" fill="none" stroke="#14223a" stroke-width="6" stroke-dasharray="10 6"/>
        <path d="M109 197L146 109" stroke="#172137" stroke-width="14"/>
        <g stroke="#14223a" stroke-width="4" fill="#d1ff19"><circle cx="109" cy="197" r="10"/><circle cx="487" cy="177" r="10"/></g>
        <g font-size="22" font-weight="700" fill="#0f172a"><text x="37" y="244">Footbridge</text><text x="451" y="221">Ferry</text></g>
      </svg>
    </div>
    <div class="letter-delivery">
      <div class="letter-test">
        <div><span>Test recipient</span><strong>editor@example.com</strong></div>
        <div><span>Newsletter audience</span><strong>1,208 subscribers</strong></div>
        <div class="letter-actions">
          ${test?.pending?'<button data-send disabled>Sending test…</button><button data-confirm>Check receipt</button>':
            step?'<button data-reset>Reset test</button>':`<button data-send>${test?'Retry test':'Send test'}</button>`}
          ${ux?`<button data-alternate aria-expanded="${audit}">${audit?labels.undo:labels.action}</button>`:''}
        </div>
      </div>
      <div class="letter-status" role="status">
        <strong>${delivery}${test?' · Revision '+test.revision:''}</strong>
        <span>Full delivery pending</span>
      </div>
      ${test&&!step&&!test.pending?'<p role="alert">The editor received nothing. Retry with the current draft.</p>':''}
      ${older?'<p class="letter-changed">Draft changed. This test does not cover the current headline.</p>':''}
      ${ux?`<div class="decision-note">
        ${audit?`<section aria-label="Recipient audit">
          <h3>Recipient audit</h3>
          <div><span>Editor · Test only</span><strong>${test?.pending?'Pending':step?'1 of 1':'0 of 1'}</strong></div>
          <div><span>Subscribers · Not sent</span><strong>0 of 1,208</strong></div>
          ${test?'<p>Tested headline · <b data-tested></b></p>':''}
        </section>`:''}
        <button data-options aria-expanded="${!!f.options}">${f.options?'Hide simulation':'Delivery simulation'}</button>
        ${f.options?`<fieldset ${test?.pending||step?'disabled':''}>
          <legend>Next test response</legend>
          ${[['instant','Immediate'],['delay','Wait for receipt'],['fail','Fail once']].map(([id,label])=>
            `<label><input type="radio" name="delivery" value="${id}" ${f.delivery===id?'checked':''}>${label}</label>`).join('')}
        </fieldset>`:''}
      </div>`:''}
      <small>Local preview only. No email leaves this page.</small>
    </div>
    <dialog aria-labelledby="letter-title">
      <h3 id="letter-title">Edit headline</h3>
      <label for="letter-subject">Newsletter headline</label>
      <input id="letter-subject" type="text" maxlength="120" aria-describedby="letter-error" autofocus>
      <p role="alert" id="letter-error"></p>
      <div class="letter-actions"><button data-cancel>Cancel</button><button data-save>Save headline</button></div>
    </dialog>
  </section>`
}

function bindWeekendLetter(scene,state,draw) {
  const root = scene.querySelector('.journal-letter')
  const f = state.flow
  const editor = root.querySelector('dialog')
  const input = editor.querySelector('input')
  root.querySelector('[data-headline]').textContent = f.title
  const tested = root.querySelector('[data-tested]')
  if (tested) tested.textContent = f.test.title
  function refresh(target) {
    draw()
    scene.querySelector(target).focus()
  }
  root.onchange = event=>{
    if (event.target.name==='delivery') f.delivery = event.target.value
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('edit' in d) {
      button.focus({preventScroll:true})
      input.value = f.title
      input.removeAttribute('aria-invalid')
      editor.querySelector('[role=alert]').textContent = ''
      return editor.showModal()
    }
    if ('cancel' in d) return editor.close()
    if ('save' in d) {
      const value = input.value.trim()
      if (!value) {
        editor.querySelector('[role=alert]').textContent = 'Enter a headline before saving.'
        input.setAttribute('aria-invalid','true')
        return input.focus()
      }
      if (value!==f.title) {
        f.title = value
        f.revision++
      }
      return refresh('[data-edit]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('options' in d) {
      f.options = !f.options
      return refresh('[data-options]')
    }
    if ('send' in d) {
      if (state.step || f.test?.pending) return
      const reply = state.ux?f.delivery:'instant'
      f.test = {title:f.title,revision:f.revision,pending:reply==='delay'}
      f.delivery = 'instant'
      state.step = Number(reply==='instant')
    }
    if ('confirm' in d && f.test?.pending) {
      f.test.pending = false
      state.step = 1
    }
    if ('reset' in d) {
      state.step = 0
      delete f.test
    }
    refresh(f.test?.pending?'[data-confirm]':state.step?'[data-reset]':'[data-send]')
  }
  input.onkeydown = event=>{
    if (event.key!=='Enter' || event.isComposing || event.keyCode===229) return
    // Do not activate the edit button that receives focus after the save.
    event.preventDefault()
    editor.querySelector('[data-save]').click()
  }
}
