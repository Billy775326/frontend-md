function supportDesk(state,labels) {
  const f = state.flow
  f.id ??= 418
  f.cases ??= {
    418:{name:'Billy',question:'Has my parcel left yet?',time:'11:28',reply:'I will check with dispatch.',note:'Check tracking scan #114.',team:'Dispatch'},
    419:{name:'Mae',question:'Can I collect my order at the store?',time:'11:42',reply:'I will check the pickup window.',note:'Hold parcel #215 for collection.',team:'Store'},
  }
  const c = f.cases[f.id]
  const preview = state.ux&&state.alternate
  const toggle = state.ux?`<button data-alternate>${preview?labels.undo:labels.action}</button>`:''
  const internal = c.moved?`
    <h3>Transferred to ${c.team}</h3>
    <p role="status">Local transfer complete. No customer message sent.</p>
    <p>Private summary</p><blockquote data-text="note"></blockquote>
    <button data-reverse>Undo transfer</button>`:c.canceled?`
    <h3>Transfer canceled</h3>
    <p role="status" class="decision-note">Both drafts kept for case #${f.id}. Nothing sent.</p>
    <button data-review>Review transfer</button>`:state.ux&&c.review?`
    <h3>Transfer to ${c.team}?</h3>
    <p>Included · One customer message and this private note</p>
    <blockquote data-text="note"></blockquote>
    <p>Excluded · Unsent reply to ${c.name}</p>
    ${c.failed?'<p role="alert">Transfer failed. You still own this case.</p>':''}
    <div class="ic-actions">
      <button class="ic-primary" data-commit>${c.failed?'Retry transfer':'Confirm transfer'}</button>
      <button data-edit>Edit handoff</button>
      <button data-cancel>Cancel transfer</button>
    </div>`:`
    <h3>Internal handoff</h3>
    <p>Recipient · Support team only</p>
    <div class="ic-actions" role="group" aria-label="Receiving team">
      ${['Dispatch','Store'].map(team=>`<button data-team="${team}" aria-pressed="${team===c.team}">${team}</button>`).join('')}
    </div>
    <label>Internal summary<textarea data-draft="note" maxlength="600" aria-describedby="ic-validation"></textarea></label>
    <p id="ic-validation" role="status"></p>
    ${c.failed?'<p role="alert">Transfer failed. Your note is still private.</p>':''}
    <div class="ic-actions">
      <button class="ic-primary" data-submit>${state.ux?'Check handoff':c.failed?'Retry transfer':'Transfer case'}</button>
      <button data-cancel>Cancel transfer</button>
    </div>`
  return `<section class="work ic-inbox">
    <div class="brandbar"><strong>Intercom</strong><button data-view="info">Case details</button></div>
    <div class="ic-desk">
      <div class="ic-top">
        <h2>Case #${f.id} · Delivery</h2>
        ${preview?'':`<div class="ic-actions" role="group" aria-label="Shipping inbox">
          ${Object.entries(f.cases).map(([id,item])=>`<button data-case="${id}" aria-pressed="${Number(id)===f.id}">#${id} · ${item.name}</button>`).join('')}
        </div>`}
      </div>
      ${preview?`
        <section class="ic-preview">
          <h3>Customer preview</h3><p>To ${c.name} · Unsent</p>
          <blockquote data-text="reply"></blockquote>
          ${toggle}
        </section>`:`
        <div class="ic-pair">
          <section class="ic-thread">
            <h3>Conversation with ${c.name}</h3>
            <div class="ic-chat">
              <b>${c.name} · ${c.time}</b>
              <p>${c.question}</p>
            </div>
            <label>Unsent reply to ${c.name}<textarea data-draft="reply" maxlength="600"></textarea></label>
            <p>Only this draft is intended for the customer.</p>
            ${toggle}
          </section>
          <section class="ic-handoff">${internal}</section>
        </div>
        <div class="ic-foot"><span>Local exercise · No messages sent</span>
          ${c.moved||c.canceled?'':`<button data-fail aria-pressed="${!!c.fail}">${c.fail?'Allow next transfer':'Fail next transfer'}</button>`}
        </div>`}
    </div>
  </section>`
}

function bindSupportDesk(scene,state,draw) {
  const f = state.flow
  const c = f.cases[f.id]
  const root = scene.querySelector('.ic-inbox')
  const el = css=>root.querySelector(css)
  function validate() {
    if (!el('[data-submit]')) return
    const ready = !!c.note.trim()
    el('[data-draft=note]').setAttribute('aria-invalid',String(!ready))
    el('[data-submit]').disabled = !ready
    el('#ic-validation').textContent = ready?'To '+c.team+' · Includes the customer question. Excludes the unsent reply.':'Add a summary for '+c.team+'.'
  }
  for (const field of root.querySelectorAll('[data-draft]')) {
    const key = field.dataset.draft
    field.value = c[key]
    field.oninput = ()=>{
      c[key] = field.value
      if (key==='note') {
        c.review = false
        validate()
      }
    }
  }
  validate()
  const output = el('[data-text]')
  if (output) {
    const text = c[output.dataset.text]
    output.textContent = text.trim()?text:'No reply drafted.'
  }
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.key!=='Escape'||e.isComposing) return
    const target = state.ux&&state.alternate?el('[data-alternate]'):el('[data-edit]')
    if (target) {
      e.preventDefault()
      target.click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('case' in d) {
      f.id = Number(d.case)
      return render('[data-case="'+f.id+'"]')
    }
    if ('fail' in d) {
      c.fail = !c.fail
      return render('[data-fail]')
    }
    if ('team' in d) {
      c.team = d.team
      c.review = c.failed = false
      return render('[data-team="'+c.team+'"]')
    }
    if ('cancel' in d) {
      c.canceled = true
      c.failed = c.review = c.fail = false
      return render('[data-review]')
    }
    if ('edit' in d||'review' in d||'reverse' in d) {
      c.review = c.canceled = c.moved = c.failed = false
      return render('[data-draft=note]')
    }
    if ('submit' in d&&state.ux) {
      c.review = true
      return render('[data-commit]')
    }
    if ('submit' in d||'commit' in d) {
      if (c.fail) {
        c.fail = false
        c.failed = true
        return render(state.ux?'[data-commit]':'[data-submit]')
      }
      c.moved = true
      c.review = c.failed = false
      return render('[data-reverse]')
    }
  }
}
