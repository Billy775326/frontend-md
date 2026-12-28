// The role IDs are stable across filters, saved lists and undo.
const portlandJobs = [
  { id:'field', title:'Interaction designer', company:'Field Lab', score:94, pay:'$118K – $148K', days:2, level:'Mid-level', posted:'2h ago',
    summary:'Prototype the next generation of mapping tools for outdoor researchers.',
    skill:'Interactive prototypes', work:'Trail planner', detail:'Tested a map prototype with hikers and revised the route editor.',
    gap:'Field research experience is unconfirmed.' },
  { id:'paper', title:'Design engineer', company:'Paper Studio', score:91, pay:'$135K – $165K', days:null, level:'Senior', posted:'5h ago',
    summary:'Build accessible components for a collaborative publishing platform.',
    skill:'Keyboard accessibility', work:'Accessible forms', detail:'Built keyboard navigation and error recovery for a checkout flow.',
    gap:'Production React experience is unconfirmed.' },
  { id:'north', title:'Product designer', company:'Northline', score:87, pay:'$110K – $142K', days:0, level:'Mid-level', posted:'1d ago',
    summary:'Design a mobile trip planner for passengers on regional rail lines.',
    skill:'Mobile workflows', work:'Trail planner', detail:'Prototyped an offline itinerary for low-connectivity routes.',
    gap:'Transit industry experience is unconfirmed.', reviewed:true },
  { id:'orbit', title:'Senior UX designer', company:'Orbit Works', score:82, pay:'$128K – $156K', days:4, level:'Senior', posted:'2d ago',
    summary:'Simplify complex settings and account management for a cloud platform.',
    skill:'Form design', work:'Accessible forms', detail:'Mapped validation states and built a reusable form library.',
    gap:'Team leadership is unconfirmed.', reviewed:true },
]
const portlandFilters = {
  model:['All work models','Hybrid','Remote'],
  level:['All levels','Mid-level','Senior'],
}
function portlandIcon(icon) {
  const path = {
    pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    save:'M6 3h12v18l-6-4-6 4Z', down:'M6 9l6 6 6-6', tick:'M4 12l5 5 11-11',
    model:'M3 21V4h12v17M15 10h6v11M1 21h22M7 8h4M7 12h4M7 16h4',
    level:'M2 7h20v14H2zM8 7V3h8v4M2 12h20M10 12v2h4v-2',
    sliders:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    spark:'M10 3Q10 12 2 13q8 1 8 9 1-8 9-9-8-1-9-10ZM19 2v6m-3-3h6',
    undo:'M10 4L3 11l7 7M4 11h11q6 0 6 8', close:'M6 6l12 12M6 18L18 6',
  }
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path[icon]}"/></svg>`
}

// A local illustration for the saved Portland search.
function portlandSkyline() {
  return `<svg class="jr-sky" aria-hidden="true" viewBox="0 0 500 200">
    <circle cx="319" cy="90" r="80" fill="#00f0a0"/>
    <g stroke="#121814" stroke-width="2" stroke-linejoin="round">
      <path fill="white" d="M44 159L156 109l24-5 47-24 19 4 31-19 18-2 25-33 19 19 9 19 10 4 16 17 69 49 55 26"/>
      <path fill="#121814" d="M320 30l-9 29-23 26 22-14-12 27 27-34 15 17-8-24 18 18-11-26z"/>
      <path fill="none" d="M235 103l39-16 18-17m76 20 30 25m-98-20-27 22M128 48q7-2 13 5 0-6 8-8m26 14q6-3 11 4 2-6 9-6M398 26q6-1 11 5 3-7 10-7"/>
      <path fill="#a5f9c9" d="M0 171l22-6 41 1 60-24 32 4 70-17 46 7 67-31 39 12 37-5 86 41v33H0z"/>
      <path fill="#ecffe0" d="M56 166v-35h13v-17h9v18h9v32h19v-29h18v30h9v-13h14v15h190v-27h17v22h8v-48h14v-10h7v12h9v47h5v-35h20v34h15v-20h8v36H56z"/>
      <g fill="#111">${[19,42,95,121,428,452,475,490].map((x,i)=>`<path transform="translate(${x} 176) scale(${[.68,1,.4,.35,.55,1.1,.83,.6][i]})" d="M0-77l-10 31 5-2-10 26 7-3-12 23H20L8-25l7 3-10-26 5 2Z"/>`).join('')}</g>
      <path fill="none" stroke-width="3" d="M30 164Q109 157 151 72Q233 198 315 72Q372 161 466 164"/>
      ${Array.from({length:15},(_,i)=>`<path d="M${163+i*10} ${135-51*((i-7)/7)**2}V166"/>`).join('')}
      ${[151,315].map(x=>`<path transform="translate(${x} 0)" fill="#fff" stroke-width="3" d="M-9 182V70l3-10 3 10v16h6V70l3-10 3 10v112H3v-71l-3-8-3 8v71Z"/>`).join('')}
      <path fill="#121814" d="M0 170l139-7h188l173 7v5l-173-6H139L0 175z"/>
      <path stroke-linecap="round" d="M43 182h75m-30 6h55m40-8h80m-48 7h71m-35 7h41m48-14h126m-95 7h62"/>
    </g></svg>`
}
function portlandMark(id) {
  const paths = {
    field:'M5 32L19 7l7 12 5-7 12 20H31l-6-10-6 10Zm12 5h20v5H17z',
    paper:'M6 7h36L6 43V30l14-14H6zm15 35 21-21v12l-9 9z',
    north:'M5 41V7h8l21 20V7h9v34h-8L14 21v20z',
    orbit:'M24 4a20 20 0 1 1-20 20H14a10 10 0 1 0 10-10ZM4 4h13v13H4z',
  }
  return `<svg class="jr-logo jr-${id}" viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="${paths[id]}"/></svg>`
}
function portlandSchedule(job) {
  if (job.days === null) return 'On-site days unknown'
  if (job.days === 0) return 'Remote in Oregon'
  return job.days + ' days on site'
}
function portlandList({flow,ux}, includeHidden = false) {
  return portlandJobs.filter(job => {
    const hidden = flow.hidden.some(record => record.id === job.id)
    if (flow.list === 'Hidden') return hidden
    if ((!includeHidden && hidden) || (flow.list === 'Saved' && !flow.saved.includes(job.id))) return false
    return (!flow.model || (job.days === 0 ? 2 : 1) === flow.model) &&
      (!flow.level || job.level === portlandFilters.level[flow.level]) &&
      (!ux || !flow.limit || (job.days !== null && job.days <= 3))
  })
}
function portlandCard(job, state, first) {
  const {flow,ux,alternate} = state
  const {id,title,company,days,skill,work,detail,gap} = job
  const saved = flow.saved.includes(id)
  const expanded = flow.details.includes(id)
  const hidden = flow.list === 'Hidden'
  const status = days === null ? 'Ask about on-site days' : days > 3 ? 'Over your 3-day limit' : 'Fits your schedule'
  return `<section class="jr-card" data-job="${id}" aria-labelledby="jr-${id}">
    <div class="jr-row">${portlandMark(id)}
      <div class="jr-title"><h4 id="jr-${id}" tabindex="-1">${title}</h4><div>${company} · ${job.posted}</div></div>
      <div class="jr-ring" style="--fit:${job.score}%"><b>${job.score}%</b>Match</div>
    </div>
    <div class="jr-meta"><span>${portlandIcon('pin')}Portland, OR</span><span>${days === 0 ? 'Remote' : 'Hybrid'}</span><span>${job.level}</span><span>${job.pay}</span></div>
    ${ux && !hidden ? `<div class="jr-reason">${portlandIcon('spark')}<span>${skill}</span><span class="jr-status">${status}</span></div>` : ''}
    ${ux && alternate && !hidden ? `<div class="jr-evidence"><b>${work}</b><p>${detail}</p><p><b>To check</b> · ${gap}</p><p><b>Schedule</b> · ${portlandSchedule(job)}.</p></div>` : ''}
    ${expanded ? `<div class="jr-description"><strong>About the role</strong><p>${job.summary}</p><p>Full-time · ${portlandSchedule(job)} · Annual salary in USD</p></div>` : ''}
    ${flow.error === id ? `<div class="jr-error" role="alert">Couldn’t hide this job. It’s still in your list.<button data-retry>Retry</button></div>` : ''}
    <div class="jr-actions">
      <button class="jr-dark" data-details aria-expanded="${expanded}">${expanded ? 'Close job' : 'View job'}${portlandIcon('down')}</button>
      ${hidden ? '<button data-restore>Restore</button>' : `<button data-save aria-pressed="${saved}">${portlandIcon('save')}${saved ? 'Saved' : 'Save'}</button>
      <button class="jr-quiet" data-dismiss aria-label="${first ? 'Dismiss' : 'Dismiss ' + title}">${portlandIcon('close')}Dismiss</button>`}
    </div></section>`
}
function portlandFilter(key,flow) {
  const options = portlandFilters[key]
  const selected = flow[key]
  return `<div class="jr-filter"><button data-filter="${key}" aria-controls="jr-${key}" aria-expanded="false">${portlandIcon(key)}${options[selected]}${portlandIcon('down')}</button>
    <div class="jr-pop" id="jr-${key}" role="group" aria-label="${options[0]}" hidden>
      ${options.map((option,i)=>`<button data-option="${i}" aria-pressed="${i===selected}">${option}${i===selected ? portlandIcon('tick') : ''}</button>`).join('')}
    </div></div>`
}
function portlandPage(state, labels) {
  const { flow, ux, alternate } = state
  if (!flow.list) Object.assign(flow,{list:'Matches',saved:[],hidden:[],details:[],model:0,level:0,limit:false})
  const jobs = portlandList(state)
  const hidden = flow.list === 'Hidden'
  const last = flow.hidden.at(-1)
  const filtered = flow.model || flow.level || (ux && flow.limit)
  const savedCount = flow.saved.filter(id => !flow.hidden.some(record => record.id === id)).length
  const notice = last && !hidden ? `<div class="jr-notice" role="status">
    <span>${flow.hidden.length} job${flow.hidden.length===1?'':'s'} hidden · ${last.company}</span>
    ${ux ? `<button data-undo>${portlandIcon('undo')}Undo dismissal</button>` : '<button data-list="Hidden">View hidden</button>'}</div>` : ''
  const groups = flow.list === 'Matches' ? ['New matches','Previously viewed'] : [flow.list + ' jobs']
  const sections = groups.map((group,i) => {
    const members = jobs.filter(job => groups.length === 1 || !!job.reviewed === !!i)
    return members.length ? `<div class="jr-group"><h3>${group}<span>${members.length}</span></h3>
      ${members.map(job=>portlandCard(job,state,job === jobs[0])).join('')}</div>` : ''
  }).join('')
  const hiddenMatches = !hidden && !jobs.length && portlandList(state,true).length > 0
  const empty = hiddenMatches ? 'All matching jobs are hidden.' : hidden ? 'No hidden jobs.' :
    flow.list === 'Saved' && !flow.saved.length ? 'No saved jobs yet.' : 'No jobs match these filters.'
  const recovery = hiddenMatches ? '<button data-list="Hidden">Review hidden jobs</button>' :
    filtered && !hidden && (flow.list !== 'Saved' || flow.saved.length) ?
      '<button data-clear>Clear all filters</button>' : '<button data-list="Matches">Back to matches</button>'
  return `<div class="work jr-board">
    <div class="brandbar"><strong><svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#00f0a0" d="M5 8h31v29L24 25 13 36 3 26l12-11z"/><path d="M11 9h17v16M28 9 9 28" stroke="black" stroke-width="5" fill="none"/></svg>Jobright</strong>
      <div class="jr-lists" role="group" aria-label="Job lists">${['Matches','Saved','Hidden'].map((list,i)=>`<button data-list="${list}" aria-pressed="${flow.list===list}">${list}${i ? ` <span>${i===1?savedCount:flow.hidden.length}</span>` : ''}</button>`).join('')}</div>
      <button class="jr-dark" data-view="info">${portlandIcon('sliders')}Search preferences</button></div>
    <div class="jr-hero"><div class="jr-wrap">${portlandSkyline()}
      <div class="jr-kicker">SAVED SEARCH <i></i> FULL-TIME</div>
      <h2>Design roles in Portland</h2>
      ${hidden ? '<p>Restore a role to its original list and review it again.</p>' : `<div class="jr-filters">${portlandFilter('model',flow)}${portlandFilter('level',flow)}
       ${ux ? `<button data-limit aria-pressed="${flow.limit}"><span aria-hidden="true">${flow.limit ? portlandIcon('tick') : ''}</span>Fits my schedule</button>` : ''}
       ${filtered ? '<button data-clear>Clear filters</button>' : ''}</div>`}</div></div>
    <div class="jr-band"><div class="jr-wrap"><span role="status"><b>${jobs.length} ${jobs.length===1?'job':'jobs'}</b> · Highest match first</span>
      ${ux && !hidden && jobs.length ? `<button data-alternate aria-expanded="${alternate}">${portlandIcon('spark')}${alternate ? labels.undo : labels.action}</button>` : ''}</div></div>
    <div class="jr-wrap jr-results">
      ${notice}
      ${ux && !hidden ? '<div class="jr-guide decision-note">Schedule preference · Up to 3 days on site per week</div>' : ''}
      ${sections || `<div class="jr-empty" role="status"><h3>${empty}</h3>${recovery}</div>`}
      <div class="jr-foot">Sample jobs and portfolio · Changes last until you reload.</div>
    </div></div>`
}

function bindPortland(scene,state,draw) {
  const root = scene.querySelector('.jr-board')
  const {flow} = state
  const selectedList = '.jr-lists [aria-pressed=true]'
  const inJob = (id,action='h4') => `[data-job="${id}"] ${action}`
  function redraw(selector, top) {
    draw()
    const target = scene.querySelector(selector) || scene.querySelector('[data-undo], .jr-notice button, .jr-empty button') || scene.querySelector(selectedList)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    const notice = scene.querySelector('.jr-notice')
    const inset = (notice && !notice.contains(target) ? notice.offsetHeight : 0) + 80
    if (top != null && top >= inset && top + rect.height <= innerHeight) window.scrollBy(0,rect.top - top)
    else if (rect.top < inset || rect.bottom > innerHeight) target.scrollIntoView({block:'center'})
  }
  function closeFilters() {
    for (const button of root.querySelectorAll('[data-filter]')) {
      button.setAttribute('aria-expanded','false')
      button.nextElementSibling.hidden = true
    }
  }
  function openFilter(button) {
    closeFilters()
    button.setAttribute('aria-expanded','true')
    const panel = button.nextElementSibling
    panel.hidden = false
    panel.querySelector('[aria-pressed=true]').focus({preventScroll:true})
    if (panel.getBoundingClientRect().bottom > innerHeight) panel.scrollIntoView({block:'nearest'})
  }
  const outside = event => {
    const active = root.querySelector('[data-filter][aria-expanded=true]')
    if (active && !active.parentElement.contains(event.target)) closeFilters()
  }
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
  root.onkeydown = event => {
    const filter = event.target.closest('.jr-filter')
    if (event.isComposing) return
    const trigger = filter?.querySelector('[data-filter]')
    if (event.key === 'Escape') {
      if (trigger?.getAttribute('aria-expanded') === 'true') {
        closeFilters()
        trigger.focus()
      } else {
        const detail = event.target.closest('[data-job]')?.querySelector('[data-details][aria-expanded=true]')
        if (detail) detail.click()
        else if (root.querySelector('[data-alternate][aria-expanded=true]')) root.querySelector('[data-alternate]').click()
        else return
      }
      event.preventDefault()
    } else if (filter && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
      event.preventDefault()
      if (trigger === event.target) return openFilter(trigger)
      const items = [...filter.querySelectorAll('[data-option]')]
      const next = items.indexOf(event.target) + (event.key === 'ArrowDown' ? 1 : -1)
      items[event.key === 'Home' ? 0 : event.key === 'End' ? items.length-1 : (next+items.length)%items.length].focus()
    }
  }
  const toggle = (items,id) => items.includes(id) ? items.filter(key=>key!==id) : [...items,id]
  root.onclick = event => {
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    const id = button.closest('[data-job]')?.dataset.job
    const jobs = portlandList(state)
    const index = jobs.findIndex(job => job.id === id)
    const neighbor = jobs[index+1] || jobs[index-1]
    if (d.filter) return button.nextElementSibling.hidden ? openFilter(button) : closeFilters()
    if ('option' in d) {
      const key = button.closest('.jr-filter').querySelector('[data-filter]').dataset.filter
      flow[key] = Number(d.option)
      return redraw(`[data-filter="${key}"]`)
    }
    if ('limit' in d) {
      flow.limit = !flow.limit
      return redraw('[data-limit]')
    }
    if ('clear' in d) {
      Object.assign(flow,{level:0,model:0,limit:false})
      return redraw('[data-filter=model]')
    }
    if (d.list) {
      flow.list = d.list
      return redraw(selectedList)
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return redraw('[data-alternate]')
    }
    if ('details' in d) {
      flow.details = toggle(flow.details,id)
      return redraw(inJob(id,'[data-details]'))
    }
    if ('save' in d) {
      flow.saved = toggle(flow.saved,id)
      return redraw(flow.list === 'Saved' ? inJob(neighbor?.id) : inJob(id,'[data-save]'))
    }
    if ('dismiss' in d || 'retry' in d) {
      // A local write failure is attached to one record. No list change precedes success.
      if (id === 'orbit' && !flow.retried) {
        flow.error = id
        flow.retried = true
        return redraw(inJob(id,'[data-retry]'))
      }
      if (flow.error === id) delete flow.error
      const {list,level,model,limit} = flow
      flow.hidden.push({id,company:jobs[index].company,filters:{list,level,model,limit},
        top:root.querySelector(inJob(id,'[data-dismiss]')).getBoundingClientRect().top,
        expanded:flow.details.includes(id),fit:state.alternate})
      flow.details = flow.details.filter(key=>key!==id)
      return redraw(neighbor ? inJob(neighbor.id) : '.jr-notice button')
    }
    if ('undo' in d || 'restore' in d) {
      const record = 'undo' in d ? flow.hidden.pop() : flow.hidden.splice(flow.hidden.findIndex(item=>item.id===id),1)[0]
      Object.assign(flow,record.filters)
      flow.details = flow.details.filter(key=>key!==record.id)
      if (record.expanded) flow.details.push(record.id)
      state.alternate = record.fit
      return redraw(inJob(record.id,'[data-dismiss]'),record.top)
    }
  }
  return () => {
    document.removeEventListener('pointerdown',outside)
    document.removeEventListener('focusin',outside)
  }
}
