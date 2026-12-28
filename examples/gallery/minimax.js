// All capabilities belong to the fictional Aurora production brief.
const studioFamilies = [
  {name:'Video', task:'Product film', prompt:'Orbit the silver camera in one continuous pass. End on the shutter dial.',
    models:[
      {name:'Motion XL', input:'Text or image', limit:15, formats:['MP4','MOV'], crops:['16:9','9:16'], unknown:['WebM']},
      {name:'Motion S', input:'Text', limit:8, formats:['MP4'], crops:['16:9']},
    ]},
  {name:'Text', task:'Launch copy', prompt:'Introduce the Aurora camera in one short headline and a product description.',
    models:[{name:'Script Pro',input:'Product notes',output:'Long copy',format:'Markdown'},
      {name:'Script Lite',input:'Keywords',output:'Headlines',format:'Plain text'}]},
  {name:'Music', task:'Soundtrack', prompt:'Instrumental score for a camera reveal with a soft ending.',
    models:[{name:'Score Studio',input:'Mood and pace',output:'Full score',format:'WAV'},
      {name:'Score Loop',input:'Style notes',output:'Loop',format:'MP3'}]},
  {name:'Speech', task:'Voice-over', prompt:'Read the Aurora launch tagline in a measured, conversational voice.',
    models:[{name:'Voice HD',input:'Script',output:'Narration',format:'WAV'},
      {name:'Voice Cast',input:'Dialogue',output:'Two voices',format:'MP3'}]},
]
const studioBrief = {seconds:12,format:'MP4',crop:'16:9'}

function studioArt(i) {
  const repeat = (count,part)=>Array.from({length:count},(_,n)=>part(n)).join('')
  const art = [
    () => repeat(14,n=>`<rect x="${44+n*10}" y="${18+n*2}" width="101" height="122" rx="17" transform="rotate(${n*2-24} ${94+n*10} 82)" fill="url(#mx-glass)" stroke="#d5fcff" stroke-opacity=".7"/>`) +
      '<path d="M131 58 Q131 52 137 55 L178 80 Q184 84 178 88 L137 113 Q131 116 131 110Z" fill="white"/>',
    () => repeat(40,n=>`<path d="M-12 ${55+n*3} C88 ${210-n*3} 160 ${-122+n*5} 316 ${44+n*3}" stroke="white" stroke-opacity="${.35+n*.012}" fill="none" stroke-width="1.6"/>`),
    () => repeat(38,n=>`<ellipse cx="${75+n*4}" cy="${86+23*Math.sin(n/6)}" rx="37" ry="58" transform="rotate(${n*5} ${75+n*4} 86)" stroke="white" stroke-opacity=".7" stroke-width="1.5" fill="none"/>`),
    () => repeat(39,n=>{
      const h=7+Math.sin(n/38*Math.PI)*(23+39*Math.cos(n/4)**2)
      return `<path d="M${17+n*7} ${82-h}v${h*2}" stroke="white" stroke-width="4.5" stroke-linecap="round" opacity="${.55+.4*Math.sin(n/12)}"/>`
    }),
  ]
  return `<svg class="mx-art" aria-hidden="true" viewBox="0 0 300 175">
    ${i===0?'<defs><linearGradient id="mx-glass" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#0e4eff" stop-opacity=".46"/><stop offset="1" stop-color="#91edff" stop-opacity=".74"/></linearGradient></defs>':''}
    ${art[i]()}</svg>`
}

function studioFit(model,request) {
  const {seconds,format,crop} = request
  const reasons = []
  if (!model.formats.includes(format))
    reasons.push(format + (model.unknown?.includes(format) ? ' unverified' : ' unsupported'))
  if (!model.crops.includes(crop)) reasons.push(crop+' unsupported')
  const margin = model.limit-seconds
  return {reasons,margin,eligible:!reasons.length && margin>=0}
}

function studioMargin(margin) {
  return margin===0 ? 'Exact fit' : Math.abs(margin)+' s '+(margin<0?'short':'spare')
}

function studioTimeline(models,seconds,preview) {
  const scale = Math.max(seconds,...models.map(m=>m.limit))
  return `<div class="mx-timing" aria-label="Continuous take comparison">
    <div class="mx-scale"><strong>${preview?'Preview':'Target'} · ${seconds} s</strong><span>0 s</span><span>${scale} s</span></div>
    ${models.map(m=>`<div class="mx-scale"><b>${m.name}</b>
      <div class="mx-track" aria-hidden="true"><i style="width:${100*m.limit/scale}%"></i><em style="left:${100*seconds/scale}%"></em></div>
      <span>${studioMargin(m.limit-seconds)}</span></div>`).join('')}
    <small>The line marks the end of the shot.${preview?' Apply the duration to check model eligibility.':''}</small></div>`
}

function studioPage(state,labels) {
  const {flow,step,ux} = state
  flow.family ??= 0
  flow.request ??= {...studioBrief}
  const family = studioFamilies[flow.family]
  const video = flow.family===0
  const {format,crop,seconds} = flow.request
  const timeline = video && ux && state.alternate
  const checking = !!step
  const request = {...flow.request,seconds:checking?seconds:0}
  const results = video ? family.models.map(m=>studioFit(m,request)) : []
  const count = results.filter(r=>r.eligible).length
  const decision = video && ux && checking
    ? `<div class="mx-decision decision-note" role="status">
        <strong>${count===0?'No matching model':count===1?'1 model fits':'Both models fit'}</strong>
        <span>${count===0?'Edit the requirements or review the limits below.':count===1?family.models[results.findIndex(r=>r.eligible)].name+' covers the full shot.':'Choose by input type or format.'}</span>
        ${flow.undo?'<button data-undo>Undo duration change</button>':''}
      </div>` : ''
  const rows = family.models.map((model,i)=>{
    const fit = results[i]
    const disabled = video && !fit.eligible
    const margin = fit?.margin
    const status = []
    if (video) {
      if (margin<0) status.push('Limit exceeded')
      if (ux && checking) status.push(studioMargin(margin))
      status.push(...fit.reasons)
    }
    const change = ux && video && margin<0 && !fit.reasons.length
    return `<div class="mx-row" role="row">
      <div role="rowheader"><strong>${model.name}</strong> <small>${model.input}</small></div>
      <div role="cell"><small class="mx-label" aria-hidden="true">${video?'One take':'Output'}</small>${video?model.limit+' s max':model.output}</div>
      <div role="cell"><small class="mx-label" aria-hidden="true">Format</small>${video?model.formats.join(' · ')+' <small>'+model.crops.join(' · ')+'</small>':model.format}</div>
      <div role="cell" class="mx-status ${disabled?'mx-blocked':''}">${status.length?status.join(' <br>'):'Available'}</div>
      <div role="cell">${change?`<button data-shorten="${i}">Use ${model.limit} s</button>`:
        `<button data-trial="${i}" aria-label="Review ${model.name} trial" ${disabled?'disabled':''}>Review trial</button>`}</div>
      </div>`
  }).join('')
  return `<div class="work mx-library">
    <div class="brandbar"><div class="mx-inner mx-top">
      <strong><svg aria-hidden="true" viewBox="0 0 42 30"><path d="M2 22L10 7l10 15L31 7l9 15M4 8l8 14L22 7l9 15 7-14" fill="none" stroke="currentColor" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round"/></svg>MiniMax</strong>
      <button data-view="info">Shot brief</button>
      <button data-plan class="mx-dark">My trial${flow.saved?' (1)':''}</button>
    </div></div>
    <div class="mx-inner mx-content">
      <h2>Model library</h2>
      <p class="mx-intro">Choose a model for the Aurora camera launch.</p>
      <div class="mx-families" role="group" aria-label="Output type">
        ${studioFamilies.map((item,i)=>`<button data-family="${i}" aria-label="${item.name}" aria-pressed="${i===flow.family}">
          ${studioArt(i)}<span>${item.name}</span><small>${item.task}</small><b aria-hidden="true">${i===flow.family?'✓':'↗'}</b>
        </button>`).join('')}
      </div>
      <div class="mx-head">
        <div><h3>${family.name} models</h3>
        <p>${video?`${format} · ${crop} · ${checking?seconds+' s continuous':'Any duration'}`:family.task+' · '+family.models.length+' options'}</p></div>
        ${video?`<div class="mx-actions">
          <button data-edit>Edit requirements</button>
          ${ux?`<button data-alternate aria-pressed="${timeline}">${timeline?labels.undo:labels.action}</button>`:''}
          <button data-duration class="${step?'':'mx-dark'}">${step?'Clear duration':'Require '+seconds+' seconds'}</button>
        </div>`:''}
      </div>
      ${decision}
      ${timeline?studioTimeline(family.models,seconds,!step):''}
      <div class="mx-matrix" role="table" aria-label="${family.name} models">
        <div class="mx-row mx-titles" role="row">${['Model & input',video?'One take':'Output','Format','Compatibility','Trial'].map(t=>'<span role="columnheader">'+t+'</span>').join('')}</div>
        ${rows}
      </div>
      <div class="mx-foot">Sample models and limits · Trial plans stay on this page until reload.</div>
    </div>
    <dialog aria-labelledby="mx-title"></dialog>
  </div>`
}

function bindStudio(scene,state,draw) {
  const root = scene.querySelector('.mx-library')
  const dialog = root.querySelector('dialog')
  const {flow} = state
  const family = studioFamilies[flow.family]
  const refresh = selector => {
    const scroll = root.querySelector('.mx-families').scrollLeft
    draw()
    const strip = scene.querySelector('.mx-families')
    strip.scrollLeft = scroll
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    if (strip.contains(target)) target.scrollIntoView({block:'nearest',inline:'nearest'})
    const rect = target.getBoundingClientRect()
    if (rect.top<0 || rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  function open(title,contents,confirm) {
    dialog.innerHTML = `<form novalidate>
      <h3 id="mx-title">${title}</h3>
      ${contents}
      <p class="mx-error" role="alert"></p>
      <div class="mx-end">
      <button type="button" data-close>${confirm?'Cancel':'Close'}</button>
      ${confirm?`<button class="mx-dark" type="submit">${confirm}</button>`:''}
      </div></form>`
    dialog.querySelector('[data-close]').onclick = ()=>dialog.close()
    const form = dialog.querySelector('form')
    if (dialog.open) {
      dialog.scrollTop = 0
      dialog.querySelector('[data-close]').focus()
    } else dialog.showModal()
    return form
  }
  const invalid = (field,message)=>{
    const error = dialog.querySelector('.mx-error')
    field.closest('label').after(error)
    error.id = 'mx-validation'
    error.textContent = message
    field.setAttribute('aria-describedby',error.id)
    field.setAttribute('aria-invalid','true')
    field.focus()
  }
  const duration = (value,max)=>`<label>Duration in seconds
    <input autofocus name="seconds" type="number" value="${value}" min="1" max="${max}" step="1" required inputmode="numeric">
    <small>Whole seconds from 1 to ${max}</small></label>`
  function edit() {
    const choices = (title,key,options)=>`<fieldset><legend>${title}</legend>
      ${options.map(option=>`<button type="button" data-choice="${key}" aria-pressed="${flow.request[key]===option}">${option}</button>`).join('')}
      </fieldset>`
    const draft = {...flow.request}
    const form = open('Video requirements',duration(draft.seconds,30)+
      choices('File format','format',['MP4','MOV','WebM'])+
      choices('Aspect ratio','crop',['16:9','9:16']),'Apply')
    for (const option of form.querySelectorAll('[data-choice]')) {
      option.onclick = ()=>{
        draft[option.dataset.choice] = option.textContent
        for (const sibling of option.parentElement.querySelectorAll('button'))
          sibling.setAttribute('aria-pressed',String(sibling===option))
      }
    }
    form.onsubmit = e=>{
      e.preventDefault()
      const input = form.elements.seconds
      if (!input.validity.valid) return invalid(input,'Enter a whole duration from 1 to 30 seconds.')
      flow.request = {...draft,seconds:input.valueAsNumber}
      flow.undo = null
      state.step = 1
      state.alternate = state.ux
      dialog.close()
      refresh('[data-edit]')
    }
  }
  function plan(justSaved = false) {
    const saved = flow.saved
    if (!saved) return open('My trial','<p>No trial saved yet. Choose a compatible model and review its settings.</p>')
    open(justSaved?'Trial saved':'My trial','<p class="mx-summary"></p><p class="mx-direction"></p><a download="aurora-trial.json">Download plan ↓</a>')
    dialog.querySelector('.mx-summary').textContent = describe(saved)
    dialog.querySelector('.mx-direction').textContent = saved.direction
    dialog.querySelector('a').href = 'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(saved,null,2))
  }
  function describe(item) {
    return [item.model,item.family,item.format,item.crop,item.seconds && item.seconds+' s continuous'].filter(Boolean).join(' · ')
  }
  function review(index) {
    const model = family.models[index]
    const video = flow.family===0
    const unconstrained = video && !state.step
    const trial = {family:family.name,model:model.name,format:model.format}
    if (video) {
      Object.assign(trial,flow.request)
      if (unconstrained) delete trial.seconds
    }
    const form = open('Review trial',`<p>${describe(trial)}</p>
      ${unconstrained?duration('',model.limit):''}
      <label>Direction<textarea name="direction" rows="4" required></textarea></label>
      <small>Save a local plan. No media will be generated.</small>`,
      flow.saved?'Replace trial':'Save trial')
    const field = form.elements.direction
    field.value = flow.saved?.model===model.name ? flow.saved.direction : family.prompt
    form.onsubmit = e=>{
      e.preventDefault()
      if (unconstrained) {
        const input = form.elements.seconds
        if (!input.validity.valid) return invalid(input,'Enter a whole duration from 1 to '+model.limit+' seconds.')
        trial.seconds = input.valueAsNumber
      }
      if (!field.value.trim()) return invalid(field,'Enter a direction for this trial.')
      flow.saved = {...trial,direction:field.value.trim()}
      root.querySelector('[data-plan]').textContent = 'My trial (1)'
      plan(true)
    }
  }
  dialog.oninput = e=>{
    if (e.target.hasAttribute('aria-invalid')) {
      e.target.removeAttribute('aria-invalid')
      e.target.removeAttribute('aria-describedby')
      dialog.querySelector('.mx-error').textContent = ''
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    if (dialog.contains(button)) return
    const data = button.dataset
    if ('edit' in data) return edit()
    if ('plan' in data) return plan()
    if ('trial' in data) return review(Number(data.trial))
    if ('family' in data) {
      flow.family = Number(data.family)
      return refresh('[data-family="'+flow.family+'"]')
    }
    if ('alternate' in data) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('duration' in data) {
      state.step = state.step ? 0 : 1
      state.alternate = state.ux && !!state.step
      flow.undo = null
      return refresh('[data-duration]')
    }
    if ('shorten' in data) {
      flow.undo = {seconds:flow.request.seconds,step:state.step}
      flow.request.seconds = family.models[data.shorten].limit
      state.step = 1
      return refresh('[data-undo]')
    }
    if ('undo' in data) {
      flow.request.seconds = flow.undo.seconds
      state.step = flow.undo.step
      flow.undo = null
      return refresh('[data-edit]')
    }
  }
}
