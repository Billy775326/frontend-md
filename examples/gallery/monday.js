function releaseBoard(state,labels) {
  const {flow:f,ux} = state
  f.rows ??= [
    {name:'Preview',owner:'Anya',saved:0,due:'May 05'},
    {name:'Copy',owner:'Sam',saved:1,due:'May 06'},
  ]
  const statuses = ['Pending','In review','Blocked','Ready']
  function row(item,i) {
    const value = item.draft??item.saved
    const open = f.open===i
    const saving = item.until!=null
    const failure = i===0&&item.failed
    const message = failure?'Save failed · Preview unchanged':
      saving?'Saving '+item.name+'…':item.draft!=null?item.name+' · '+statuses[value]+' · Unsaved':
      item.undo!=null?'Saved · '+statuses[item.saved]:'No pending changes'
    return `<section class="mo-item" data-item="${i}" aria-label="${item.name}">
      <div class="mo-info">
        <div><h3>${item.name}</h3><span>${item.due}</span></div>
        <div class="mo-owner"><b aria-hidden="true">${item.owner[0]}</b>${item.owner}</div>
        <div class="mo-cell">
          <button data-picker="${i}" data-color="${value}" aria-expanded="${open}" aria-label="${item.name} status · ${statuses[value]}" ${saving||failure?'disabled':''}>${statuses[value]}</button>
          ${open?`<div class="mo-menu" role="group" aria-label="Choose ${item.name} status">
            ${statuses.map((name,j)=>`<button data-option="${j}" aria-label="${name}" data-color="${j}" aria-pressed="${value===j}">${name}</button>`).join('')}
            <button data-close>Close options</button>
          </div>`:''}
        </div>
        <div class="mo-save">
          <span tabindex="-1" data-feedback role="${failure?'alert':'status'}">${message}</span>
          ${ux&&item.draft!=null?`<small>Last saved · ${statuses[item.saved]}</small>`:''}
          ${ux&&failure&&item.rejected!=null?`<small>${item.owner} · Retry ${statuses[item.rejected]}</small>`:''}
        </div>
      </div>
      <div class="mo-actions">
        ${saving?`<button disabled>Saving…</button>`:failure?'':item.draft!=null?`
          <button data-save class="mo-main">Save ${item.name}</button><button data-discard>Discard change</button>`:
          `${i===0&&value!==3?'<button class="mo-main" data-ready>Mark ready</button>':''}
           ${item.undo!=null?'<button data-undo>Undo '+item.name+'</button>':''}`}
        ${ux&&i===0?`<button data-alternate>${failure?labels.undo:labels.action}</button>`:''}
        ${!ux&&failure?'<button data-retry>Retry editing</button>':''}
      </div>
    </section>`
  }
  return `<section class="work mo-board">
    <div class="brandbar"><strong><i aria-hidden="true"></i>monday.com</strong><button data-view="info">Release notes</button></div>
    <div class="mo-content">
      <div class="mo-lead"><div><span>Studio / Launch</span><h2>Release board</h2></div>
        <div class="mo-summary">
          <strong>${f.rows.filter(r=>r.saved===3).length} of 2 ready</strong>
          <div aria-hidden="true">${f.rows.map(r=>`<i data-color="${r.saved}"></i>`).join('')}</div>
          <span>Saved statuses</span>
        </div>
      </div>
      <div class="mo-group">
        <div class="mo-head" aria-hidden="true"><b>Task / Due</b><b>Owner</b><b>Status</b><b>Update</b></div>
        ${f.rows.map(row).join('')}
      </div>
      <p class="decision-note">Local release rehearsal · No notifications sent</p>
    </div>
  </section>`
}

function bindReleaseBoard(scene,state,draw) {
  const f = state.flow
  const root = scene.querySelector('.mo-board')
  const timers = []
  const selector = (i,child)=>`[data-item="${i}"] ${child}`
  function render(target) {
    draw()
    if (!target) return
    const el = scene.querySelector(target)
    el.focus({preventScroll:true})
    el.scrollIntoView({block:'nearest'})
  }
  function finish(item,i) {
    item.undo = item.saved
    item.saved = item.draft
    item.draft = item.until = null
    // A completed row must not interrupt the neighboring editor.
    const current = document.activeElement
    const row = current.closest('[data-item]')
    const key = current.getAttributeNames().find(k=>k.startsWith('data-'))
    const focused = current.hasAttribute('data-feedback')&&Number(row.dataset.item)===i?selector(i,'[data-undo]'):
      row&&key?selector(row.dataset.item,'['+key+'="'+current.getAttribute(key)+'"]'):
      current.matches('[data-view=info]')?'[data-view=info]':null
    const inScene = root.contains(current)
    render(inScene?focused:null)
  }
  f.rows.forEach((item,i)=>{
    if (item.until!=null) timers.push(setTimeout(()=>finish(item,i),Math.max(0,item.until-Date.now())))
  })
  function close() {
    const index = f.open
    f.open = null
    render(selector(index,'[data-picker]'))
  }
  root.onkeydown = e=>{
    if (e.key==='Escape'&&f.open!=null) {
      e.preventDefault()
      e.stopPropagation()
      return close()
    }
    const key = e.target.dataset.option
    if (key==null||!['ArrowDown','ArrowUp','Home','End'].includes(e.key)) return
    e.preventDefault()
    const next = e.key==='Home'?0:e.key==='End'?3:(+key+(e.key==='ArrowDown'?1:3))%4
    root.querySelector('[data-option="'+next+'"]').focus()
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn) {
      if (f.open!=null&&!event.target.closest('.mo-menu')) close()
      return
    }
    if (btn.hasAttribute('data-view')) {
      f.open = null
      return
    }
    event.stopPropagation()
    const i = Number(btn.closest('[data-item]').dataset.item)
    const item = f.rows[i]
    const d = btn.dataset
    if ('picker' in d) {
      if (f.open===i) return close()
      f.open = i
      return render(selector(i,'[data-option="'+(item.draft??item.saved)+'"]'))
    }
    if ('close' in d) return close()
    f.open = null
    if ('ready' in d||'option' in d) {
      const next = 'ready' in d?3:Number(d.option)
      item.draft = next===item.saved?null:next
    }
    if ('alternate' in d||'retry' in d) {
      item.failed = state.alternate = !item.failed
      if (item.failed) {
        item.until = null
        item.rejected = item.draft
        item.draft = null
      } else {
        item.draft = item.rejected
        item.rejected = null
      }
      return render(selector(i,'alternate' in d?'[data-alternate]':'[data-picker]'))
    }
    if ('discard' in d) item.draft = null
    if ('undo' in d) {
      item.saved = item.undo
      item.undo = null
    }
    if ('save' in d) {
      item.until = Date.now()+700
      return render(selector(i,'.mo-save [role=status]'))
    }
    render(selector(i,'[data-picker]'))
  }
  return ()=>timers.forEach(clearTimeout)
}
