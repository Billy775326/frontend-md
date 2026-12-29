const workshopIdeas = {
  A:{title:'Quick export', detail:'Save a PDF without leaving the board.', votes:1},
  B:{title:'Better search', detail:'Find a sticky by its text or author.', votes:4},
}

function workshopBoard(state,labels) {
  const {flow:f,ux,step} = state
  f.ideas ??= {...workshopIdeas}
  f.mine ??= new Set()
  const order = step?['B','A']:['A','B']
  if (f.ideas.C) order.push('C')
  const credits = votes=>[ '2 votes left','1 vote left','0 votes left' ][votes.size]
  const score = id=>{
    const count = f.ideas[id].votes+Number(f.mine.has(id))
    return id+' · '+count+(count===1?' vote':' votes')
  }
  const note = (id,index)=>{
    const idea = f.ideas[id]
    const mine = f.mine.has(id)
    const label = id==='B'&&ux?(mine?labels.undo:labels.action):(mine?'Withdraw from ':'Vote for ')+id
    return `<section class="mr-note" data-idea="${id}" aria-labelledby="mr-title-${id}">
      <span class="mr-slot">Slot ${index+1}${id==='C'?' · Copy of B':''}</span>
      <div class="mr-paper">
        <strong>${score(id)}</strong>
        <svg viewBox="0 0 126 84" aria-hidden="true">
          ${id==='A'?`<path d="M17 26L69 18 77 69 23 73Z" fill="#fff"/>
            <path d="M31 39L51 36M33 50L63 46M34 60L54 57"/>
            <path d="M59 29Q88 1 107 30M89 28L109 34L110 13" stroke="#2a41b6"/>`:
          `<circle cx="57" cy="37" r="26" fill="white"/>
            <path d="M75 57L99 77M81 53L105 70 99 77" fill="#1c1c1e"/>
            <path d="M36 21L24 10M28 34L12 33M48 10L45 4M44 41Q54 56 69 40" stroke="#2a41b6"/>
            <path d="M49 28V33M63 28V33"/>`}
        </svg>
        <h3 id="mr-title-${id}">${idea.title}</h3>
        <p>${idea.detail}</p>
        ${ux? `<span class="mr-owner">${mine?'✓ Your vote · '+id:'Idea '+id+' · No vote from you'}</span>`:''}
        <button data-ballot="${id}" ${ux&&id==='B'?'data-alternate':''}
          ${!mine&&f.mine.size===2?'disabled':''}>${label}</button>
      </div>
    </section>`
  }
  return `<section class="work mr-workshop">
    <div class="brandbar"><strong>miro</strong><span>Product team / Retrospective</span>
      <button data-view="info">Facilitator notes</button></div>
    <div class="mr-title">
      <h2>Workshop vote</h2>
      <span>Which improvement should we ship next?</span>
    </div>
    <div class="mr-session" role="status">
      <span>Round 01 · 5 min</span><strong>${credits(f.mine)}</strong>
      ${ux?`<span>${f.mine.size?'Your votes '+[...f.mine].sort().map(id=>
        `<button data-locate="${id}" aria-label="Locate idea ${id}">${id}</button>`).join(' '):'One vote per idea'}</span>`:''}
    </div>
    <div class="mr-board">
      <div class="mr-tools">
        <button data-move>${step?'Undo move':'Move idea B'}</button>
        <button data-copy ${f.ideas.C?'disabled':''}>${f.ideas.C?'Copied as C':'Duplicate B'}</button>
      </div>
      <div class="decision-note" role="status">${step?score('B')+' now in slot 1':'Move B to the first slot to lead the discussion.'}
        ${ux&&step?'<span>'+score('A')+' in slot 2</span>':''}</div>
      <div class="mr-grid">${order.map(note).join('')}</div>
    </div>
    ${ux?`<div class="mr-review">
      <div class="mr-tools"><b>${f.mine.size===2?'Withdraw a vote to choose another idea.':'Two votes per person.'}</b>
        <button data-window aria-controls="mr-second" aria-expanded="${!!f.other}">${f.other?'Close second ballot':'Open second ballot'}</button></div>
      <section id="mr-second" ${f.other?'':'hidden'} aria-label="Second ballot">
        ${f.other?`<h3>Same voter · Second window</h3>
          <p>Local snapshot · ${credits(f.other)}. Submitting checks the latest balance.</p>
          <div class="mr-tools">${order.map(id=>`<button data-other="${id}" ${!f.other.has(id)&&f.other.size===2?'disabled':''}>${f.other.has(id)?'Remove ':'Submit '}${id}</button>`).join('')}</div>
          <p tabindex="-1" data-receipt role="${f.conflict?'alert':'status'}">${f.feedback||''}</p>`:''}
      </section>
    </div>`:''}
  </section>`
}

function bindWorkshopBoard(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.mr-workshop')
  function render(selector) {
    draw()
    const next = scene.querySelector(selector)
    const target = next.disabled?scene.querySelector('[data-receipt]'):next
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<180||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  function vote(id,second) {
    // The other window submits its intended action, never a toggle against newer data.
    const remove = (second?f.other:f.mine).has(id)
    const stale = remove!==f.mine.has(id)
    const full = !remove&&f.mine.size===2
    if (!stale&&!full) {
      if (remove) f.mine.delete(id)
      else f.mine.add(id)
      state.alternate = f.mine.has('B')
    }
    if (second) {
      f.conflict = stale||full
      f.feedback = stale?'The vote for '+id+' already changed. Balance refreshed.':
        full?'No votes left. '+id+' was not added. Withdraw a vote to try again.':
        (remove?'Withdrawn from ':'Vote recorded for ')+id+'.'
      f.other = new Set(f.mine)
    }
    render((second?'[data-other="':'[data-ballot="')+id+'"]')
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.locate) {
      const target = root.querySelector('[data-ballot="'+d.locate+'"]')
      target.focus({preventScroll:true})
      target.scrollIntoView({block:'center'})
      return
    }
    if (d.ballot) return vote(d.ballot,false)
    if (d.other) return vote(d.other,true)
    if ('move' in d) {
      state.step = 1-state.step
      return render('[data-move]')
    }
    if ('copy' in d) {
      f.ideas.C = {...f.ideas.B,votes:0}
      draw()
      const copy = scene.querySelector('[data-idea="C"]')
      copy.tabIndex = -1
      copy.focus({preventScroll:true})
      copy.scrollIntoView({block:'center'})
    }
    if ('window' in d) {
      f.other = f.other?null:new Set(f.mine)
      f.feedback = ''
      f.conflict = false
      render('[data-window]')
    }
  }
  root.onkeydown = event=>{
    if (event.key==='Escape'&&f.other&&event.target.closest('.mr-review')) {
      event.preventDefault()
      root.querySelector('[data-window]').click()
    }
  }
}
