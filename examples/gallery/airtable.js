function storyArt(id) {
  const scene = id===31?`
    <rect width="480" height="208" fill="#aa2d00"/>
    <circle cx="240" cy="104" r="82" fill="#fcab79"/>
    <g fill="none" stroke="#f5e9d4" stroke-width="2" transform="rotate(-18 240 104)">
      ${[32,46,60,74].map(r=>`<ellipse cx="240" cy="104" rx="${160+r/2}" ry="${r}"/>`).join('')}
    </g>
    <circle cx="345" cy="28" r="14" fill="#181d26"/><circle cx="147" cy="158" r="19" fill="#f4d35e"/>`:`
    <rect width="480" height="208" fill="#a8d8c4"/>
    <circle cx="314" cy="84" r="52" fill="#f4d35e"/>
    <path fill="#0a2e0e" d="M0 24Q100 38 222 151Q380 53 480 77V208H0Z"/>
    <path fill="#f5e9d4" d="M0 169Q138 94 354 167L480 186V208H0Z"/>
    <path fill="#181d26" d="M0 204Q250 188 480 97V208H0Z"/>
    <path fill="#fcab79" d="M0 208Q145 170 220 204L280 208Z"/>`
  return `<svg viewBox="0 0 480 208" aria-hidden="true">${scene}</svg>`
}

function storyBase(state,labels) {
  const {flow:f,step,ux} = state
  f.stories ??= [
    {id:31,title:'Orbit',owner:'Casey',stage:'In review'},
    {id:32,title:'Valley',owner:'Jo',stage:'Draft'},
  ]
  f.id ??= 31
  const current = f.stories.find(row=>row.id===f.id)
  const shown = f.stories.filter(row=>!f.filter||row.stage==='In review')
  const hidden = !shown.includes(current)
  const editing = current.draft!==undefined
  const safe = value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const approved = current.stage==='Approved'
  const ambiguous = f.stories.some(row=>row!==current&&row.title===current.title)
  const approval = approved?(labels?.undo??'Undo approval'):'Approve '+(ambiguous?'#'+current.id:safe(current.title))
  return `<section class="work at-base">
    <div class="brandbar"><strong>Airtable</strong><button data-view="info">Publication notes</button></div>
    <div class="at-body">
      <span>Summer issue / Stories</span><h2>Editorial calendar</h2>
      <div class="at-toolbar">
        <div class="at-switch" role="group" aria-label="Story layout">
          ${['Grid','Gallery'].map((name,index)=>`<button data-layout="${index}" aria-pressed="${step===index}" tabindex="${step===index?0:-1}">${name}</button>`).join('')}
        </div>
        <button data-filter aria-pressed="${!!f.filter}">In review only</button>
      </div>
      <div class="at-line at-row">
        <span role="status">${step?'Gallery view':'Grid view'} · ${shown.length} of 2 records · Selected #${f.id}</span>
        ${ux&&!hidden?`<button data-locate>${editing?'Resume edit':'Go to selected story'}</button>`:''}
      </div>
      ${hidden?`<div class="at-missing">#${current.id} is hidden by the stage filter.
        <button data-reveal>Show selected story</button>
        ${ux&&step?'<button data-grid-return>Locate in grid</button>':''}</div>`:''}
      <div class="${step?'at-cards':'at-rows'}">
        ${!step&&shown.length?'<div class="at-columns"><span>Story</span><span>Record · Stage</span><span>Owner</span></div>':''}
        ${shown.map(row=>`<button data-story="${row.id}" aria-pressed="${row===current}">
          <span class="at-cover">${storyArt(row.id)}<strong>${safe(row.title)}</strong></span>
          <span>#${row.id} · ${row.stage}</span><span>${row.owner}</span>
        </button>`).join('')}
      </div>

      ${!hidden?`<section class="at-selection">
        <div class="at-row"><h3>#${current.id} · ${safe(current.title)}</h3><span>${current.owner} / ${current.stage}</span></div>
        ${editing?`<label>Story title<input data-title type="text" aria-describedby="at-validation"></label>
          <div id="at-validation" role="status">${current.draft.trim()?'Unsaved title':'Enter a title before saving.'}</div>
          <div class="at-row"><button class="at-primary" data-save ${current.draft.trim()?'':'disabled'}>Save title</button><button data-cancel>Cancel edit</button></div>`:
        `<div class="at-row">
          <button data-edit>Edit title</button>
          <div class="decision-note">${current.id===31?
            `<button class="at-primary" data-stage-change ${ux?'data-alternate':''}>${approval}</button>`:
            'Draft · Send for review before approval.'}</div>
        </div>`}
        ${current.error?'<p role="alert">Stage change rejected. The saved stage is unchanged. Try again.</p>':''}
      </section>`:''}
      <div class="at-footer"><span>Local editorial workspace</span>
        ${ux?`<button data-reject aria-pressed="${!!f.reject}">${f.reject?'Allow stage changes':'Reject next stage change'}</button>`:''}
        <button data-start>Reset example</button>
      </div>
    </div>
  </section>`
}

function bindStoryBase(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.at-base')
  const current = f.stories.find(row=>row.id===f.id)
  const field = root.querySelector('[data-title]')
  if (field) {
    field.value = current.draft
    field.oninput = event=>{
      event.stopPropagation()
      current.draft = field.value
      root.querySelector('[data-save]').disabled = !field.value.trim()
      root.querySelector('#at-validation').textContent = field.value.trim()?'Unsaved title':'Enter a title before saving.'
    }
  }
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = event=>{
    if (event.isComposing||event.keyCode===229) return
    const keys = {ArrowLeft:1-state.step,ArrowRight:1-state.step,Home:0,End:1}
    if (event.target.matches('[data-layout]')&&Object.hasOwn(keys,event.key)) {
      event.preventDefault()
      root.querySelector('[data-layout="'+keys[event.key]+'"]').click()
    }
    if (field&&event.target===field&&['Enter','Escape'].includes(event.key)) {
      event.preventDefault()
      root.querySelector(event.key==='Enter'?'[data-save]':'[data-cancel]').click()
    }
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn||btn.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = btn.dataset
    if ('layout' in d) {
      state.step = Number(d.layout)
      return render('[data-layout="'+state.step+'"]')
    }
    if ('gridReturn' in d) {
      state.step = 0
      f.filter = false
      return render('[data-story="'+f.id+'"]')
    }
    if ('locate' in d) {
      const target = field||root.querySelector('[data-edit]')
      target.focus({preventScroll:true})
      target.scrollIntoView({block:'center'})
      return
    }
    if ('filter' in d||'reveal' in d) {
      f.filter = !f.filter
      return render('filter' in d?'[data-filter]':'[data-story="'+f.id+'"]')
    }
    if ('story' in d) {
      f.id = Number(d.story)
      return render('[data-story="'+f.id+'"]')
    }
    if ('edit' in d) {
      current.draft = current.title
      return render('[data-title]')
    }
    if ('save' in d||'cancel' in d) {
      if ('save' in d&&current.draft.trim()) current.title = current.draft
      delete current.draft
      return render('[data-edit]')
    }
    if ('reject' in d) {
      f.reject = !f.reject
      return render('[data-reject]')
    }
    if ('stageChange' in d&&current.id===31) {
      current.error = !!f.reject
      f.reject = false
      if (!current.error) {
        state.alternate = current.stage!=='Approved'
        current.stage = state.alternate?'Approved':'In review'
      }
      return render(f.filter&&state.alternate?'[data-reveal]':'[data-stage-change]')
    }
    if ('start' in d) {
      state.flow = {}
      state.step = 0
      state.alternate = false
      return render('[data-layout="0"]')
    }
  }
}
