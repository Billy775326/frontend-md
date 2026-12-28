// Fictional packages for the offline compatibility exercise.
const nxModules = [
  {id:'image-tools',name:'Image tools',summary:'Resize photos for the project gallery.',health:'Maintained',
    note:'The image adapter supports both rendering modes on Nuxt 3 and 4.',icon:'M4 4h24v24H4z M4 23l7-8 5 5 4-4 8 8 M21 10h1v1h-1z'},
  {id:'legacy-charts',name:'Legacy charts',summary:'Draw the dashboard’s historical graphs.',health:'Maintenance only',major:3,
    note:'The chart adapter depends on the version 3 plugin API. Replace it before upgrading the dashboard.',icon:'M4 3v25h24 M10 21v-6 M17 21V7 M24 21V11'},
  {id:'pointer-trail',name:'Pointer trail',summary:'Replay pointer paths in a browser demo.',health:'Maintained',client:true,
    note:'The entry point reads the browser document on startup. Use it only in a client-rendered project.',icon:'M6 4l21 12-10 2-5 10z M17 18l8 9'},
  {id:'geo-layer',name:'Geo layer',summary:'Show regional data on a map.',health:'Unverified',unknown:true,
    note:'No tested version or rendering mode is on file. Request the maintainer’s compatibility report before installing.',icon:'M4 8l8-4 8 4 8-4v20l-8 4-8-4-8 4z M12 4v20 M20 8v20'},
]
function nxCompatibility(module,major,client) {
  if (module.unknown) return 'Compatibility unknown'
  if (module.major && module.major!==major) return 'Needs version '+module.major
  if (module.client && !client) return 'Client rendering only'
  return ''
}
function moduleLibrary(state,labels) {
  const {flow:f,ux,step} = state
  const major = step?4:3
  const open = ux&&state.alternate
  f.choices ??= ['image-tools','legacy-charts']
  const modules = nxModules.map(m=>({...m,reason:nxCompatibility(m,major,f.client),wanted:f.choices.includes(m.id)}))
  const included = modules.filter(m=>m.wanted&&!m.reason)
  const held = modules.filter(m=>m.wanted&&m.reason)
  const runtime = f.client?'Client':'Server'
  const list = included.map(m=>m.id)
  function command(key,ids) {
    return `<div class="nx-command"><code tabindex="0">module add ${ids.join(' ')}</code>
      <button data-copy="${key}" aria-label="Copy ${key} command">Copy</button>
      <span role="status"></span></div>`
  }
  function segment(label,key,values,selected) {
    return `<div class="nx-control" role="group" aria-label="${label}"><span>${label}</span>
      <div>${values.map(value=>`<button data-${key}="${value}" aria-pressed="${value===selected}">${value}</button>`).join('')}</div></div>`
  }
  function card(m,i) {
    const expanded = f.details===i
    return `<div class="nx-card">
      <div class="nx-line"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${m.icon}"/></svg>
        <h3>${m.name}</h3></div>
      <p>${m.summary}</p>
      <div class="nx-compat"><strong class="${m.reason?'nx-warn':''}">${m.reason?'! '+m.reason:'✓ Compatible'}</strong>
        <span>${m.health}</span></div>
      <div class="nx-line">
        <button data-details="${i}" aria-expanded="${expanded}" aria-controls="nx-doc-${i}" aria-label="${m.name} details">${expanded?'Hide details':'Details'}</button>
        ${ux&&!m.reason?`<button data-pick="${i}" aria-label="Include ${m.name}" aria-pressed="${m.wanted}">${m.wanted?'✓ In list':'+ Add to list'}</button>`:''}
        ${ux&&m.reason&&m.wanted?'<span class="nx-held">On hold</span>':''}
      </div>
      <div id="nx-doc-${i}" class="nx-doc" ${expanded?'':'hidden'}>
        <h4>${m.id}</h4><p>${m.note}</p>
        ${m.reason?'':command(m.id,[m.id])}
      </div>
    </div>`
  }
  return `<div class="work nx-catalog">
    <div class="brandbar"><strong><svg width="44" height="32" viewBox="0 0 44 32" aria-hidden="true">
      <path d="M3 27L16 4L23 16L17 27H3ZM17 27L28 8L40 27H17Z" fill="none" stroke="#00dc82" stroke-width="4" stroke-linejoin="round"/></svg>Nuxt</strong>
      <span>Modules / Catalogue</span><button data-view="info">Project setup</button></div>
    <div class="nx-hero"><h2>Module <em>library</em></h2>
      <p>Check the modules for your dashboard upgrade.</p></div>
    <div class="nx-body">
      <div class="nx-toolbar">
        ${segment('Framework','version',['Nuxt 3','Nuxt 4'],'Nuxt '+major)}
        ${segment('Rendering','runtime',['Server','Client'],runtime)}
        ${ux?`<button data-alternate aria-expanded="${open}">${open?labels.undo:labels.action}</button>`:''}
      </div>
      ${ux?`<section class="nx-list decision-note" aria-label="Install list" data-command="${list.length?'module add '+list.join(' '):''}">
        <div role="status"><strong>Nuxt ${major} · ${runtime}</strong>
          <span>${included.length} ready · ${held.length} on hold</span></div>
        ${held.map(m=>`<p>${m.id} excluded · ${m.reason}</p>`).join('')}
        <p class="nx-stale" role="status"></p>
        ${open?(included.length?command('list',list):'<p>Add a compatible module to prepare a command.</p>'):''}
      </section>`:''}
      <div class="nx-grid">${modules.map(card).join('')}</div>
      <p class="nx-foot">Local exercise · Fictional modules and sample commands</p>
    </div></div>`
}
function bindModuleLibrary(scene,state,draw) {
  const root = scene.querySelector('.nx-catalog')
  const f = state.flow
  function show(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function refreshWarning() {
    const warning = scene.querySelector('.nx-stale')
    if (!warning) return
    const current = scene.querySelector('.nx-list').dataset.command
    const changed = f.copied && f.copied!==current
    warning.textContent = changed?'The last copied list is out of date. Check the selection before copying again.':''
  }
  f.refreshWarning = refreshWarning
  refreshWarning()
  async function copy(button) {
    const box = button.closest('.nx-command')
    const status = box.querySelector('[role=status]')
    const code = box.querySelector('code')
    if (button.getAttribute('aria-busy')==='true') return
    button.setAttribute('aria-busy','true')
    status.textContent = 'Copying…'
    try {
      await navigator.clipboard.writeText(code.textContent)
      f.copied = button.dataset.copy==='list'?code.textContent:null
      if (button.isConnected) status.textContent = 'Command copied'
      f.refreshWarning?.()
    } catch {
      if (!button.isConnected) return
      code.focus()
      const range = document.createRange()
      range.selectNodeContents(code)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = 'Copy unavailable. Copy the selected command manually.'
    } finally {
      button.removeAttribute('aria-busy')
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing) return
    const active = root.querySelector('[data-details][aria-expanded=true]') || root.querySelector('[data-alternate][aria-expanded=true]')
    if (active) {
      event.preventDefault()
      active.click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('copy' in d) return copy(button)
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return show('[data-alternate]')
    }
    if ('version' in d) state.step = Number(d.version==='Nuxt 4')
    if ('runtime' in d) f.client = d.runtime==='Client'
    if ('details' in d) f.details = f.details===Number(d.details)?null:Number(d.details)
    if ('pick' in d) {
      const id = nxModules[d.pick].id
      f.choices = f.choices.includes(id)?f.choices.filter(item=>item!==id):[...f.choices,id]
    }
    const key = Object.keys(d)[0]
    show('[data-'+key+'="'+d[key]+'"]')
  }
  return ()=>{delete f.refreshWarning}
}
