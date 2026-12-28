// A small deterministic ranking exercise, independent of any hosted search service.
const agCatalog = [
  {id:'DP-04',title:'Day pack',tags:'hiking trail bag light soft',base:95,color:'#5477c6',shape:'M15 50V25a17 17 0 0 1 34 0v25Q32 56 15 50Z',detail:'M20 44V32H44V44ZM24 36H39M26 13V6H38V13'},
  {id:'SC-10',title:'Soft case',tags:'camera trail bag travel',base:89,color:'#ae6847',shape:'M7 29Q7 21 16 21H48Q57 21 57 29V45Q57 51 50 51H14Q7 51 7 44Z',detail:'M22 21V15H42V21M8 33H56M46 33V39'},
  {id:'TB-12',title:'Trail bag',tags:'hiking travel light',base:83,color:'#368477',shape:'M9 24H55L52 52H12Z',detail:'M21 29V19A11 11 0 0 1 43 19V29M27 39H37'},
]
function agRanks(query,bonus) {
  const terms = query.toLowerCase().split(/\s+/)
  const base = agCatalog.filter(p=>terms.every(term=>(p.title+' '+p.tags).toLowerCase().includes(term)))
  const rows = base.map((p,i)=>{
    const matched = terms.every(term=>p.title.toLowerCase().includes(term))
    return {...p,matched,rank:i+1,score:p.base+(matched?bonus:0)}
  })
  const preview = [...rows].sort((a,b)=>b.score-a.score||a.rank-b.rank)
  return rows.map(row=>({...row,next:preview.indexOf(row)+1}))
}
function rankingLab(state,labels) {
  const {flow:f,ux,step} = state
  f.query ??= 'trail bag'
  const bonus = step===1?20:step===2?10:0
  const rows = agRanks(f.query,bonus)
  const winners = rows.filter(p=>p.next<p.rank)
  const displaced = rows.filter(p=>p.next>p.rank)
  const movement = ux&&state.alternate
  const product = p=>`<div class="ag-item"><svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
    <path fill="${p.color}" d="${p.shape}"/><path d="${p.detail}" fill="none" stroke="#172342" stroke-width="2.5" stroke-linejoin="round"/>
    </svg><div><strong>${p.title}</strong><small>${p.id}</small></div></div>`
  const row = p=>{
    const diff = p.rank-p.next
    const up = diff>0
    const expanded = f.open===p.id
    return `<div class="ag-hit" data-sku="${p.id}">
      <div class="ag-line">${product(p)}
        <div class="ag-rank"><small>Baseline</small><b>#${p.rank}</b></div>
        <div class="ag-rank"><small>Preview</small><b>#${p.next}</b></div>
        <div class="ag-delta">
          ${up?`<strong>Moved up ${diff}</strong>`:movement?(diff?`<strong class="ag-down">Moved down ${-diff}</strong>`:'Unchanged'):''}
          <button data-score="${p.id}" aria-expanded="${expanded}" aria-controls="ag-${p.id}" aria-label="${expanded?'Hide':'Show'} score for ${p.title}">${expanded?'Hide score':'View score'}</button>
        </div>
      </div>
      <div id="ag-${p.id}" class="ag-score" ${expanded?'':'hidden'}>
        <strong>${p.title} · ${p.score} points</strong>
        <span>${p.base} base + ${p.score-p.base} title bonus</span>
        <span>${p.matched?'All search terms appear in the title.':'At least one term matches only a tag.'}</span>
      </div></div>`
  }
  return `<section class="work ag-lab">
    <div class="ag-head"><div class="brandbar">
      <strong><svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><circle cx="14" cy="15" r="11" fill="none" stroke="currentColor" stroke-width="4"/><path d="M14 15L29 29V16" fill="none" stroke="currentColor" stroke-width="4"/></svg>algolia</strong>
      <button data-view="info">Query settings</button></div>
      <h2>Search ranking lab</h2>
      <form class="ag-search"><label for="ag-term">Product search</label><div><input id="ag-term" type="text" autocomplete="off" aria-describedby="ag-error">
        <button class="ag-primary">Search</button></div><div id="ag-error" role="alert"></div></form>
    </div>
    <div class="ag-content">
      <div class="ag-row ag-context"><h3>Results for “<span data-query></span>”</h3><span>Preview only · Live index unchanged</span></div>
      ${rows.length?`<div class="ag-row ag-tools">
        <div><strong>Title bonus · +${bonus} points</strong><small>${rows.length} matching ${rows.length===1?'product':'products'}</small></div>
        <div class="ag-buttons">
          ${ux?`<button data-alternate aria-pressed="${movement}">${movement?labels.undo:labels.action}</button>
            <button data-light aria-pressed="${step===2}">${step===2?'Remove 10 points':'Try +10 points'}</button>`:''}
          <button data-boost class="ag-primary">${step===1?'Use baseline':'Boost title'}</button>
        </div></div>
        ${ux?`<div class="decision-note" role="status">${winners.length?
          winners.map(p=>p.title).join(', ')+' moved ahead of '+displaced.map(p=>p.title).join(' and ')+'.':
          movement?'No rank changes':'Baseline order · Highest score first'}</div>`:''}
        <div class="ag-results">${rows.map(row).join('')}</div>`:
        '<div class="ag-empty" role="status"><strong>No matching products</strong><button data-default>Try trail bag</button></div>'}
    </div></section>`
}
function bindRankingLab(scene,state,draw) {
  const root = scene.querySelector('.ag-lab')
  const f = state.flow
  const input = root.querySelector('#ag-term')
  const error = root.querySelector('#ag-error')
  root.querySelector('[data-query]').textContent = f.query
  input.value = f.draft??f.query
  const header = document.querySelector('body > header')
  const context = root.querySelector('.ag-context')
  function positionQuery() {
    const top = header?.offsetHeight||0
    const pinned = state.ux&&context.offsetHeight+top<innerHeight/3
    context.style.position = pinned?'sticky':'static'
    context.style.top = top+'px'
    root.style.setProperty('--ag-offset',top+(pinned?context.offsetHeight:0)+12+'px')
  }
  const observer = new ResizeObserver(positionQuery)
  observer.observe(context)
  if (header) observer.observe(header)
  window.addEventListener('resize',positionQuery)
  positionQuery()
  function show(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function submit(query) {
    if (!query) {
      input.setAttribute('aria-invalid','true')
      error.textContent = 'Enter a product name or tag.'
      input.focus()
      return
    }
    if (query!==f.query) {
      f.query = query
      f.open = null
      state.step = 0
      state.alternate = false
    }
    f.draft = query
    show('#ag-term')
  }
  input.oninput = ()=>{
    f.draft = input.value
    input.removeAttribute('aria-invalid')
    error.textContent = ''
  }
  root.querySelector('form').onsubmit = e=>{
    e.preventDefault()
    submit(input.value.trim().replace(/\s+/g,' ').toLowerCase())
  }
  root.onkeydown = e=>{
    if (e.key!=='Escape'||e.isComposing) return
    if (e.target===input&&input.value!==f.query) {
      input.value = f.query
      input.oninput()
    } else if (f.open) root.querySelector('[aria-expanded=true]').click()
    else if (state.ux&&state.alternate) root.querySelector('[data-alternate]').click()
    else return
    e.preventDefault()
  }
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')||b.form) return
    e.stopPropagation()
    const d = b.dataset
    if ('default' in d) return submit('trail bag')
    if ('alternate' in d) {state.alternate = !state.alternate;return show('[data-alternate]')}
    if ('boost' in d) {state.step = state.step===1?0:1;return show('[data-boost]')}
    if ('light' in d) {state.step = state.step===2?0:2;return show('[data-light]')}
    if ('score' in d) {
      f.open = f.open===d.score?null:d.score
      return show('[data-score="'+d.score+'"]')
    }
  }
  return ()=>{
    observer.disconnect()
    window.removeEventListener('resize',positionQuery)
  }
}
