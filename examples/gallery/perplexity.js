// Fictional reading material shared by the answer, evidence and local notebook.
const leafSources = [
  {label:'[1] Daylight',close:'Return to daylight',title:'Seasonal cues',ref:'Forest calendar · p. 6',
   claim:'Shorter days signal the start of seasonal changes in many deciduous trees.',
   excerpt:'As the nights grow longer, many trees begin preparing for winter. The timing varies by species and location.'},
  {label:'[2] Leaf pigments',close:'Return to citation',title:'Leaf pigments',ref:'Field handbook · p. 18',
   claim:'Yellow pigments become easier to see as green chlorophyll breaks down.',
   excerpt:'Carotenoids are already present in summer leaves. As chlorophyll fades, their yellow and orange colors become visible.'},
  {label:'[3] Field notes',close:'Return to field notes',title:'Maple observations',ref:'School garden · Note 7',
   claim:'In the school garden, leaves on the same maple changed color at different times.',
   excerpt:'On the seventh visit the upper branches were yellow, while the leaves around the lower trunk were still green.'},
]
function leafFigure() {
  const leaf = (x,y,angle,color)=>`<g transform="translate(${x} ${y}) rotate(${angle})">
    <path fill="${color}" d="M0 55C-11 49-45 23-44-10L-36-7Q-44-26-23-46L-20-39L0-68L20-39L23-46Q44-26 36-7L44-10C45 23 11 49 0 55Z"/>
    <path stroke="#fff" stroke-opacity=".68" fill="none" stroke-width="1.5" d="M0 53V-54M0 33L-32 4M0 33L32 4M0 7L-28-20M0 7L28-20M0-20L-15-36M0-20L15-36"/>
    <path d="M0 43v28" stroke="${color}" stroke-width="3"/></g>`
  return `<svg class="px-figure" viewBox="0 0 620 178" role="img" aria-label="Leaves changing from green through gold to rust">
    ${leaf(84,94,-28,'#476945')}${leaf(196,79,16,'#92a74c')}${leaf(309,92,-13,'#e7bd39')}${leaf(423,82,24,'#d78b2e')}${leaf(538,89,-19,'#ae5033')}
  </svg>`
}
function leafPage(state,labels) {
  const {flow,ux} = state
  flow.open ??= []
  flow.notes ??= []
  const saved = leafSources.filter((_,i)=>flow.notes.includes(i))
  const reference = s=>s.ref+(s===leafSources[2] && flow.cached?' · Saved copy':'')
  const notes = saved.map(s=>[s.title,s.claim,'“'+s.excerpt+'”',reference(s)].join('\n')).join('\n\n')
  const button = (s,i)=>{
    const open = flow.open.includes(i)
    return `<button class="px-cite" data-cite="${i}" aria-expanded="${open}" ${open?'aria-controls="px-source-'+i+'"':''}
      ${ux && !i?'data-alternate':''}>${ux && !i?(open?labels.undo:labels.action):(open?s.close:s.label)}</button>`
  }
  const evidence = (s,i)=>{
    if (!flow.open.includes(i)) return ''
    const missing = i===2 && !flow.cached
    const included = flow.notes.includes(i)
    return `<div class="px-excerpt" id="px-source-${i}" role="region" aria-label="${s.title}">
      <strong>Source 0${i+1} · ${s.title}</strong>
      <small>${reference(s)}</small>
      ${missing?`<p role="status">Original note unavailable. A saved copy is available in this edition.</p>
        <button data-cache>Read saved copy</button>`:
        `<blockquote>“${s.excerpt}”</blockquote>
        ${ux?`<button data-note="${i}" aria-pressed="${included}">${included?'Remove from notebook':'Add to notebook'}</button>`:''}`}
    </div>`
  }
  const answer = (s,i)=>`<div class="px-claim">
    <p>${ux && flow.open.includes(i)?'<mark>'+s.claim+'</mark>':s.claim}</p>
    ${ux?button(s,i)+evidence(s,i):''}</div>`
  return `<div class="work px-answer">
    <div class="brandbar">
      <button data-rail aria-controls="px-rail" aria-expanded="${!flow.compact}" aria-label="${flow.compact?'Show':'Hide'} study navigation">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M9 4v16"/><path d="${flow.compact?'M14 9l3 3-3 3':'M17 9l-3 3 3 3'}"/></svg>
      </button><strong>perplexity</strong><span>Botany</span>
      <button data-view="info">Reading list</button></div>
    <div class="px-body${flow.compact?' px-compact':''}">
      <div class="px-rail" id="px-rail" role="navigation" aria-label="Study tools">
        <span>Field study</span>
        <button data-jump="question">Answer</button>
        <button data-jump="sources">${ux?'Evidence':'Sources'}</button>
        ${ux?`<button data-jump="notebook">Notebook (${saved.length})</button>`:''}
      </div>
      <div class="px-reading">
        <h2 tabindex="-1" data-section="question">Why do leaves change color?</h2>
        <div class="px-kicker decision-note" tabindex="-1" data-section="sources">Answer · 3 sources</div>
        ${answer(leafSources[0],0)}
        <h3>From green to gold</h3>
        ${answer(leafSources[1],1)}
        ${leafFigure()}
        <h3>What one tree can show</h3>
        ${answer(leafSources[2],2)}
        ${ux?`<div class="px-notes"><h3 data-section="notebook" tabindex="-1">Notebook</h3>
          <p role="status">${saved.length?saved.length+' of 3 excerpts saved for this visit.':'Open a citation to save its claim and supporting passage.'}</p>
          ${saved.map(s=>`<div class="px-entry"><strong>${s.title}</strong><p>${s.claim}</p>
          <small>${reference(s)}</small><button data-locate="${leafSources.indexOf(s)}">Go to ${s.title}</button></div>`).join('')}
          ${saved.length?`<a download="autumn-notes.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent('Autumn field study · Fictional sources\n\n'+notes)}">Download notes ↓</a>`:''}</div>`:
          `<h3>Sources</h3><div class="px-index">${leafSources.map((s,i)=>'<div>'+button(s,i)+evidence(s,i)+'</div>').join('')}</div>`}
        <small class="px-foot">Botany study guide · Fictional sources</small>
      </div>
    </div></div>`
}
function bindLeaves(scene,state,draw) {
  const root = scene.querySelector('.px-answer')
  const {flow,ux} = state
  function focus(selector,top) {
    const el = scene.querySelector(selector)
    el.focus({preventScroll:true})
    if (Number.isFinite(top) && top>=80 && top<innerHeight-el.offsetHeight)
      window.scrollBy(0,el.getBoundingClientRect().top-top)
    else el.scrollIntoView({block:'center'})
  }
  function source(i,open,top) {
    flow.open = flow.open.filter(key=>key!==i)
    if (open) flow.open.push(i)
    state.step = Number(flow.open.includes(1))
    state.alternate = flow.open.includes(0)
    draw()
    focus('[data-cite="'+i+'"]',top)
    if (open) {
      const excerpt = scene.querySelector('#px-source-'+i)
      const rect = excerpt.getBoundingClientRect()
      if (rect.bottom>innerHeight && rect.height<innerHeight-130) excerpt.scrollIntoView({block:'nearest'})
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||!flow.open.length||event.isComposing) return
    event.preventDefault()
    source(flow.open.at(-1),false)
  }
  root.onclick = event=>{
    const target = event.target.closest('button')
    if (!target || 'view' in target.dataset) return
    event.stopPropagation()
    const d = target.dataset
    const top = target.getBoundingClientRect().top
    if ('rail' in d) {
      flow.compact = !flow.compact
      draw()
      return focus('[data-rail]',top)
    }
    if ('jump' in d) {
      if (d.jump==='sources') return focus('[data-cite="0"]')
      return focus('[data-section="'+d.jump+'"]')
    }
    if ('cite' in d) return source(+d.cite,!flow.open.includes(+d.cite),top)
    if ('locate' in d) return source(+d.locate,true)
    if ('cache' in d) {
      flow.cached = true
      draw()
      return focus(ux?'[data-note="2"]':'[data-cite="2"]')
    }
    if ('note' in d) {
      const key = +d.note
      flow.notes = flow.notes.includes(key)?flow.notes.filter(i=>i!==key):[...flow.notes,key]
      draw()
      focus('[data-note="'+key+'"]',top)
    }
  }
}
