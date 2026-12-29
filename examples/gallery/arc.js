function readerLetter(state,labels) {
  const {flow:f,ux} = state
  const june = !!state.step
  const open = ux?state.alternate:f.open
  f.collection ??= 'essays'
  const name = f.collection==='essays'?'Essays':'Field notes'
  const count = f.collection==='essays'?3:2
  const status = f.verified?'File checked by you':f.download?'Download requested · Check your file':
    f.ready?'File ready to download':f.failed?'Could not prepare this file. Try again.':'No file prepared'
  const ink = `<svg viewBox="0 0 1000 108" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 69C23 61 70-5 68 19S28 97 35 68 103 7 94 32 62 64 48 60C67 40 92 48 82 68S26 94 26 78M90 53q-8 31 18 2t3 9q6 14 22-4t-1 7l36-3M105 39l2-4M30 91l130-14"/>
    <path d="M179 68q65-74 52-25t-16 17q-2-16 7-39m-50 57q26-24 70-29m-6 12q27-14 8 1t17-3q-8 26 15-6t-2 7q13 18 36-3m-59-17 1-3M224 81l89-13"/>
    <path d="M337 33c-16 26-26 55 4 39s65-61 37-56-8 101 19 86 37-68 32-61-24 50-8 28 26-26 18-9 27 2 29 0m-83-3q76-37 94-21"/>
    <path d="M493 30c24-19 95-26 81-3s-79 72-64 54 74-48 73-26-104 54-81 35m51-70-37 64m78-41q-15 46 19 14t0 8q15 6 23-14t-1 10q8 13 49-10m-86-18 2-4"/>
    <path d="M698 74c73-118 72-23 30-41-2 19 35 23 8 44s-76-14-7-9c37 6 55-52 54-44s-32 81-21 58 34-42 25-16 25-16 22-3 15-2 37-5m-109 34 104-19"/>
    <path d="M869 43c-11-29 54-43 25 14s-55 49-28 19 80-80 66-47-37 55-19 42 23-34 18-22-5 33 17 5q-9 31 10 4t0 4q6 7 31-12M893 90q63-25 100-20"/>
  </svg>`
  return `<section class="work ar-letter">
    <div class="brandbar"><strong>Sunday Library</strong><button data-view="info">Reader resources</button></div>
    <div class="ar-ink">${ink}</div>
    <div class="ar-copy">
      <span>April 8, 2027</span>
      ${june?'':'<button data-date>Jump to June</button>'}
      <h2>A letter to our readers</h2>
      <p>For six years, you’ve saved essays here for a quieter Sunday. This summer, we’ll close the reading room. We want you to take those stories with you.</p>
      <p>We can give you the titles and links in each folder. The articles themselves stay with their publishers.</p>
      <div class="ar-by">With thanks,<br><i>Billy &amp; the Library team</i></div>
    </div>
    <div class="ar-dates">
      <div class="ar-side"><h3>What happens next</h3>
        ${june?'<button data-date>Back to April</button>':''}
      </div>
      <div class="ar-entry">
        <div role="status" class="ar-milestone">
          <b>${june?'June 30, 2027 · 18:00&nbsp;UTC':'April 8, 2027 · Notice'}</b>
          <p>${june?'Access ends at this time. Export your saved links before the deadline.':'Exports are open. You can keep reading until the end of June.'}</p>
        </div>
        <div class="ar-path">Settings → Library → Export</div>
        <button ${ux?'data-alternate':'data-export'} aria-expanded="${!!open}">${ux?(open?labels.undo:labels.action):(open?'Close library':'Export collection')}</button>
        ${ux?`<pre role="status">${name} · ${f.failed&&open?'Retry available':status}</pre>`:''}
        ${open?`<section class="ar-library" aria-label="Export a sample collection">
          ${ux?`<h4>1 · Open Settings</h4><p>Choose Library. Older links to Reading Room now lead here.</p>
            <h4>2 · Choose a collection</h4>`:''}
          <div class="ar-options" role="group" aria-label="Collection">
            <button data-folder="essays" aria-pressed="${f.collection==='essays'}">Essays (3)</button>
            <button data-folder="notes" aria-pressed="${f.collection==='notes'}">Field notes (2)</button>
          </div>
          ${ux?'<h4>3 · Export and check the file</h4>':''}
          <p>${count} titles and links · JSON</p>
          ${!ux||f.failed?`<p role="${f.failed?'alert':'status'}">${status}</p>`:''}
          <div class="ar-actions">
            ${f.ready?`<button data-file>Download JSON</button>
              ${ux&&f.download?`<button data-verify>${f.verified?'Undo check':'I checked '+count+' links'}</button>`:''}`:
              `<button data-prepare>${f.failed?'Retry export':'Prepare export'}</button>
              <button data-test aria-pressed="${!!f.failNext}">${f.failNext?'Use normal export':'Fail next export'}</button>`}
          </div>
        </section>`:''}
      </div>
    </div>
    <div class="ar-signoff">Sunday Library · Fictional notice and sample links</div>
  </section>`
}

function bindReaderLetter(scene,state,draw) {
  const {flow:f,ux} = state
  const root = scene.querySelector('.ar-letter')
  const disclosure = ux?'[data-alternate]':'[data-export]'
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.key==='Escape'&&!e.isComposing&&root.querySelector('.ar-library')) {
      e.preventDefault()
      root.querySelector(disclosure).click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('date' in d) {
      state.step = state.step?0:1
      render('[data-date]')
      scene.querySelector(state.step?'.ar-dates':'.ar-copy').scrollIntoView({block:'start'})
      return
    }
    if ('alternate' in d||'export' in d) {
      if (ux) state.alternate = !state.alternate
      else f.open = !f.open
      return render(disclosure)
    }
    if ('folder' in d) {
      if (f.collection!==d.folder) {
        f.collection = d.folder
        f.ready = f.failed = f.download = f.verified = f.failNext = false
      }
      return render('[data-folder="'+f.collection+'"]')
    }
    if ('test' in d) {
      f.failNext = !f.failNext
      return render('[data-test]')
    }
    if ('prepare' in d) {
      f.failed = !!f.failNext
      f.failNext = false
      f.ready = !f.failed
      return render(f.ready?'[data-file]':'[data-prepare]')
    }
    if ('file' in d) {
      const titles = f.collection==='notes'?['First frost','Marsh birds']:['Sunday light','At the mill','City trees']
      const links = titles.map((title,i)=>({title,url:'https://library.example/'+f.collection+'/'+(i+1)}))
      const file = new Blob([JSON.stringify({collection:f.collection,links},null,2)],{type:'application/json'})
      const a = document.createElement('a')
      a.href = URL.createObjectURL(file)
      a.download = 'sunday-'+f.collection+'.json'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),1000)
      f.download = true
      f.verified = false
      return render('[data-file]')
    }
    if ('verify' in d) {
      f.verified = !f.verified
      return render('[data-verify]')
    }
  }
}
