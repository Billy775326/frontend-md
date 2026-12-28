function editorialPreview(state,labels) {
  const {flow:f,ux} = state
  f.draft ??= {title:'A guide to Seoul',intro:'A walk from the old city gates to the banks of the Han.'}
  f.preview ??= {...f.draft,version:18}
  f.pending ??= [{version:17,title:'A weekend in Seoul',intro:'Notes from a two-day visit.'}]
  f.log ??= ['v17 → requested','v18 → requested','v18 → displayed']
  f.version ??= 18
  const skyline = `<svg viewBox="0 0 640 240" role="img" aria-label="Seoul tower and a bridge across the Han at sunset">
    <defs><linearGradient id="sa-dusk" x2="0" y2="1"><stop stop-color="#737fff"/><stop offset=".68" stop-color="#ffab98"/><stop offset="1" stop-color="#f8735f"/></linearGradient></defs>
    <path fill="url(#sa-dusk)" d="M0 0h640v240H0z"/>
    <circle cx="416" cy="89" r="47" fill="#ffe6b1"/>
    <path fill="#7362a3" d="m0 106 59-18 33 19 71-33 87 43 72-20 68 33 88-17 32-25 57 19 73-41v135H0"/>
    <path fill="#363468" d="m0 125 78 3 67-18 56-27 47 9 57 34 73 13 50-15 61 12 90-33 61 15v69H0"/>
    <path fill="#101838" d="m196 90 4-42h6l4 42zM192 42h22l-4 12h-14zM201 10h3v34h-3zM198 32h10v9h-10Z"/>
    <path fill="#eee9de" d="M193 44h20v3h-20z"/>
    <g fill="#131d40">${Array.from({length:34},(_,i)=>{
      const h = 18+i*31%48
      return `<rect x="${i*19}" y="${180-h}" width="17" height="${h}"/><path d="M${i*19+3} ${187-h}h10" stroke="#ffc49f" stroke-dasharray="2 3" stroke-width="3"/>`
    }).join('')}</g>
    <path fill="#293882" d="M0 178h640v62H0z"/>
    <path d="M0 186H640M0 195h640" stroke="#0b1227" stroke-width="4"/>
    <path d="M0 191h640" stroke="#ffba69" stroke-dasharray="4 5" stroke-width="3"/>
    <path d="M40 196h560" stroke="#101838" stroke-width="32" stroke-dasharray="9 70" transform="translate(0 14)"/>
    <path d="M377 203h80m-112 9h88m-56 7h81m-64 8h52M86 218h80m91-12h64m160 17h111" stroke="#f58a83" stroke-width="3" stroke-dasharray="19 7 10 2"/>
  </svg>`
  return `<section class="work sa-studio">
    <div class="brandbar"><b>SANITY</b><span>Travel / Drafts</span><button data-view="info">Document</button></div>
    <div class="sa-work">
      <div class="sa-heading"><h2>Editorial preview</h2><span>SEOUL / EN</span></div>
      <div class="sa-columns">
        <section class="sa-editor">
          <h3>Article <span data-draft></span></h3>
          <label>Headline<input data-edit="title" maxlength="96"></label>
          <label>Summary<textarea data-edit="intro" maxlength="240" rows="3"></textarea></label>
          <div class="sa-actions"><button data-request>Request preview</button><span data-progress role="status"></span></div>
          <div class="sa-network">
            <b>Simulated responses</b>
            <div class="sa-actions"><button data-finish>Receive newest</button><button data-fail>Fail newest</button></div>
            <div class="sa-actions"><button data-late></button><span data-delay></span></div>
            <div role="status" data-result></div>
          </div>
        </section>
        <section class="sa-reader">
          <h3>Preview <span data-version></span></h3>
          <div class="sa-article">${skyline}<div><small>FIELD NOTES / 08</small><h4></h4><p></p></div></div>
          ${ux?`<div class="sa-decision"><span role="status"></span><button data-review>Mark reviewed</button></div>
          <button data-alternate aria-expanded="${state.alternate}">${state.alternate?labels.undo:labels.action}</button>
          ${state.alternate?'<pre aria-label="Request history"></pre>':''}`:''}
        </section>
      </div>
    </div>
  </section>`
}

function bindEditorialPreview(scene,state,draw) {
  const {flow:f,ux} = state
  const root = scene.querySelector('.sa-studio')
  const el = css=>root.querySelector(css)
  const write = (css,value)=>{
    const node = el(css)
    if (node.textContent!==value) node.textContent = value
  }
  function record(text) {
    f.log.push(text)
    if (f.log.length>12) f.log.shift()
  }
  function paint() {
    const waiting = f.pending.some(r=>r.version===f.version)
    const valid = !!f.draft.title.trim()
    const ready = !f.dirty&&f.preview.version===f.version&&!f.error
    const full = f.pending.length>=6&&f.dirty
    const progress = !valid?'Enter a headline.':full?'Receive an older response to free a request slot.':f.dirty?'Changes not requested':f.error?'Preview v'+f.version+' failed':waiting?'Rendering v'+f.version:'Preview up to date'
    write('[data-draft]',f.dirty?'Edited':'Draft v'+f.version)
    write('[data-progress]',progress)
    el('[data-progress]').classList.toggle('sa-danger',!!f.error||!valid)
    el('[data-edit=title]').setAttribute('aria-invalid',String(!valid))
    write('[data-request]',f.error&&!f.dirty?'Retry preview':'Request preview')
    el('[data-request]').disabled = full||!valid||(!f.dirty&&!f.error)
    el('[data-finish]').disabled = el('[data-fail]').disabled = !waiting||!!f.dirty
    const older = f.pending.find(item=>item.version<f.version||f.dirty)
    write('[data-late]',older?'Receive late preview':'Replay')
    write('[data-delay]',older?'v'+older.version+' waiting':'Earlier request')
    write('[data-result]',f.last??'')
    write('[data-version]','v'+f.preview.version)
    write('.sa-article h4',f.preview.title)
    write('.sa-article p',f.preview.intro)
    if (ux) {
      const info = el('.sa-decision')
      info.classList.toggle('decision-note',!!state.step)
      info.dataset.ready = ready
      write('.sa-decision span',ready?(f.reviewed?'Reviewed locally':'Ready to review')+' · v'+f.preview.version:
        'Showing v'+f.preview.version+' · '+progress)
      el('[data-review]').disabled = !ready
      write('[data-review]',f.reviewed?'Undo review':'Mark reviewed')
      if (state.alternate) write('pre',f.log.join('\n'))
    }
  }
  for (const input of root.querySelectorAll('[data-edit]')) {
    const key = input.dataset.edit
    input.value = f.draft[key]
    input.oninput = ()=>{
      f.draft[key] = input.value
      f.dirty = true
      f.reviewed = f.error = false
      paint()
    }
  }
  function resolve(index,failed) {
    const [response] = f.pending.splice(index,1)
    const tag = 'v'+response.version
    if (response.version!==f.version||f.dirty) {
      record(tag+' → discarded')
      f.last = 'Older response ignored · '+tag
      state.step = 1
    } else if (failed) {
      record(tag+' → failed')
      f.error = true
    } else {
      f.preview = response
      record(tag+' → displayed')
    }
  }
  root.onkeydown = e=>{
    if (ux&&state.alternate&&e.key==='Escape'&&!e.isComposing) {
      e.preventDefault()
      el('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    let focus
    if ('alternate' in d) {
      state.alternate = !state.alternate
      draw()
      scene.querySelector('[data-alternate]').focus({preventScroll:true})
      return
    }
    if ('request' in d) {
      if (f.dirty) f.version++
      f.pending.push({...f.draft,version:f.version})
      f.dirty = f.error = false
      record('v'+f.version+' → requested')
      focus = '[data-finish]'
    } else if ('late' in d) {
      const index = f.pending.findIndex(r=>r.version<f.version||f.dirty)
      if (index<0) {
        f.pending.unshift({version:17,title:'A weekend in Seoul',intro:'Notes from a two-day visit.'})
        record('v17 → requested')
        f.last = ''
        state.step = 0
      } else resolve(index,false)
    } else if ('finish' in d||'fail' in d) {
      resolve(f.pending.findIndex(item=>item.version===f.version),'fail' in d)
      focus = f.error?'[data-request]':ux?'[data-review]':'[data-edit=title]'
    } else if ('review' in d) f.reviewed = !f.reviewed
    paint()
    if (focus) el(focus).focus()
  }
  paint()
}
