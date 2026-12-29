function sketchMaster(updated) {
  return updated?{label:'Next step',pad:16}:{label:'Continue',pad:12}
}

function symbolStudio(state,labels) {
  const {flow:f,step,alternate,ux} = state
  f.label ??= 'Save draft'
  const master = sketchMaster(f.updated)
  const local = {label:step?master.label:f.label,pad:alternate?master.pad:18}
  const count = 3-step-Number(alternate)-Number(!!f.icon)
  const editing = f.draft!==undefined
  const safe = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  function preview(name,data,star) {
    return `<section class="sk-panel" data-sample="${name}">
      <div class="sk-row"><h3>${name}</h3><span>${name==='Master'?(f.updated?'Library v2':'Library v1'):'Checkout / 04'}</span></div>
      <div class="sk-mat">
        <div class="sk-symbol" style="padding-inline:${data.pad}px">
          <span aria-label="${star?'Star':'Arrow'}" role="img">${star?'★':'→'}</span>
          <span>${safe(data.label)}</span>
        </div>
      </div>
      <div class="sk-row"><span>Horizontal padding</span><strong>${data.pad} px</strong></div>
    </section>`
  }
  const property = (name,value,base,inherits,buttons)=>`
    <div class="sk-line" data-property="${name}">
      <strong>${name}</strong><span>${safe(value)}</span>
      ${ux?`<span class="sk-source" data-inherited="${!!inherits}">${inherits?'Inherited':'Local'}</span>
        <span>Master · ${base}</span>`:''}
      <div class="sk-actions">${buttons}</div>
    </div>`
  return `<section class="work sk-studio">
    <div class="brandbar">
      <strong><svg viewBox="0 0 44 40" aria-hidden="true">
        <path d="M8 4L22 1 36 4 44 15 22 39 0 15Z" fill="#f7bd2f"/>
        <path d="M0 15H44L22 39Z" fill="#ee7b16"/>
        <path d="M10 15L22 1 34 15 22 39Z" fill="#ffd98c"/>
        <path d="M10 15H34L22 1Z" fill="#fff4cb"/></svg> Sketch</strong>
      <button data-view="info">Override settings</button>
    </div>
    <div class="sk-wrap">
      <div class="sk-row">
        <div><span>Checkout library / Button</span><h2>Symbol overrides</h2></div>
        <button class="sk-halo" data-library aria-expanded="${!!f.review}" aria-controls="sk-diff">${f.review?'Close preview':'Preview library '+(f.updated?'v1':'v2')}</button>
      </div>
      <div id="sk-diff" ${f.review?'':'hidden'}>
        <h3>Master changes</h3>
        <div class="sk-row"><span>Label · ${master.label} → ${f.updated?'Continue':'Next step'}</span>
          <span>Padding · ${master.pad} → ${f.updated?12:16} px</span></div>
        ${ux?`<p>${step?'Label follows the master.':'Local label stays.'} ${alternate?'Padding follows the master.':'Local padding stays.'} Icon unchanged.</p>`:''}
        <div class="sk-actions"><button class="sk-black" data-apply>Use library ${f.updated?'v1':'v2'}</button>
          <button data-cancel>Cancel</button></div>
      </div>
      <div class="sk-pair">${preview('Master',master,false)}${preview('Instance',local,!f.icon)}</div>
      <section class="sk-inspector">
        <div class="sk-row"><h3>Instance properties</h3>
          <div class="decision-note" role="status">${step?'Label restored · ':''}${ux&&alternate&&!f.icon?'Icon kept · ':''}${count} override${count===1?'':'s'}</div>
        </div>
        ${property('Label',local.label,master.label,step,`<button data-edit ${editing?'disabled':''}>Edit label</button>
          <button class="sk-black" data-label ${editing?'disabled':''}>${step?'Restore label override':'Reset label'}</button>`)}
        ${editing?`<form novalidate>
          <label>Instance label<input required aria-describedby="sk-error" autocomplete="off"></label>
          <span role="alert" id="sk-error"></span>
          <div class="sk-actions"><button class="sk-black">Save label</button><button type="button" data-discard>Discard edit</button></div>
        </form>`:''}
        ${property('Padding',local.pad+' px',master.pad+' px',alternate,ux?`<button data-alternate>${alternate?labels.undo:labels.action}</button>`:'')}
        ${property('Icon',f.icon?'Arrow':'Star','Arrow',f.icon,`<button data-icon>${f.icon?'Restore star':'Reset icon'}</button>`)}
      </section>
    </div>
  </section>`
}

function bindSymbolStudio(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.sk-studio')
  const field = root.querySelector('input')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  function discard() {
    delete f.draft
    delete f.invalid
    render('[data-edit]')
  }
  function review(open) {
    f.review = open
    render(open?'[data-apply]':'[data-library]')
  }
  if (field) {
    field.value = f.draft
    const validate = ()=>{
      field.setAttribute('aria-invalid',String(!!f.invalid))
      root.querySelector('#sk-error').textContent = f.invalid?'Enter a label with at least one visible character.':''
    }
    validate()
    field.oninput = ()=>{
      f.draft = field.value
      f.invalid = false
      validate()
    }
    field.form.onsubmit = event=>{
      event.preventDefault()
      if (!f.draft.trim()) {
        f.invalid = true
        validate()
        field.focus()
        return
      }
      f.label = f.draft.trim()
      state.step = 0
      discard()
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing) return
    if (event.target.closest('form')) {
      event.preventDefault()
      discard()
    } else if (f.review) {
      event.preventDefault()
      review(false)
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('library' in d) return review(!f.review)
    if ('cancel' in d) return review(false)
    if ('apply' in d) {
      f.updated = !f.updated
      return review(false)
    }
    if ('edit' in d) {
      f.draft = state.step?sketchMaster(f.updated).label:f.label
      return render('input')
    }
    if ('discard' in d) return discard()
    if ('label' in d) {
      state.step = 1-state.step
      return render('[data-label]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('icon' in d) {
      f.icon = !f.icon
      render('[data-icon]')
    }
  }
}
