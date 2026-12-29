function weeklyCheckins(state,labels) {
  const {flow:f,ux} = state
  f.weeks ??= {
    8:{text:'',sent:false},
    1:{text:'The onboarding walkthrough is ready for review.',sent:false},
  }
  const team = ux&&f.team
  function sheet(day) {
    const week = f.weeks[day]
    const current = day===8
    const open = !current||!ux||state.alternate
    const title = 'May '+day
    const stateLabel = week.sent?'Answered':week.failed&&!team?'Reply failed':'Unanswered'
    const label = title+' · '+stateLabel
    const draft = title+' draft'
    return `<section class="bc-sheet" data-week="${day}">
      <div class="bc-date"><b>${current?'This week':'Last week'}</b><span role="status">${week.sent?label:'<mark>'+label+'</mark>'}</span></div>
      <h3>What did we finish, and what needs attention?</h3>
      ${week.sent?`<p class="bc-answer"></p><div class="bc-by">Billy · ${title} · Shared in this sample</div>
        ${team?'':`<button data-undo="${day}">${current?'Undo May 8 reply':'Undo reply'}</button>`}`:
        team?'<p>No reply shared.</p>':
        `${current&&ux?`<button data-alternate aria-expanded="${open}">${open?labels.undo:labels.action}</button>`:''}
        ${open?`<label>${draft}<textarea maxlength="600" rows="3" data-weekly="${day}" placeholder="Write a short update" aria-describedby="bc-msg-${day}"></textarea></label>
        <p id="bc-msg-${day}" role="status" class="bc-message"></p>
        <div class="bc-actions"><button data-send="${day}">${week.failed?'Retry May '+day:'Reply to '+title}</button>
        <button data-failure="${day}" aria-label="${week.failNext?'Use normal reply':'Fail next reply'} for ${title}" aria-pressed="${!!week.failNext}">${week.failNext?'Use normal reply':'Fail next reply'}</button></div>`:''}`}
    </section>`
  }
  return `<section class="work bc-book">
    <div class="brandbar"><strong><svg width="34" height="28" viewBox="0 0 34 28" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 22Q8 2 17 2t15 20q-14 8-30 0Z"/><path d="m6 20 8-9 5 7 5-4 4 6"/></svg>Basecamp</strong><button data-view="info">Team updates</button></div>
    <div class="bc-journal">
      <div class="bc-title"><div><span>Onboarding · Project journal</span><h2>Weekly check-ins</h2></div>
      ${ux?`<button data-team aria-pressed="${!!team}">${team?'Back to my drafts':'Show team view'}</button>`:''}
      </div>
      ${ux?`<pre role="status"></pre>`:''}
      ${sheet(8)}${sheet(1)}
      <div class="bc-end">Local sample · Replies stay on this page</div>
    </div>
  </section>`
}

function bindWeeklyCheckins(scene,state,draw) {
  const {flow:f,ux} = state
  const root = scene.querySelector('.bc-book')
  function summary() {
    if (!ux) return
    const text = [8,1].map(day=>{
      const week = f.weeks[day]
      const status = week.sent?'shared':f.team?'no reply':week.text.trim()?'private draft':'not started'
      return 'May '+day+' · '+status
    }).join('   /   ')
    const node = root.querySelector('pre')
    const next = (f.team?'Team view — ':'My replies — ')+text.replaceAll('May ','May\u00a0')
    if (node.textContent!==next) node.textContent = next
  }
  for (const sheet of root.querySelectorAll('[data-week]')) {
    const week = f.weeks[sheet.dataset.week]
    if (week.sent) sheet.querySelector('.bc-answer').textContent = week.text
    const input = sheet.querySelector('textarea')
    if (!input) continue
    input.value = week.text
    function validate() {
      const empty = !week.text.trim()
      sheet.querySelector('[data-send]').disabled = empty
      sheet.querySelector('.bc-message').textContent = empty?'Write a reply before sharing.':
        week.failed?'Reply failed. Your draft is private. Retry for May '+sheet.dataset.week+'.':'Private until you reply.'
    }
    input.oninput = ()=>{
      week.text = input.value
      validate()
      summary()
    }
    validate()
  }
  summary()
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.key!=='Escape'||e.isComposing||!ux) return
    const target = f.team?'[data-team]':state.alternate?'[data-alternate]':null
    if (target&&root.querySelector(target)) {
      e.preventDefault()
      root.querySelector(target).click()
    }
  }
  root.onclick = e=>{
    const control = e.target.closest('button')
    if (!control||control.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = control.dataset
    if ('team' in d) {
      f.team = !f.team
      return render('[data-team]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    const key = d.failure||d.send||d.undo
    const week = f.weeks[key]
    if ('failure' in d) {
      week.failNext = !week.failNext
      return render('[data-failure="'+key+'"]')
    }
    if ('undo' in d) {
      week.sent = false
      if (key==='8'&&ux) state.alternate = true
    } else if (week.text.trim()&&!week.sent) {
      week.failed = !!week.failNext
      week.failNext = false
      week.sent = !week.failed
    }
    state.step = Number(f.weeks[1].sent)
    render(week.sent?'[data-undo="'+key+'"]':'[data-weekly="'+key+'"]')
  }
}
