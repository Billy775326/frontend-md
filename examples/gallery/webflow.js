function preflightChecks(state) {
  const f = state.flow
  const image = !f.caption||f.draft!==f.caption
  const footer = f.link!=='#visit'
  const count = Number(image)+Number(!state.step)+Number(footer)
  const captionState = image?(f.draft?'Unsaved caption':'Missing image caption'):'Caption saved'
  const summary = count===0?'Ready for local preview':count===1?'1 blocker left':count+' blockers left'
  return {image,footer,count,summary,captionState}
}

function sitePreflight(state,labels) {
  const {flow:f,ux,step,alternate} = state
  f.draft ??= ''
  f.link ??= '#tickets'
  const checks = preflightChecks(state)
  const safe = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  const open = ux?alternate:!!f.basic
  const heading = step?'Open house · Form Studio':'Untitled page'
  const {captionState,summary} = checks
  const caption = `<button data-caption ${ux?'data-alternate':''} aria-expanded="${open}" aria-controls="wf-editor">${ux?(alternate?labels.undo:labels.action):(open?'Close editor':'Edit caption')}</button>`
  const footer = `<button data-footer aria-expanded="${!!f.footer}" aria-controls="wf-destination">${f.footer?'Close link settings':'Inspect footer link'}</button>`
  return `<section class="work wf-site">
    <div class="brandbar"><strong>Webflow</strong><span>Form Studio / Home</span><button data-view="info">Release checklist</button></div>
    <div class="wf-band"></div>
    <div class="wf-stage">
      <div class="wf-rail">
        <h2>Preflight review</h2>
        <div class="decision-note" role="status">${summary}</div>
        <div class="wf-check" data-issue="01" data-ok="${!checks.image}">
          <b>01 · <span data-caption-state>${captionState}</span></b>
          ${ux?(open?'<button data-resume>Resume caption</button>':caption):''}
        </div>
        <div class="wf-check" data-issue="02" data-ok="${!!step}">
          <b>02 · ${step?'Title fixed':'Missing page title'}</b>
          <button data-title>${step?'Undo title fix':'Fix missing title'}</button>
        </div>
        <div class="wf-check" data-issue="03" data-ok="${!checks.footer}">
          <b>03 · ${checks.footer?'Broken footer link':'Footer link checked'}</b>
          ${ux?footer:''}
        </div>
        <div class="wf-release">
          <button data-publish ${checks.count||f.published?'disabled':''}>${f.published?'Preview published':f.failed?'Retry preview':'Publish locally'}</button>
          ${f.copy?'<button data-open-copy>View local copy</button>':''}
          <button data-fail aria-pressed="${!!f.fail}">${f.fail?'Cancel test failure':'Fail next attempt'}</button>
          <div data-result tabindex="-1" role="${f.failed?'alert':'status'}">${f.failed?'Local preview failed. Your changes are saved. Retry the preview.':f.published?'Local copy ready. No site was deployed.':'Local simulation only.'}</div>
        </div>
      </div>
      <div class="wf-canvas">
        <div class="wf-tab"><span>Page title</span><strong>${heading}</strong></div>
        <div class="wf-content">
          <div class="wf-row"><strong>Form Studio</strong><span>Exhibition / 04</span></div>
          <h3>Open house</h3>
          <div class="wf-image" data-open="${open}">
            <svg viewBox="0 0 800 360" role="img" aria-label="An orange courtyard with a stepped arch and a blue door">
              <rect width="800" height="360" fill="#bce0ff"/>
              <circle cx="614" cy="82" r="52" fill="#fff7df"/>
              <path fill="#f6d8ae" d="M0 240H800V360H0Z"/>
              <path fill="#f36a25" d="M0 0H415V277H0Z"/>
              <path fill="#bb3c15" d="M415 0L537 79V245L415 277Z"/>
              <path fill="#843211" d="M97 277V160A112 112 0 0 1 321 160V277Z"/>
              <path fill="#ffb66a" d="M137 277V160A92 95 0 0 1 321 160V277Z"/>
              <path fill="#1749cb" d="M200 277V196A56 56 0 0 1 312 196V277Z"/>
              <path fill="#faf4df" d="M544 263V223H594V184H644V145H694V106H800V263Z"/>
              <path fill="#caa482" d="M0 277H415L705 360H0Z"/>
              <path fill="#3056e9" d="M0 277H98L257 360H0Z"/>
              <path fill="#e65225" d="M544 263H800V330L701 305Z"/>
            </svg>
            <div class="wf-row"><span>01 / ${f.caption?safe(f.caption):'Caption pending'}</span>${ux&&!open?'':caption}</div>
            <form id="wf-editor" novalidate ${open?'':'hidden'}>
              <label>Caption for image 01<input required autocomplete="off" aria-describedby="wf-error"></label>
              <span id="wf-error" role="alert">${f.invalid?'Describe the image before saving.':''}</span>
              <div class="wf-row"><button class="wf-solid">Save caption</button><button type="button" data-discard>Discard draft</button></div>
            </form>
          </div>
          <div id="visit" tabindex="-1"><strong>Visit the studio</strong><span>Saturday · 10 AM to 4 PM</span></div>
          <div class="wf-footer" data-open="${!!f.footer}">
            <div class="wf-row"><span>Footer / ${checks.footer?'Plan a visit':'<a href="#visit">Plan a visit</a>'}</span><strong>${f.link}</strong>${ux?'':footer}</div>
            <div id="wf-destination" ${f.footer?'':'hidden'}>
              <p>${checks.footer?'No section matches #tickets. Choose a section on this page.':'The link points to Visit the studio.'}</p>
              <button class="wf-solid" data-link>${checks.footer?'Link to #visit':'Undo link fix'}</button>
            </div>
          </div>
          ${ux?'<button data-back>Back to checks</button>':''}
        </div>
      </div>
    </div>
    <dialog aria-labelledby="wf-copy-title">
      <div class="wf-row"><b id="wf-copy-title">Local copy</b><button autofocus data-close-copy>Close copy</button></div>
      <div data-copy-content></div>
    </dialog>
  </section>`
}

function bindSitePreflight(scene,state,draw) {
  const {flow:f,ux} = state
  const root = scene.querySelector('.wf-site')
  const input = root.querySelector('input')
  const dialog = root.querySelector('dialog')
  const destination = root.querySelector('a[href="#visit"]')
  if (destination) destination.onclick = event=>{
    event.preventDefault()
    focus('#visit')
  }
  input.value = f.draft
  input.setAttribute('aria-invalid',String(!!f.invalid))
  const focus = selector=>{
    const element = scene.querySelector(selector)
    element.focus({preventScroll:true})
    const rect = element.getBoundingClientRect()
    if (rect.top<100||rect.bottom>innerHeight) element.scrollIntoView({block:'center'})
  }
  function render(selector) {
    draw()
    focus(selector)
  }
  function next() {
    f.failed = f.published = false
    const checks = preflightChecks(state)
    if (!ux) {
      if (checks.image) return render(f.basic?'input':'[data-caption]')
      if (!state.step) return render('[data-title]')
      return render(checks.footer?'[data-footer]':'[data-publish]')
    }
    if (checks.image) return render(state.alternate?'input':'[data-caption]')
    if (!state.step) return render('[data-title]')
    if (checks.footer) return render(f.footer?'[data-link]':'[data-footer]')
    render('[data-publish]')
  }
  function caption(open) {
    if (ux) state.alternate = open
    else f.basic = open
    render(open&&!ux?'input':'[data-caption]')
  }
  input.oninput = ()=>{
    f.draft = input.value
    f.invalid = false
    input.setAttribute('aria-invalid','false')
    root.querySelector('#wf-error').textContent = ''
    const {count,image,captionState,summary} = preflightChecks(state)
    root.querySelector('[data-caption-state]').textContent = captionState
    root.querySelector('[data-issue="01"]').dataset.ok = String(!image)
    root.querySelector('.decision-note').textContent = summary
    root.querySelector('[data-publish]').disabled = !!count||!!f.published
  }
  input.form.onsubmit = event=>{
    event.preventDefault()
    if (!f.draft.trim()) {
      f.invalid = true
      render('input')
      return
    }
    f.caption = f.draft = f.draft.trim()
    f.basic = state.alternate = false
    next()
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing||dialog.open) return
    if (event.target.id==='visit'&&destination) {
      event.preventDefault()
      destination.focus()
      return
    }
    if (event.target.closest('#wf-editor')||event.target.matches('[data-caption][aria-expanded=true]')) {
      event.preventDefault()
      caption(false)
    } else if (event.target.closest('#wf-destination')) {
      event.preventDefault()
      f.footer = false
      render('[data-footer]')
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('caption' in d) return caption(!(ux?state.alternate:f.basic))
    if ('resume' in d) return focus('input')
    if ('discard' in d) {
      f.draft = f.caption??''
      f.invalid = false
      return caption(false)
    }
    if ('title' in d) {
      state.step = 1-state.step
      return next()
    }
    if ('footer' in d) {
      f.footer = !f.footer
      return render(f.footer?'[data-link]':'[data-footer]')
    }
    if ('link' in d) {
      f.link = f.link==='#visit'?'#tickets':'#visit'
      f.footer = false
      return next()
    }
    if ('back' in d) return focus('[data-issue][data-ok=false] button, [data-publish]:enabled, [data-fail]')
    if ('openCopy' in d) {
      const copy = dialog.querySelector('[data-copy-content]')
      copy.replaceChildren()
      const title = document.createElement('h3')
      title.textContent = f.copy.heading
      const description = document.createElement('p')
      description.textContent = f.copy.caption
      const visit = document.createElement('p')
      visit.textContent = f.copy.visit
      copy.append(title,root.querySelector('.wf-image svg').cloneNode(true),description,visit)
      dialog.showModal()
      return
    }
    if ('closeCopy' in d) return dialog.close()
    if ('fail' in d) {
      f.fail = !f.fail
      return render('[data-fail]')
    }
    if ('publish' in d&&!preflightChecks(state).count) {
      f.failed = !!f.fail
      f.fail = false
      f.published = !f.failed
      if (f.published) f.copy = {
        heading:root.querySelector('.wf-tab strong').textContent,caption:f.caption,
        visit:[...root.querySelector('#visit').children].map(el=>el.textContent).join(' · '),
      }
      render(f.failed?'[data-publish]':'[data-result]')
    }
  }
}
