// Archive changes mailbox membership only. Stable IDs preserve order and unread flags.
const shMail = [
  {id:'NS-031',from:'North Studio',mark:'NS',time:'09:45',unread:true,subject:'March invoice',amount:'$1,240.00',
    service:'Editorial design',due:'Apr 12',body:'The spring lookbook is ready. I’ve included the design fee and the final round of revisions in one invoice.',name:'Mara'},
  {id:'PC-114',from:'Paper Club',mark:'PC',time:'08:12',unread:false,subject:'Print invoice',amount:'$380.00',
    service:'200 printed copies',due:'Apr 18',body:'We delivered the second run of the lookbook this morning. The paper upgrade is included in the total.',name:'Ari'},
]
function shQueue(f) {
  return shMail.filter(m=>(f.includeRead||m.unread)&&!f.history.some(h=>h.id===m.id))
}
function invoiceDesk(state,labels) {
  const {ux,flow:f} = state
  f.history ??= []
  const all = ux&&state.alternate
  const last = f.history.at(-1)
  const inbox = shQueue(f)
  const items = all?shMail:inbox
  const chosen = items.find(m=>m.id===(all?f.peek:f.current))||items[0]
  const archived = m=>f.history.some(h=>h.id===m.id)
  const name = id=>shMail.find(m=>m.id===id).from
  const restore = all?f.history.find(h=>h.id===chosen.id):last
  const filter = wide=>wide?'All invoices':'Unread only'
  const receipt = ux&&last?shMail.find(m=>m.id===last.id&&(m.unread||f.includeRead)):null
  const icon = '<svg width="30" height="23" viewBox="0 0 30 23" aria-hidden="true"><path fill="currentColor" d="M0 4h30L19 15H9l6-6H5zm4 8h7l-4 4H0zm5 5h8l-4 4H5z"/></svg>'
  return `<section class="work sh-mail" aria-label="Finance inbox">
    <div class="sh-sky">
      <div class="brandbar"><strong>${icon}Superhuman</strong><button data-view="info">Invoice guide</button></div>
      <div class="sh-intro"><span>Finance &nbsp; / &nbsp; billy@example.com</span>
        <h2>${all?'All mail':'Invoices'}</h2>
        <svg class="sh-flight" viewBox="0 0 408 170" fill="none" aria-hidden="true">
          <path d="M0 167C107 80 236 194 305 57C333 1 271 8 278 49C284 90 339 83 359 56" stroke="white" stroke-dasharray="5 7" opacity=".7"/>
          <path d="M312 32L393 9L362 72L350 44Z" fill="#fafafe"/><path d="M350 44L393 9L341 40L338 59Z" fill="#b7a5ec"/><path d="M350 44L338 59L354 53Z" fill="#7462bb"/>
        </svg>
      </div>
    </div>
    <div class="sh-body">
      <div class="sh-tools">
        ${all?`<strong>All mail · ${chosen.from}</strong>`:`<div role="group" aria-label="Invoice filter">
          ${[false,true].map(wide=>`<button data-filter="${Number(wide)}" aria-pressed="${!!f.includeRead===wide}">${filter(wide)}</button>`).join('')}
        </div>`}
        ${ux?`<button data-alternate>${all?labels.undo:labels.action}</button>`:''}
      </div>
      ${f.error?`<div class="sh-error" role="alert">${f.error} failed. Mail unchanged. Try again.</div>`:''}
      ${f.restored?`<div class="sh-result" role="status">${name(f.restored)} restored to Invoices · ${filter(f.includeRead)}</div>`:''}
      ${restore?`<div class="sh-undo ${ux?'decision-note':''}">
        <div role="status"><strong>${name(restore.id)} · Archived</strong>${ux?`<span>In All mail · Undo returns to Invoices / ${filter(restore.wide)}</span>`:''}</div>
        <button data-undo data-to="0" ${ux?'aria-keyshortcuts="Z"':''}>Undo archive</button>
      </div>`:''}
      <div class="sh-desk">
        <div class="sh-list"><div class="sh-label">${all?'All mail':filter(f.includeRead)} <b>${items.length}</b></div>
        ${items.map(m=>`<button data-mail="${m.id}" aria-pressed="${m===chosen}">
          <span><strong>${m.from}</strong><time>${m.time}</time></span>
          <span>${m.subject}</span><small>${archived(m)?'Archived · ':''}${m.unread?'Unread':'Read'} · ${m.id}</small></button>`).join('')||'<p>No invoices left</p>'}</div>
        <div class="sh-reader">
          ${chosen?`<div class="sh-row"><span class="sh-badge">${chosen.mark}</span><div><strong>${chosen.from}</strong><small>To Billy · ${chosen.time} · ${chosen.unread?'Unread':'Read'}</small></div>
          ${!all?`<button class="sh-main" data-archive data-to="1" aria-label="Archive" ${ux?'aria-keyshortcuts="E"':''}>Archive${ux?'<kbd>E</kbd>':''}</button>`:`<b>${archived(chosen)?'Archived':'Inbox'}</b>`}</div>
          <h3>${chosen.subject}</h3><p>Hi Billy,</p><p>${chosen.body}</p><p>Thanks,<br>${chosen.name}</p>
          <div class="sh-bill"><div class="sh-row"><div><small>Invoice · ${chosen.id}</small><strong>${chosen.amount}</strong></div>
          <button data-bill aria-controls="sh-invoice" aria-expanded="${f.open===chosen.id}">${f.open===chosen.id?'Hide invoice':'View invoice'}</button></div>
          <div id="sh-invoice" ${f.open===chosen.id?'':'hidden'}><span>${chosen.service}</span><b>Due ${chosen.due}</b></div></div>`
          :`<div class="sh-empty"><span>✓</span><h3>You’re caught up.</h3>
            ${receipt?`<p>${receipt.subject} · ${receipt.id} · ${receipt.time}</p><p>${receipt.amount} · ${receipt.unread?'Unread':'Read'} in All mail</p>`:'<p>Nothing else in this view.</p>'}</div>`}
        </div>
      </div>
      <div class="sh-footer"><span>${ux?'In this inbox · E archive · Z undo':'Finance · Local mailbox'}</span>
        <button data-fail aria-pressed="${!!f.fail}">${f.fail?'Cancel simulated failure':'Fail next sync'}</button></div>
    </div></section>`
}

function bindInvoiceDesk(scene,state,draw) {
  const root = scene.querySelector('.sh-mail')
  const f = state.flow
  const all = state.ux&&state.alternate
  const selected = root.querySelector('[data-mail][aria-pressed=true]')?.dataset.mail
  const show = selector=>{
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (!state.ux||e.isComposing||e.repeat||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey) return
    const target = {e:'[data-archive]',z:'[data-undo]',escape:all?'[data-alternate]':null}[e.key.toLowerCase()]
    if (!target) return
    e.preventDefault()
    root.querySelector(target)?.click()
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    f.error = f.restored = ''
    if ('fail' in d) {
      f.fail = !f.fail
      return show('[data-fail]')
    }
    if ('bill' in d) {
      f.open = f.open===selected?'':selected
      return show('[data-bill]')
    }
    if ('alternate' in d) {
      state.alternate = !all
      f.peek = f.history.at(-1)?.id||selected
      return show('[data-alternate]')
    }
    if ('mail' in d) {
      if (all) f.peek = d.mail
      else f.current = d.mail
      return show('[data-mail="'+d.mail+'"]')
    }
    if ('filter' in d) {
      f.includeRead = d.filter==='1'
      f.current = shQueue(f).find(m=>m.id===selected)?.id
      return show('[data-filter="'+d.filter+'"]')
    }
    if (f.fail) {
      f.fail = false
      f.error = 'undo' in d?'Undo':'Archive'
      return show('undo' in d?'[data-undo]':'[data-archive]')
    }
    if ('archive' in d) {
      f.history.push({id:selected,wide:!!f.includeRead})
      state.step = f.history.length
      f.current = shQueue(f)[0]?.id
      return show(f.current?'[data-mail][aria-pressed=true]':'[data-undo]')
    }
    if ('undo' in d) {
      const at = all?f.history.findIndex(h=>h.id===selected):f.history.length-1
      const [entry] = f.history.splice(at,1)
      state.step = f.history.length
      state.alternate = false
      f.current = f.restored = entry.id
      f.includeRead = entry.wide
      return show('[data-mail][aria-pressed=true]')
    }
  }
}
