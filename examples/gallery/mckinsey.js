const workSamples = {
  Q1:{counts:[34,27,19]},
  Q2:{counts:[48,32,20]},
  Q3:{shares:[51,28,21]},
}

function hybridSurvey(state,labels) {
  return `<section class="work workforce-study">
    <div class="brandbar"><strong>McKinsey<br>&amp; Company</strong><button data-view="info">Methodology</button></div>
    <div class="study-hero">
      <div><span>Workforce insights　 /　 Quarterly report</span>
        <h2>Changing patterns of work</h2>
        <p>How do teams divide their time between the office and home?</p>
      </div>
      <div class="study-photo" role="img" aria-label="People crossing a sunlit office floor"></div>
    </div>
    <div class="study-main">
      <div class="study-controls"><h3 tabindex="-1">Exhibit 03</h3>
        <div role="group" aria-label="Survey quarter">
          ${Object.keys(workSamples).map(q=>`<button data-quarter="${q}">${q}</button>`).join('')}
        </div>
      </div>
      <h4>Hybrid work is the most common arrangement</h4>
      <div class="study-base" role="status"></div>
      <div class="study-result"></div>
      ${state.ux?'<div class="decision-note" role="status" id="study-counts"></div>':''}
      <div class="study-actions">
        <button data-view-data></button>
        ${state.ux?`<button data-alternate aria-controls="study-counts" data-add="${labels.action}" data-hide="${labels.undo}"></button>`:''}
        <a download>Download CSV</a>
      </div>
      <div class="study-source"></div>
    </div>
  </section>`
}

function bindHybridSurvey(scene,state) {
  const root = scene.querySelector('.workforce-study')
  const find = css=>root.querySelector(css)
  const f = state.flow
  f.quarter ??= 'Q2'
  const countButton = find('[data-alternate]')
  const view = find('[data-view-data]')
  function update() {
    const quarter = f.quarter
    const sample = workSamples[quarter]
    const total = sample.counts?.reduce((sum,n)=>sum+n,0)
    const include = Boolean(countButton && state.alternate && total)
    // Counts are source observations. Never recover them from rounded shares.
    const rows = ['Hybrid','On-site','Remote'].map((name,i)=>({
      name, count:sample.counts?.[i],
      percent:total?100*sample.counts[i]/total:sample.shares[i],
    }))
    const base = total?total+' teams':'Sample size unpublished'
    find('.study-base').textContent = quarter+' · '+base+' · Share of responding teams'
    find('.study-source').textContent = 'Source · Fictional workforce survey, '+quarter+
      (total?'. One unweighted response per team.':'. Only percentages were released.')
    root.querySelectorAll('[data-quarter]').forEach(button=>
      button.setAttribute('aria-pressed',button.dataset.quarter===quarter))
    if (countButton) {
      countButton.disabled = !total
      countButton.textContent = include?countButton.dataset.hide:countButton.dataset.add
      countButton.setAttribute('aria-pressed',include)
      const note = find('.decision-note')
      note.hidden = !include && Boolean(total)
      note.textContent = total?include?rows.map(r=>r.count+' '+r.name.toLowerCase()+' teams').join(' · '):'':
        'Team counts unavailable for '+quarter+'. Choose Q1 or Q2 for a verified sample.'
    }
    const result = find('.study-result')
    if (state.step) {
      result.innerHTML = `<table><caption tabindex="-1">Survey responses · ${quarter}</caption>
        <thead><tr><th scope="col">Arrangement</th><th scope="col">Share</th>${include?'<th scope="col">Teams</th>':''}</tr></thead>
        <tbody>${rows.map(r=>`<tr><th scope="row">${r.name}</th><td>${r.percent}%</td>${include?`<td>${r.count}</td>`:''}</tr>`).join('')}</tbody>
      </table>`
    } else {
      result.innerHTML = rows.map(r=>`<div class="study-row">
        <span>${r.name}</span><div aria-hidden="true"><i style="width:${r.percent}%"></i></div><b>${r.percent}%</b>
      </div>`).join('')
    }
    view.textContent = state.step?'Return to chart':'View exhibit data'
    const download = find('a')
    download.hidden = !state.step
    const csv = [
      ['Quarter','Sample','Arrangement','Share (%)',...(include?['Teams']:[])],
      ...rows.map(r=>[quarter,total??'Unpublished',r.name,r.percent,...(include?[r.count]:[])]),
    ].map(row=>row.join(',')).join('\r\n')
    download.download = 'exhibit-03-'+quarter+'.csv'
    download.href = 'data:text/csv;charset=utf-8,'+encodeURIComponent(csv)
  }
  function switchView() {
    state.step = 1-state.step
    if (state.step && countButton && !f.choseUnit) state.alternate = true
    update()
    const target = find(state.step?'caption':'h3')
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.key==='Escape' && state.step) {
      e.stopPropagation()
      switchView()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    e.stopPropagation()
    if (button===view) return switchView()
    if (button.dataset.quarter) f.quarter = button.dataset.quarter
    else if (button===countButton && !button.disabled) {
      f.choseUnit = true
      state.alternate = !state.alternate
    }
    update()
    button.focus()
  }
  update()
}
