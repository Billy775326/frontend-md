// A fictional two-year edition. Story keys survive changes in year, order and layout.
const archiveStories = [
  {id:'water',title:'Water and cities',date:'2025-04-22',type:'Report',topic:'Water',image:'delta',
   intro:'Sharing one river across three districts.',
   heading:'How small districts share a river',
   body:'Northbank reads the river at sunrise. Southbank reads it at noon. Both districts used to plan their withdrawals from the same morning estimate. On a dry day, the water counted upstream had already been promised downstream.',
   finding:'The districts tried a shared ledger. Each station recorded both a reading and the amount already reserved. The downstream team could move a withdrawal to the evening instead of requesting a second release.',
   method:'Six weekly ledgers from three stations were aligned by hour. Two days without upstream readings were excluded from the comparison.'},
  {id:'seasons',title:'Seasonal signals',date:'2025-02-18',type:'Essay',topic:'Climate',image:'sun',
   intro:'Reading a year of change in three cities.',heading:'A calendar written in shade',
   body:'The first sign of spring at the station was a queue on the other side of the street. Commuters had moved out of the sun a week before the first warm night.',
   finding:'Daily habits caught a change that monthly averages softened. The team started recording which side of the shelter riders chose as well as the temperature.',
   method:'Observers returned to the same three shelters each Friday. Their notes describe local conditions and cannot establish a citywide trend.'},
  {id:'banks',title:'The shape of a floodplain',date:'2025-01-09',type:'Essay',topic:'Water',image:'terrain',
   intro:'What a winter walk reveals about the river.',heading:'Following the high-water line',
   body:'The path ends at a fence in summer. In winter, a line of leaves along the posts shows how far the water reached. We walked the edge with neighbors who cross it every day.',
   finding:'On the next map the path has two routes. One follows the water and the second stays high enough to reach the library after a storm.',
   method:'The drawing combines walking notes from two visits. It illustrates a route choice and carries no flood forecast.'},
  {id:'heat',title:'After the heat',date:'2024-10-12',type:'Report',topic:'Climate',image:'sun',
   intro:'Why night readings matter in dense neighborhoods.',heading:'The hours after sunset',
   body:'At noon the two courtyards felt equally warm. By midnight the brick walls in one court were still releasing heat while the open garden had cooled.',
   finding:'Recording the overnight minimum alongside the afternoon peak helped the housing team identify rooms that needed a second ventilation check.',
   method:'Paired sensors recorded twelve nights at equal height. The comparison covers this block only.'},
  {id:'rain',title:'A place for rain',date:'2024-07-03',type:'Report',topic:'Water',image:'terrain',
   intro:'Tracking runoff from a school courtyard.',heading:'Where the first ten minutes go',
   body:'The old drains carried water straight from the playground to a busy crossing. The school routed one gutter through a shallow garden and watched the first minutes of each storm.',
   finding:'The garden filled before the crossing did. During longer storms the overflow still reached the curb, so the team kept the original drain open.',
   method:'Staff logged the first visible runoff in eight showers. Rainfall varied, so the observations describe timing only.'},
  {id:'tide',title:'Listening to the tide',date:'2024-03-15',type:'Essay',topic:'Water',image:'delta',
   intro:'Keeping time along the harbor wall.',heading:'The harbor keeps two clocks',
   body:'At the ferry landing the timetable hangs above a painted line on the wall. One tells the crew when to leave. The other tells them which ramp can reach the boat.',
   finding:'The harbor map now pairs each departure with the accessible entrance at that tide. A visitor can plan the walk before leaving the station.',
   method:'A field editor followed the morning crew over a single tidal cycle. The account reflects those crossings.'},
]
function archiveArtwork(story) {
  const key = story.id
  const delta = story.image==='delta'
  const sun = story.image==='sun'
  const palette = delta ? ['#f7d8bc','#b7cbde','#749ecb','#345b8c','#102f64'] :
    sun ? ['#fff1b0','#ffca7b','#fa8754','#d33d2b','#762651'] :
      ['#f0efb3','#b9d497','#87b49e','#537e72','#174442']
  const gradient = (suffix,colors)=>`<linearGradient id="${key}-${suffix}" x2="0.25" y2="1">
    ${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
  const path = 'M-40 215 Q118 105 274 182 T615 168 T990 151 V540 H-40Z'
  const hills = Array.from({length:10},(_,i)=>`<path d="${path}" transform="translate(${i%2?850:0} ${i*30}) scale(${i%2?-1:1} 1)" fill="url(#${key}-land)" opacity="${.38+i*.053}"/>`).join('')
  const lines = Array.from({length:36},(_,i)=>`<path d="M-50 ${190+i*10} Q210 ${100+i*9} 390 ${245+i*9} T910 ${178+i*11}" stroke="white" stroke-opacity=".48" fill="none"/>`).join('')
  return `<svg class="oa-art" aria-hidden="true" viewBox="0 0 840 480" preserveAspectRatio="xMidYMid slice">
    <defs>${gradient('sky',palette.slice(0,3).reverse())}${gradient('land',palette.slice(1))}${gradient('light',['#fffbe4','#f7c995','#fff7da'])}
    <radialGradient id="${key}-glow"><stop stop-color="#fffbd5"/><stop offset="1" stop-color="#ffce9b" stop-opacity="0"/></radialGradient></defs>
    <path fill="url(#${key}-sky)" d="M0 0H840V480H0Z"/>
    <ellipse cx="${sun?418:560}" cy="150" rx="345" ry="215" fill="url(#${key}-glow)"/>
    <circle cx="${sun?418:560}" cy="${sun?185:123}" r="${sun?125:34}" fill="#fff9dc"/>
    ${hills}
    ${delta?`<path d="M570 189 Q451 198 511 214 Q641 245 452 270 C63 320 855 333 506 418 Q379 449 333 490 H66 Q190 416 437 389 C712 360 131 295 420 264 Q593 245 492 219 Q433 198 570 189Z" fill="url(#${key}-light)"/>`:lines}
  </svg>`
}
function archiveDate(item) {
  return new Date(item.date+'T00:00:00Z').toLocaleDateString('en-US',{timeZone:'UTC',year:'numeric',month:'short',day:'numeric'})
}
function archiveResults(state) {
  const {year,subject,shelf,saved} = state.flow
  if (state.ux && shelf) return archiveStories.filter(s=>saved.includes(s.id))
  return archiveStories.filter(s=>s.date.startsWith(year) && (!state.step || s.type==='Report') &&
    (!state.ux || !subject || s.topic===subject))
}
function archivePage(state,labels) {
  const {flow,ux,step} = state
  flow.year ??= '2025'
  flow.saved ??= []
  const shelf = ux && flow.shelf
  const items = archiveResults(state)
  const story = archiveStories.find(s=>s.id===flow.story)
  const meta = s=>`<span class="oa-by"><b>${s.type}</b> <time datetime="${s.date}">${archiveDate(s)}</time></span>`
  const top = `<div class="brandbar"><strong>OpenAI</strong><span>Research</span><button data-view="info">In this edition</button></div>`
  const context = shelf?'Reading list':[flow.year,step?'Reports':'All formats',ux && flow.subject].filter(Boolean).join(' · ')
  if (story) {
    const saved = flow.saved.includes(story.id)
    return `<div class="work oa-paper">${top}<div class="oa-story">
      <div class="oa-controls${ux?' oa-tools':''}"><button data-return ${ux?'data-alternate':''}>${shelf?'Back to reading list':ux?labels.undo:'Back to archive'}</button>
        ${ux?`<button data-save aria-pressed="${saved}">${saved?'Remove from list':'Save to reading list'}</button>`:''}</div>
      ${ux?`<p class="oa-origin">${context} · ${flow.position} of ${flow.size}</p>`:''}
      <h2>${story.title}</h2>${meta(story)}${archiveArtwork(story)}
      <div class="oa-copy"><h3>${story.heading}</h3><p>${story.body}</p><p>${story.finding}</p>
      <details ${flow.notes?'open':''}><summary>${story.type==='Report'?'Methods and data appendix':'Field notes'}</summary><p>${story.method}</p></details>
      <p class="oa-origin">Fictional field study · Cities and the environment</p></div>
      </div></div>`
  }
  const count = items.length
  const noun = !shelf && step?'report':'publication'
  const scope = shelf?'Saved for this visit':[flow.year,ux && flow.subject].filter(Boolean).join(' · ')
  const group = (key,options,active)=>`<div class="oa-group" role="group" aria-label="${key}">${options.map(([value,text])=>
    `<button data-${key}="${value}" aria-pressed="${active===value}">${text}</button>`).join('')}</div>`
  const card = (s,i)=>`<section class="oa-card">${archiveArtwork(s)}
    ${meta(s)}<h3>${s.title}</h3><p>${s.intro}</p>
    <button data-read="${s.id}" ${ux && !i?'data-alternate':''}>${s.id==='water' && ux?labels.action:'Read '+s.title}</button></section>`
  return `<div class="work oa-paper">${top}<div class="oa-archive">
    <div class="oa-title"><h2>${shelf?'Reading list':'Research archive'}</h2>
    ${ux?`<button data-shelf>${shelf?'Return to results':'Reading list ('+flow.saved.length+')'}</button>`:''}</div>
    ${shelf?'':`<div class="oa-controls">
      ${group('year',[['2025','2025'],['2024','2024']],flow.year)}
      ${ux?group('subject',[['','All topics'],['Water','Water'],['Climate','Climate']],flow.subject||''):''}
      ${group('format',[['0','All formats'],['1','Reports only']],String(step))}</div>`}
    <div class="oa-count decision-note" role="status">${flow.notice||''}${count} ${noun}${count===1?'':'s'} · ${scope}</div>
    ${count?`<div class="oa-grid${count===3?' oa-featured':''}">${items.map(card).join('')}</div>`:
      `<div class="oa-empty"><h3>${shelf?'No saved publications':'No reports on this topic'}</h3>
      <p>${shelf?'Open a publication and save it to read later.':'Show essays too or choose another topic.'}</p>
      <button data-recover>${shelf?'Browse the archive':'Include essays'}</button></div>`}
    </div></div>`
}
function bindArchive(scene,state,draw) {
  const root = scene.querySelector('.oa-paper')
  const {flow,ux} = state
  const header = document.querySelector('body > header')
  const inset = ()=>header && getComputedStyle(header).position==='sticky'?header.offsetHeight:0
  const refresh = (selector,offset)=>{
    draw()
    const dest = scene.querySelector(selector)
    dest.focus({preventScroll:true})
    const bounds = dest.getBoundingClientRect()
    if (selector==='[data-return]') window.scrollBy(0,scene.getBoundingClientRect().top-inset())
    else if (Number.isFinite(offset)) {
      // A fully visible trigger can straddle a fractional CSS pixel at the viewport edge.
      const top = Math.max(inset(),Math.min(offset,innerHeight-bounds.height))
      window.scrollBy(0,bounds.top-top)
    } else if (bounds.top<inset() || bounds.bottom>innerHeight)
      dest.scrollIntoView({block:'center'})
  }
  function back() {
    const key = flow.story
    const rows = archiveResults(state)
    let next = rows.find(item=>item.id===key)
    if (!next && rows.length) {
      const distance = s=>Math.abs(Date.parse(s.date)-Date.parse(flow.date))
      next = rows.reduce((a,b)=>distance(a)<=distance(b)?a:b)
      flow.notice = 'Removed from list. Showing the closest date. '
    }
    flow.story = null
    flow.notes = false
    state.alternate = false
    refresh(next?'[data-read="'+next.id+'"]':'[data-recover]',ux?flow.offset:null)
  }
  const leave = ()=>{
    if (state.readerHistory && history.state?.publication) history.back()
    else back()
  }
  const details = root.querySelector('details')
  if (details) details.ontoggle = ()=>{ if (root.isConnected) flow.notes = details.open }
  root.onkeydown = event=>{
    if (event.key==='Escape' && flow.story && !event.isComposing) {
      event.preventDefault()
      leave()
    }
  }
  root.onclick = event=>{
    const target = event.target.closest('button')
    if (!target || 'view' in target.dataset) return
    event.stopPropagation()
    flow.notice = ''
    const d = target.dataset
    if ('read' in d) {
      const rows = archiveResults(state)
      flow.story = d.read
      flow.position = rows.findIndex(s=>s.id===d.read)+1
      flow.size = rows.length
      flow.date = rows[flow.position-1].date
      flow.offset = target.getBoundingClientRect().top
      if (state.readerHistory) {
        history.replaceState({year:flow.year,step:state.step,subject:flow.subject,shelf:flow.shelf},'')
        history.pushState({...history.state,publication:d.read,offset:flow.offset},'')
      }
      state.alternate = true
      return refresh('[data-return]')
    }
    if ('return' in d) return leave()
    if ('save' in d) {
      flow.saved = flow.saved.includes(flow.story)?flow.saved.filter(id=>id!==flow.story):[...flow.saved,flow.story]
      target.setAttribute('aria-pressed',String(flow.saved.includes(flow.story)))
      target.textContent = flow.saved.includes(flow.story)?'Remove from list':'Save to reading list'
      return
    }
    if ('year' in d) flow.year = d.year
    if ('subject' in d) flow.subject = d.subject
    if ('format' in d) state.step = Number(d.format)
    if ('shelf' in d) flow.shelf = !flow.shelf
    if ('recover' in d) {
      if (flow.shelf) {flow.shelf=false;return refresh('[data-shelf]')}
      state.step=0
      return refresh('[data-format="0"]')
    }
    const attr = Object.keys(d)[0]
    refresh('[data-'+attr+'="'+d[attr]+'"]')
  }
  // The desktop gallery has a sticky header. Its height changes with zoom and mode.
  const toolbar = root.querySelector('.oa-tools')
  if (header && toolbar) {
    const align = ()=>{toolbar.style.top = inset()+'px'}
    align()
    const observer = new ResizeObserver(align)
    observer.observe(header)
    return ()=>observer.disconnect()
  }
  if (!state.readerHistory) return
  function navigate(event) {
    if (!event.state) return
    const {year,step,subject,shelf,publication,offset} = event.state
    Object.assign(flow,{year,subject,shelf})
    state.step = step
    if (!publication) return back()
    const rows = archiveResults(state)
    flow.story = publication
    flow.offset = offset
    flow.date = archiveStories.find(s=>s.id===publication).date
    flow.position = rows.findIndex(s=>s.id===publication)+1
    flow.size = rows.length
    if (!flow.position) return back()
    state.alternate = true
    refresh('[data-return]')
  }
  window.addEventListener('popstate',navigate)
  return ()=>window.removeEventListener('popstate',navigate)
}
