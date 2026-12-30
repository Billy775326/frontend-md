const touringFields = {
  finish:{label:'Paint',options:{graphite:'Graphite',red:'Red'}},
  range:{label:'Range',options:{long:'Long range',standard:'Standard range'}},
  cabin:{label:'Cabin',options:{five:'Five seats',seven:'Seven seats'}},
}
function touringBuild(state,labels) {
  const {ux,alternate,flow:f} = state
  const build = f.build ??= {finish:'graphite',range:'long',cabin:'five'}
  const text = key=>touringFields[key].options[build[key]]
  const receipt = ux && alternate
  const active = f.edit
  const field = touringFields[active]
  const candidate = active && Object.keys(field.options).find(id=>id!==build[active])
  const choice = active && field.options[candidate]
  const rangeChange = active==='range'
  const conflict = (rangeChange && candidate==='standard' && build.cabin==='seven') ||
    (active==='cabin' && candidate==='seven' && build.range==='standard')
  const required = rangeChange?'cabin':'range'
  const repair = rangeChange?'Five seats':'Long range'
  const title = active && active[0].toUpperCase()+active.slice(1)+' options'
  return `<section class="work touring-build">
    <div class="touring-mountain ${build.finish}">
      <div role="img" aria-label="${text('finish')} Touring"></div>
      <div class="brandbar"><strong>TESLA</strong><button data-view="info">Configuration</button></div>
      <h2>Touring</h2>
      <div class="touring-summary">${text('range')} · ${text('cabin')} · ${text('finish')}</div>
    </div>
    <div class="touring-spec">
      <div class="touring-steps" role="group" aria-label="Edit build">
        ${Object.keys(touringFields).map(key=>`<button data-edit="${key}" aria-pressed="${active===key}">Edit ${key}</button>`).join('')}
      </div>
      ${active?`<div class="touring-edit">
        <h3 tabindex="-1">${title}</h3>
        ${conflict?`<p role="alert">${choice} requires ${repair}. Your build is unchanged.</p>
          <button data-resolve>Review ${required}</button>`:''}
        ${ux && !conflict?`<p>${text(active)} → ${choice} · Keep ${Object.keys(touringFields).filter(key=>key!==active).map(text).join(' and ')}</p>`:''}
        <div class="touring-actions"><button data-apply="${conflict?'':candidate}" ${conflict?'disabled':''}>Use ${choice.toLowerCase()}</button>
        <button data-keep>Keep ${text(active).toLowerCase()}</button></div>
      </div>`:''}
      <div role="status">${f.notice || ''}</div>
      ${ux?`<div class="decision-note">
        <button data-alternate aria-expanded="${receipt}" aria-controls="touring-receipt">${receipt?labels.undo:labels.action}</button>
        <div id="touring-receipt" ${receipt?'':'hidden'}>${Object.entries(touringFields).map(([key,entry])=>`<button data-revisit="${key}">${entry.label} · ${text(key)}</button>`).join('')}</div>
      </div>`:''}
      <small>Illustrative build · Changes stay on this page</small>
    </div>
  </section>`
}

function bindTouringBuild(scene,state,draw) {
  const root = scene.querySelector('.touring-build')
  const f = state.flow
  function focus(selector) {
    draw()
    scene.querySelector('.touring-build '+selector).focus()
  }
  function edit(key,source) {
    f.edit = key
    f.origin = source
    f.notice = ''
    state.step = 1
    focus('h3')
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      focus('[data-alternate]')
    } else if ('edit' in d || 'revisit' in d) {
      edit(d.edit || d.revisit, d.edit?'edit':'revisit')
    } else if ('resolve' in d) {
      edit(f.edit==='range'?'cabin':'range','edit')
    } else if ('apply' in d || 'keep' in d) {
      const key = f.edit
      const field = touringFields[key]
      const old = f.build[key]
      const apply = 'apply' in d
      if (apply && !button.dataset.apply) return
      if (apply) f.build[key] = button.dataset.apply
      f.notice = apply?`${field.label} updated · ${field.options[old]} → ${field.options[f.build[key]]}`:'Build unchanged'
      f.edit = null
      state.step = 0
      const source = state.alternate && state.ux?f.origin:'edit'
      focus(`[data-${source}="${key}"]`)
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    const close = root.querySelector('[data-keep]') || root.querySelector('[data-alternate][aria-expanded=true]')
    if (close) {
      event.stopPropagation()
      close.click()
    }
  }
}
