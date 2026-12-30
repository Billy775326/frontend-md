const groundFixtures = [
  {id:'orchard-west', pitch:'01', home:'Orchard', away:'West', minute:71, colors:['#d74932','#1d7bb7'], goals:[[19,0],[71,0]]},
  {id:'city-park', pitch:'02', home:'City', away:'Park', minute:63, colors:['#0863dd','#04805b'], goals:[[11,0],[27,1],[45,0],[63,1]]},
  {id:'vale-union', pitch:'03', home:'Vale', away:'Union', minute:12, colors:['#853fc0','#b55510'], goals:[[12,1]]},
]

function groundSnapshot(step) {
  const records = new Map()
  let ignored = 0
  function accept(match,time,goals) {
    if (records.get(match.id)?.time>=time) {
      ignored++
      return
    }
    const scores = [0,1].map(team=>goals.filter(goal=>goal[1]===team).length)
    records.set(match.id,{...match,time,goals,scores})
  }
  for (const match of groundFixtures) accept(match,'18:42:00',match.goals.slice(0,-1))
  if (step) {
    for (const [index,time] of [[1,'18:42:32'],[0,'18:42:47'],[2,'18:42:58']]) {
      const match = groundFixtures[index]
      accept(match,time,match.goals)
    }
    // A delayed pre-equalizer snapshot arrives after Park's goal.
    const city = groundFixtures[1]
    accept(city,'18:42:12',city.goals.slice(0,-1))
  }
  return {records,ignored}
}

function fixtureBoard(state,labels) {
  const {flow:f,step,ux} = state
  f.match ??= 'city-park'
  const {records,ignored} = groundSnapshot(step)
  const current = records.get(f.match)
  const following = ux && state.alternate
  const fixtures = [...records.values()]
  if (!f.byPitch) fixtures.sort((a,b)=>b.time.localeCompare(a.time))
  const shown = following?[current]:fixtures
  const crest = (match,side)=>`<svg aria-hidden="true" viewBox="0 0 52 60" class="ground-crest">
    <path fill="${match.colors[side]}" stroke="white" stroke-width="2" d="M2 8L26 2l24 6v22Q49 47 26 58 3 47 2 30z"/>
    <path fill="white" opacity=".2" d="M3 24L48 10v10L6 39z"/>
    <text x="26" y="38" text-anchor="middle" fill="white" font-size="28" font-weight="900">${(side?match.away:match.home)[0]}</text></svg>`
  const team = (match,side)=>`<span class="ground-team">${crest(match,side)}${side?match.away:match.home}</span>`
  const score = match=>match.scores.join(' – ')
  const rows = shown.map(m=>{
    const changed = m.goals.at(-1)?.[1]
    return `<button data-fixture="${m.id}" ${ux&&!step&&!f.gap?'aria-keyshortcuts="Control+Enter"':''} aria-label="Pitch ${m.pitch}, ${m.home} ${m.scores[0]}, ${m.away} ${m.scores[1]}" aria-pressed="${m.id===current.id}">
      <span class="ground-id">Pitch ${m.pitch}<small>${m.minute}′</small></span>
      <span class="ground-pair">${[0,1].map(i=>`<span>${crest(m,i)}<span>${i?m.away:m.home} ${m.scores[i]}</span></span>`).join('')}</span>
      <span class="ground-stamp" data-paused="${!!f.gap}">${f.gap?'Last known':ux&&step?`<strong>Goal · ${changed?m.away:m.home}</strong>`:'Live'}<small>${m.time}</small></span>
    </button>`
  }).join('')
  const follow = current.pitch==='02'?labels?.action:'Follow pitch '+current.pitch
  return `<section class="work ground-board">
    <header class="brandbar"><strong>1<span>win</span></strong><span>Football</span><span>Riverside · Five-a-side</span><button data-view="info">Matchday</button></header>
    <div class="ground-main">
      <div class="ground-head"><h2>Live fixtures</h2>
        <div class="ground-actions">
          <span class="ground-sync">${f.gap?'Feed paused':'Updated'} · ${step?'18:42:58':'18:42:00'}</span>
          <button data-refresh>${f.gap?'Reconnect':step?'Replay scores':'Refresh scores'}</button>
        </div>
      </div>
      <div class="ground-pitch">
        <div class="ground-lines" aria-hidden="true"><i></i></div>
        <div class="ground-clock" data-paused="${!!f.gap}">${following?(f.gap?'':'Following · ')+'Pitch '+current.pitch+' · '+current.minute+'′':'Pitch '+current.pitch+' / '+current.minute+'′'} · ${f.gap?'Last known':'Live'}</div>
        <div class="ground-score">${team(current,0)}<b>${score(current)}</b>${team(current,1)}</div>
        ${ux?`<button data-alternate aria-pressed="${following}">${following?labels.undo:follow}</button>`:''}
      </div>
      <div class="ground-grid">
        <div>
          <div class="ground-head"><h3>${following?'Following':'All pitches'}</h3>
            <button data-sort aria-label="Sort by pitch" aria-pressed="${!!f.byPitch}" ${following?'disabled':''}>↕ ${f.byPitch?'Pitch order':'Latest activity'}</button>
          </div>
          <div class="ground-list">${rows}</div>
          ${ux&&!step&&!f.gap?'<small class="ground-tip">Ctrl + Enter on a fixture refreshes scores in place.</small>':''}
          ${following?`<div class="ground-others"><small>Other pitches</small>${fixtures.filter(m=>m!==current).map(m=>`<span>${m.pitch} · ${m.home} ${score(m)} ${m.away}</span>`).join('')}</div>`:''}
        </div>
        <div class="ground-log">
          <div class="ground-head"><h3>Goal timeline</h3><span>Pitch ${current.pitch}</span></div>
          <ol>${current.goals.map(([minute,team],i)=>{
            const home = current.goals.slice(0,i+1).filter(g=>g[1]===0).length
            return `<li><b>${minute}′</b>${team?current.away:current.home}<strong>${home} – ${i+1-home}</strong></li>`
          }).reverse().join('')||'<li>No goals yet</li>'}</ol>
          ${ux?`<div class="decision-note">${f.gap?'Scores may be stale. Reconnect to check all three pitches.':ignored&&current.id==='city-park'?'1 late City update ignored. The 18:42:32 score stands.':step?'Score confirmed at '+current.time+'.':'Waiting for the next score update.'}</div>
            <button data-gap ${f.gap?'disabled':''}>Simulate feed loss</button>`:''}
        </div>
      </div>
    </div>
  </section><span role="status" aria-atomic="true" class="ground-reader"></span>`
}

function bindFixtureBoard(scene,state,draw) {
  const root = scene.querySelector('.ground-board')
  const f = state.flow
  root.onkeydown = event=>{
    const id = event.target.dataset.fixture
    if (!id || !state.ux || !event.ctrlKey || event.key!=='Enter' || state.step || f.gap) return
    event.preventDefault()
    f.match = id
    update({refresh:''},'[data-fixture="'+id+'"]')
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    const focus = 'gap' in d?'[data-refresh]':'fixture' in d?'[data-fixture="'+d.fixture+'"]':'[data-'+Object.keys(d)[0]+']'
    update(d,focus)
  }
  function update(d,focus) {
    if ('alternate' in d) state.alternate = !state.alternate
    if ('fixture' in d) f.match = d.fixture
    if ('sort' in d) f.byPitch = !f.byPitch
    if ('gap' in d) f.gap = true
    if ('refresh' in d) {
      state.step = f.gap ? 1 : 1-state.step
      f.gap = false
    }
    const status = scene.querySelector('.ground-reader')
    draw()
    const next = scene.querySelector('.ground-board')
    scene.querySelector('.ground-reader').replaceWith(status)
    next.querySelector(focus).focus()
    if ('refresh' in d || 'gap' in d) {
      const match = groundSnapshot(state.step).records.get(f.match)
      status.textContent = f.gap?'Feed paused. Last known scores shown.':
        `Pitch ${match.pitch}. ${match.home} ${match.scores[0]}, ${match.away} ${match.scores[1]}. ${match.time}.`
    }
  }
}
