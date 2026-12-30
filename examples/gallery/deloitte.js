const practiceFields = [
  ['Industry','Energy','Retail'],
  ['Region','North','South'],
  ['Service','Operations','Risk'],
]
const practiceTeams = {
  Energy: {North:['Sam Ives','Noel Lim'],South:['Jean Lee','Anya Hall']},
  Retail: {North:['Jordan Reed',null],South:['Alex Yu','Kim Stone']},
}

function practiceFinder(state,labels) {
  const filters = practiceFields.map(([name,...values],i)=>`<div class="practice-filter">
    <button data-filter="${i}" aria-controls="practice-${i}" aria-expanded="false">
      <span>${name}</span><strong></strong>
    </button>
    <div class="practice-choices" id="practice-${i}" role="group" aria-label="Choose ${name.toLowerCase()}" hidden>
      ${values.map(value=>`<button data-pick="${i}">${value}</button>`).join('')}
    </div>
  </div>`).join('')
  return `<section class="work practice-directory">
    <div class="brandbar"><strong>Deloitte<span>.</span></strong><button data-view="info">Engagement</button></div>
    <div class="practice-hero"><span>Consulting services</span><h2>Find a specialist</h2></div>
    <div class="practice-main">
      <div class="practice-filters">${filters}</div>
      ${state.ux?`<button data-alternate data-open="${labels.action}" data-back="${labels.undo}" aria-controls="practice-route"></button>
        <div class="decision-note" id="practice-route" role="status"></div>`:''}
      <div class="practice-recipient" role="status">
        <span class="practice-avatar" aria-hidden="true"></span><div><h3></h3><p></p></div>
      </div>
      <button data-start>Start inquiry</button>
      <div class="practice-draft">
        <h3 tabindex="-1">Inquiry draft</h3>
        <p data-result role="status"></p>
        <label for="practice-topic">Topic</label>
        <input id="practice-topic" required aria-describedby="practice-error" autocomplete="off">
        <div id="practice-error" role="alert"></div>
        <label for="practice-body">Your question</label>
        <textarea id="practice-body" rows="3" placeholder="What would you like to discuss?"></textarea>
        <div class="practice-actions"><button data-review>Review inquiry</button><button data-back>Back to matches</button></div>
      </div>
    </div>
    <dialog aria-labelledby="practice-review">
      <h3 id="practice-review">Review inquiry</h3>
      <p data-destination></p><strong data-subject></strong><p data-question></p>
      <p>This example saves a draft locally. No message will be sent.</p>
      <div class="practice-actions"><button data-edit autofocus>Keep editing</button><button data-save>Save draft</button></div>
    </dialog>
  </section>`
}

function bindPracticeFinder(scene,state) {
  const root = scene.querySelector('.practice-directory')
  const find = css=>root.querySelector(css)
  const f = state.flow
  f.facets ??= ['Energy','North','Operations']
  const topic = find('input')
  const body = find('textarea')
  const routing = find('[data-alternate]')
  const review = find('[data-review]')
  const dialog = find('dialog')
  const toggles = [...root.querySelectorAll('[data-filter]')]
  topic.value = f.topic??'Regional capacity review'
  body.value = f.body??''
  const recipient = ()=>{
    const [industry,office,service] = f.facets
    return practiceTeams[industry][office][service==='Risk'?1:0]
  }
  function describe() {
    const name = recipient()
    const [industry,office,service] = f.facets
    const path = f.facets.join(' → ')
    toggles.forEach((toggle,i)=>{
      toggle.querySelector('strong').textContent = f.facets[i]
      const options = toggle.nextElementSibling.querySelectorAll('button')
      options.forEach(option=>option.setAttribute('aria-pressed',option.textContent===f.facets[i]))
    })
    find('.practice-avatar').hidden = !name
    find('.practice-avatar').textContent = name?name.split(' ').map(word=>word[0]).join(''):''
    find('.practice-recipient h3').textContent = name || 'No matching specialist'
    find('.practice-recipient p').textContent = name?
      industry+' '+service+' · '+office+' office':'Retail risk is available in the South office. Select South or change the service.'
    if (routing) {
      routing.textContent = state.alternate?routing.dataset.back:routing.dataset.open
      routing.setAttribute('aria-expanded',state.alternate)
      const summary = find('#practice-route')
      summary.hidden = !state.alternate
      summary.textContent = path+' · '+(name?'Assigned to '+name:'No recipient')
    }
    find('[data-start]').hidden = Boolean(state.step)
    find('[data-start]').disabled = !name
    find('.practice-draft').hidden = !state.step
    review.disabled = !name
    find('[data-result]').textContent = f.saved?'Draft saved for '+name+' · Not sent':
      !name?'Draft retained. Choose an available practice to continue.':
      routing && f.origin && name!==f.origin?'Recipient changed from '+f.origin+' to '+name+'. Review before saving.':''
  }
  let open
  function collapse(focus=false) {
    if (!open) return
    const trigger = open
    open = null
    trigger.setAttribute('aria-expanded','false')
    trigger.nextElementSibling.hidden = true
    if (focus) trigger.focus()
  }
  function dismiss(event) {
    if (open && !open.parentElement.contains(event.target)) collapse()
  }
  document.addEventListener('pointerdown',dismiss)
  document.addEventListener('focusin',dismiss)
  function validate() {
    const invalid = !topic.value.trim()
    topic.setAttribute('aria-invalid',invalid)
    find('#practice-error').textContent = invalid?'Enter a topic for this inquiry.':''
    f.invalid = invalid
    return !invalid
  }
  if (f.invalid) validate()
  topic.oninput = body.oninput = ()=>{
    f.topic = topic.value
    f.body = body.value
    if (f.saved) {
      f.saved = false
      describe()
    }
    if (f.invalid) validate()
  }
  describe()
  root.onkeydown = e=>{
    if (!open) return
    if (e.key==='Escape') {
      e.stopPropagation()
      collapse(true)
    } else if (['ArrowUp','ArrowDown','Home','End'].includes(e.key)) {
      e.preventDefault()
      const items = [...open.nextElementSibling.querySelectorAll('button')]
      const next = items.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)
      items[e.key==='Home'?0:e.key==='End'?items.length-1:(next+items.length)%items.length].focus()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('filter' in d) {
      if (open===button) return collapse(true)
      collapse()
      open = button
      button.setAttribute('aria-expanded','true')
      button.nextElementSibling.hidden = false
      button.nextElementSibling.querySelector('[aria-pressed=true]').focus()
    } else if ('pick' in d) {
      if (f.facets[d.pick]!==button.textContent) f.saved = false
      f.facets[d.pick] = button.textContent
      describe()
      collapse(true)
    } else if (button===routing) {
      state.alternate = !state.alternate
      describe()
      routing.focus()
    } else if ('start' in d && recipient()) {
      if (routing && !f.origin) state.alternate = true
      f.origin ??= recipient()
      state.step = 1
      describe()
      const heading = find('.practice-draft h3')
      heading.focus({preventScroll:true})
      find(routing && state.alternate?'#practice-route':'.practice-recipient').scrollIntoView({block:'start'})
    } else if ('back' in d) {
      state.step = 0
      describe()
      find('[data-start]').disabled?toggles[1].focus():find('[data-start]').focus()
    } else if (button===review && recipient()) {
      if (!validate()) return topic.focus()
      find('[data-destination]').textContent = recipient()+' · '+f.facets.join(' / ')
      find('[data-subject]').textContent = topic.value
      find('[data-question]').textContent = body.value
      dialog.onclose = ()=>review.focus()
      dialog.showModal()
    } else if ('edit' in d) dialog.close()
    else if ('save' in d) {
      f.saved = true
      f.origin = recipient()
      describe()
      dialog.close()
    }
  }
  return ()=>{
    document.removeEventListener('pointerdown',dismiss)
    document.removeEventListener('focusin',dismiss)
  }
}
