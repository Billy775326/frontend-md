function memberTable(state,labels) {
  const {flow:f,ux} = state
  f.rows ??= [
    {id:7,city:'Oslo',draft:'Bergen',role:'Author',version:3,base:3},
    {id:8,city:'Tokyo',draft:'Tokyo',role:'Reader',version:1,base:1},
  ]
  f.id ??= 7
  const current = f.rows.find(row=>row.id===f.id)
  const sorted = state.step?[...f.rows].reverse():f.rows
  const text = value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  function record(row) {
    return `<div class="su-line" role="row" data-key="${row.id}" data-active="${row===current}">
      <div role="cell"><button data-select="${row.id}" aria-pressed="${row===current}">#${row.id}</button></div>
      <div role="cell">${text(row.city)}</div>
      <div role="cell">${row.role}</div>
      <div role="cell" data-row-status></div>
    </div>`
  }
  return `<section class="work su-table">
    <div class="brandbar"><strong><svg width="22" height="26" viewBox="0 0 22 26" aria-hidden="true"><path fill="#3ecf8e" d="M13 0v11h9L9 26V15H0Z"/></svg>supabase</strong><span>Billy / Local project</span><button data-view="info">Table schema</button></div>
    <div class="su-body">
      <div class="su-title"><h2>Row editor</h2><span>public.members</span></div>
      <div class="su-layout">
        <section class="su-data">
          <div class="su-bar"><b>${state.step?'Descending':'Ascending'} by ID</b><button data-sort>${state.step?'Ascending order':'Reverse sort'}</button></div>
          <div class="su-filter"><input type="search" aria-label="Filter rows" placeholder="Filter by ID, city or role"><button data-clear>Clear filter</button></div>
          <div role="table" aria-label="Members">
            <div class="su-line su-head" role="row"><span role="columnheader" aria-sort="${state.step?'descending':'ascending'}">ID</span><span role="columnheader">City</span><span role="columnheader">Role</span><span role="columnheader">State</span></div>
            ${sorted.map(record).join('')}
          </div>
          <p role="status" data-count></p>
        </section>
        <section class="su-edit" aria-label="Member editor">
          <div class="su-bar"><h3>Editing #${current.id}</h3><code>v${current.version}</code></div>
          <p>Stored city · ${text(current.city)}</p>
          <label>City · draft<input type="text" maxlength="64" autocomplete="off" aria-describedby="su-status"></label>
          <p id="su-status" role="status"></p>
          ${ux?`<div class="su-diff"><b data-pending></b><pre>${text(current.city)} → <ins></ins></pre></div>`:''}
          ${current.base!==current.version?`<div class="su-conflict" role="alert">
            <b>Row #${current.id} changed from v${current.base} to v${current.version}</b>
            <p>Stored now · ${text(current.city)}. Your draft is still here.</p>
            <button data-rebase>Compare with latest</button>
            <button data-use>Use stored city</button>
          </div>`:''}
          <div class="su-controls">
            ${ux?`<button data-alternate aria-expanded="${state.alternate}">${state.alternate?labels.undo:'Review row #'+current.id}</button>`:''}
            <button data-save>Save #${current.id}</button>
            ${current.previous!==undefined?'<button data-recover>Restore draft</button>':''}
          </div>
          <div class="su-local"><span>In-memory sample</span><button data-remote>Simulate another edit</button></div>
        </section>
      </div>
    </div>
  </section>`
}

function bindMemberTable(scene,state,draw,updateHint) {
  const root = scene.querySelector('.su-table')
  const el = css=>root.querySelector(css)
  const {flow:f,ux} = state
  const row = f.rows.find(item=>item.id===f.id)
  const input = el('[type=text]')
  const search = el('[type=search]')
  input.value = row.draft
  search.value = f.search??''
  const changed = item=>item.draft.trim()!==item.city
  function filter() {
    f.search = search.value
    const query = f.search.toLowerCase().trim()
    let count = 0
    for (const item of f.rows) {
      const node = el('[data-key="'+item.id+'"]')
      node.hidden = !('#'+item.id+' '+item.city+' '+item.role).toLowerCase().includes(query)
      if (!node.hidden) count++
    }
    el('[data-clear]').hidden = !f.search
    const hidden = el('[data-key="'+row.id+'"]').hidden
    el('[data-count]').textContent = (count?count+' of '+f.rows.length+' rows':'No matches')+
      (hidden?' · Editing #'+row.id+' outside filter':'')
  }
  function showState(item) {
    el('[data-key="'+item.id+'"] [data-row-status]').textContent =
      item.version!==item.base?'Conflict':changed(item)?'Draft':'Saved'
  }
  function paint() {
    const invalid = !row.draft.trim()
    const stale = row.version!==row.base
    const blocked = invalid||stale||!changed(row)
    input.setAttribute('aria-invalid',String(invalid))
    el('[data-save]').disabled = blocked||(ux&&!state.alternate)
    el('[data-remote]').disabled = stale
    el('#su-status').textContent = invalid?'Enter a city.':stale?'Resolve the version conflict before saving.':
      row.message||(changed(row)?'Unsaved changes':'No changes')
    showState(row)
    if (ux) {
      el('.su-diff').hidden = !changed(row)
      el('[data-alternate]').disabled = blocked
      el('[data-pending]').textContent = state.alternate?'Pending · #'+row.id:'City comparison · #'+row.id
      el('ins').textContent = row.draft.trim()||'Empty city'
      el('.su-diff').classList.toggle('su-confirm',state.alternate)
    }
  }
  f.rows.forEach(showState)
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  search.oninput = filter
  input.oninput = ()=>{
    row.draft = input.value
    row.message = ''
    delete row.previous
    if (!ux) state.alternate = false
    if (ux&&state.alternate) {
      state.alternate = false
      el('[data-alternate]').textContent = 'Review row #'+row.id
      el('[data-alternate]').setAttribute('aria-expanded','false')
      updateHint?.()
    }
    paint()
  }
  root.onkeydown = e=>{
    if (e.isComposing||e.key!=='Escape') return
    if (e.target===search&&search.value) {
      e.preventDefault()
      search.value = ''
      filter()
    } else if (ux&&state.alternate) {
      e.preventDefault()
      el('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('clear' in d) {
      search.value = ''
      filter()
      search.focus()
      return
    }
    if ('sort' in d) {
      state.step = state.step?0:1
      return render('[data-sort]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('select' in d) {
      if (+d.select!==f.id) state.alternate = false
      f.id = +d.select
      return render('[type=text]')
    }
    if ('remote' in d) {
      const other = row.id===7?'Tromsø':'Kyoto'
      row.city = row.city===other?(row.id===7?'Oslo':'Tokyo'):other
      row.version++
      row.message = ''
      delete row.previous
    } else if ('rebase' in d||'use' in d) {
      row.base = row.version
      if ('use' in d) {
        row.previous = row.draft
        row.draft = row.city
      }
    } else if ('recover' in d) {
      row.draft = row.previous
      delete row.previous
    } else if ('save' in d) {
      if (row.version!==row.base||!row.draft.trim()||!changed(row)||(ux&&!state.alternate)) return
      row.city = row.draft = row.draft.trim()
      row.base = ++row.version
      row.message = 'Saved locally · #'+row.id+' · v'+row.version
    }
    state.alternate = false
    render('[type=text]')
  }
  filter()
  paint()
}
