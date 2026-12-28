// Sample inventory for the support pilot, independent of live hardware or provider availability.
const alpineSites = {
  hosted: [
    { name:'Paris', detail:'France · EU', approved:true },
    { name:'Frankfurt', detail:'Germany · EU', approved:true },
    { name:'Montréal', detail:'Canada · Outside EU', approved:false },
  ],
  local: [
    { name:'Lab 01', ram:12, disk:24, supported:true },
    { name:'Lab 02', ram:32, disk:18, supported:true },
    { name:'Archive', ram:24, disk:6, supported:false },
  ],
}
const alpineLimits = {ram:16,disk:8}
function alpineChecks(local,site,confirmed) {
  const capacity = (key,title)=>{
    const delta = site[key]-alpineLimits[key]
    return {
      title, value:site[key]+' / '+alpineLimits[key]+' GB', pass:delta>=0,
      result:delta<0 ? -delta+' GB short' : delta+' GB spare', fraction:site[key]/alpineLimits[key],
    }
  }
  return local ? [
    capacity('ram','Memory'), capacity('disk','Free disk'),
    {title:'Hardware',value:site.name,pass:site.supported,result:site.supported?'Supported':'Unsupported'},
    {title:'Maintenance',value:'Your team',pass:confirmed,result:confirmed?'Confirmed':'Confirm owner'},
  ] : [
    {title:'Region',value:site?.name || 'Unselected',pass:!!site?.approved,result:site ? site.approved?'EU approved':'Outside EU':'Choose region'},
    {title:'Workspace',value:'Support lab',pass:true,result:'Active'},
    {title:'API access',value:'Your team',pass:confirmed,result:confirmed?'Confirmed':'Confirm access'},
  ]
}

function alpinePicker(local,site) {
  const list = local ? alpineSites.local : alpineSites.hosted
  return `<div class="ms-picker">
    <span id="ms-label">${local?'Evaluation host':'Service region'}</span>
    <button data-picker aria-labelledby="ms-label ms-current" aria-expanded="false" aria-controls="ms-options">
      <span id="ms-current">${site?.name || 'Choose a region'}</span>
      <svg aria-hidden="true" viewBox="0 0 20 20"><path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>
    </button>
    <div id="ms-options" role="group" aria-labelledby="ms-label" hidden>
    ${list.map((item,i)=>`<button data-option-site="${i}" aria-pressed="${item===site}">
      <span>${item.name}<small>${local?item.ram+' GB RAM · '+item.disk+' GB free':item.detail}</small></span>
      ${item===site?'<b aria-hidden="true">✓</b>':''}</button>`).join('')}
    </div></div>`
}
function alpineRequirements(local) {
  const steps = local ? [
    ['Provision a host',alpineLimits.ram+' GB RAM and '+alpineLimits.disk+' GB of free disk.'],
    ['Check compatibility','Verify the device against the pilot runtime.'],
    ['Assign maintenance','Your team handles patches, backups and uptime.'],
  ] : [
    ['Select region','The pilot requires an EU location.'],
    ['Verify workspace','Use the active Support lab workspace.'],
    ['Confirm API access','Your team manages access. The provider runs the hardware.'],
  ]
  return `<ol id="ms-steps">${steps.map(([name,copy],i)=>`<li><b>0${i+1}</b><strong>${name}</strong><span>${copy}</span></li>`).join('')}</ol>`
}
function alpineReport(local,site,checks,ux) {
  if (!ux) return `<div class="ms-report">
    <h4>${local?'Host inventory':'Workspace details'}</h4>
    ${(local?[['Memory',site.ram+' GB'],['Free disk',site.disk+' GB'],['Hardware',site.supported?'Supported':'Unsupported']]:
      [['Workspace','Support lab'],['Region',site?.name || 'Unselected'],['Data boundary','EU only']])
      .map(([key,value])=>`<div class="ms-reading"><span>${key}</span><strong>${value}</strong></div>`).join('')}
    </div>`
  const passed = checks.filter(c=>c.pass).length
  return `<div class="ms-report" role="status">
    <h4>Readiness <span>${passed} of ${checks.length} met</span></h4>
    ${checks.map(c=>`<div class="ms-reading ${c.pass?'':'ms-gap'}">
      <span>${c.title}</span><span>${c.value}</span><strong>${c.result}</strong>
      ${c.fraction===undefined?'':`<div class="ms-gauge" aria-hidden="true"><i style="width:${100*Math.min(c.fraction,1)}%"></i></div>`}
    </div>`).join('')}
  </div>`
}
function alpineSelection(state) {
  const {flow,step} = state
  const local = step === 1
  const draft = local ? flow.local : flow.hosted
  const site = (local?alpineSites.local:alpineSites.hosted)[draft.index]
  const confirmed = !!draft.confirmations[draft.index]
  const checks = alpineChecks(local,site,confirmed)
  return {local,draft,site,confirmed,checks}
}
function alpinePage(state,labels) {
  const {flow,ux,alternate} = state
  flow.local ??= {index:0,confirmations:{}}
  flow.hosted ??= {index:-1,confirmations:{}}
  const {local,draft,site,confirmed,checks} = alpineSelection(state)
  const needsSite = checks.slice(0,-1).some(c=>!c.pass)
  const alternatives = local ? alpineSites.local : alpineSites.hosted
  const fallback = alternatives.findIndex(item=>alpineChecks(local,item,true).every(c=>c.pass))
  const revision = ux && needsSite && site && fallback>=0
  const complete = checks.every(c=>c.pass)
  const owner = local?'Your team provisions and maintains the hardware.':'The provider runs the hardware. Your team controls access.'
  const limits = local?`Minimum ${alpineLimits.ram} GB RAM, ${alpineLimits.disk} GB free and a supported device.`:'Use an EU region and an active workspace.'
  return `<div class="work ms-pilot">
    <div class="brandbar"><div class="ms-inner ms-nav">
      <strong><svg viewBox="0 0 35 25" aria-hidden="true">${['1100011','1110111','1011101','1001001','1000001'].map((row,i)=>
        [...row].map((v,j)=>v==='1'?`<rect x="${j*5}" y="${i*5}" width="5" height="5" fill="${['#ffd900','#ffb83e','#ff8a00','#fa520f','#e4380a'][i]}"/>`:'').join('')).join('')}</svg>MISTRAL AI_</strong>
      <span>Support pilot</span><button data-view="info">Project needs</button>
    </div></div>
    <div class="ms-hero"><div class="ms-inner"><h2>Choose your<br>deployment.</h2>
      <p>Plan a model evaluation for your support team.</p></div></div>
    <div class="ms-inner ms-body">
      <div class="ms-controls">
        <div role="group" aria-label="Deployment path">
        ${['Hosted','Self-managed'].map((title,i)=>`<button data-path="${i}" aria-pressed="${state.step===i}">${title}</button>`).join('')}
        </div>
        ${ux?`<button data-alternate aria-expanded="${alternate}" ${alternate?'aria-controls="ms-steps"':''}>${alternate?labels.undo:labels.action}</button>`:''}
      </div>
      ${ux && alternate?alpineRequirements(local):''}
      <div class="ms-setup">
        <div class="ms-form"><h3>${local?'Local prerequisites':'Hosted access'}</h3>
          <p class="ms-owner decision-note">${ux?owner:limits}</p>
          ${alpinePicker(local,site)}
          <label class="ms-confirm"><input type="checkbox" ${confirmed?'checked':''} ${site?'':'disabled'}>
            <span>${local?'Our team can maintain '+site.name:'I have API access for this region'}</span></label>
        </div>
        <div class="ms-results">
          ${alpineReport(local,site,checks,ux)}
          <div class="ms-actions">
            ${revision?`<button data-fix="${fallback}">Use ${alternatives[fallback].name}</button>`:
              ux && draft.previous!==undefined?'<button data-undo>Undo switch</button>':''}
            <button class="ms-primary" data-review>${ux&&!complete?'Check setup':'Review plan'}<span aria-hidden="true">→</span></button>
          </div>
        </div>
      </div>
      <div class="ms-feedback" role="alert" hidden></div>
    </div>
    <div class="ms-stripe"></div>
    <div class="ms-bottom"><div class="ms-inner ms-footer">Sample infrastructure · Planning only · No resources will be created.</div></div>
    <dialog aria-labelledby="ms-title"></dialog>
  </div>`
}

function bindPilotSetup(scene,state,draw) {
  const root = scene.querySelector('.ms-pilot')
  const find = selector=>root.querySelector(selector)
  const picker = find('[data-picker]')
  const options = find('#ms-options')
  const dialog = find('dialog')
  const {draft,site,local,checks} = alpineSelection(state)
  const refresh = selector=>{
    draw()
    const focus = scene.querySelector(selector)
    focus.focus({preventScroll:true})
    const rect = focus.getBoundingClientRect()
    if (rect.top<0 || rect.bottom>innerHeight) focus.scrollIntoView({block:'center'})
  }
  function menu(show,restore=false) {
    picker.setAttribute('aria-expanded',String(show))
    options.hidden = !show
    if (show) {
      options.style.maxHeight = ''
      const bounds = picker.getBoundingClientRect()
      const above = bounds.top>innerHeight-bounds.bottom && bounds.bottom+options.offsetHeight+12>innerHeight
      options.classList.toggle('ms-above',above)
      options.style.maxHeight = Math.max(100,(above?bounds.top:innerHeight-bounds.bottom)-14)+'px'
      const active = options.querySelector('[aria-pressed=true]') || options.firstElementChild
      active.focus()
    } else if (restore) picker.focus()
  }
  const resized = ()=>{ if (!options.hidden) menu(false,true) }
  window.addEventListener('resize',resized)
  const dismiss = e=>{
    if (!options.hidden && !find('.ms-picker').contains(e.target)) menu(false)
  }
  document.addEventListener('pointerdown',dismiss)
  document.addEventListener('focusin',dismiss)
  root.onkeydown = e=>{
    if (options.hidden) {
      if (e.target===picker && ['ArrowUp','ArrowDown'].includes(e.key)) {
        e.preventDefault()
        menu(true)
      }
      return
    }
    const items = [...options.children]
    const index = items.indexOf(e.target)
    const end = items.length-1
    const next = {ArrowDown:index===end?0:index+1,ArrowUp:index<=0?end:index-1,Home:0,End:end}
    if (e.key==='Escape') {
      e.preventDefault()
      e.stopPropagation()
      menu(false,true)
    } else if (e.key in next) {
      e.preventDefault()
      items[next[e.key]].focus()
    }
  }
  find('input').onchange = e=>{
    draft.confirmations[draft.index] = e.target.checked
    refresh('.ms-confirm input')
  }
  function review() {
    const failed = checks.filter(c=>!c.pass)
    if (failed.length) {
      const alert = find('.ms-feedback')
      alert.textContent = failed.map(c=>c.title+' · '+c.result).join('  /  ')
      alert.hidden = false
      const target = checks.slice(0,-1).every(c=>c.pass) ? find('input') : picker
      target.focus({preventScroll:true})
      alert.scrollIntoView({block:'nearest'})
      return
    }
    const plan = local
      ? {path:'Self-managed',host:site.name,memoryGB:site.ram,freeDiskGB:site.disk,maintenance:'Support team'}
      : {path:'Hosted',region:site.name,workspace:'Support lab',hardware:'Provider'}
    const next = local ? 'Ask the infrastructure team to prepare the pilot runtime.' : 'Ask the workspace owner to enable the evaluation endpoint.'
    dialog.innerHTML = `<h3 id="ms-title">${plan.path} plan</h3>
      <dl>${Object.entries(plan).map(([key,value])=>`<div><dt>${({memoryGB:'Memory (GB)',freeDiskGB:'Free disk (GB)'})[key] || key}</dt><dd>${value}</dd></div>`).join('')}</dl>
      <p>${next}</p><small>This preview creates no resources.</small>
      <div class="ms-actions"><button data-back>Edit setup</button>
      <a class="ms-primary" download="support-${local?'local':'hosted'}.json">Download plan</a></div>`
    dialog.querySelector('a').href = 'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(plan,null,2))
    dialog.showModal()
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    e.stopPropagation()
    const data = button.dataset
    if ('path' in data) {
      state.step = Number(data.path)
      return refresh('[data-path="'+state.step+'"]')
    }
    if ('alternate' in data) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('picker' in data) return menu(options.hidden)
    if ('review' in data) return review()
    if ('back' in data) return dialog.close()
    if ('fix' in data) {
      draft.previous = draft.index
      draft.index = Number(data.fix)
    } else {
      draft.index = 'undo' in data ? draft.previous : Number(data.optionSite)
      delete draft.previous
    }
    refresh('[data-picker]')
  }
  return ()=>{
    window.removeEventListener('resize',resized)
    document.removeEventListener('pointerdown',dismiss)
    document.removeEventListener('focusin',dismiss)
  }
}
