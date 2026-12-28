function journalPreview(id) {
  const newer = id===42
  const title = newer?'The last ferry':'A morning crossing'
  const sky = newer?'#ffc7a1':'#cfe7e6'
  const sea = newer?'#494261':'#275158'
  return `<div class="nf-journal" style="background:${sky};color:#182938;padding:clamp(18px,4%,40px);border-radius:16px">
    <div style="font:600 13px/1.5 monospace;letter-spacing:.08em">FIELD NOTES / EDITION&nbsp;${id}</div>
    <div style="font:400 clamp(34px,5cqw,64px)/1.1 Georgia,serif;letter-spacing:-.045em;margin:24px 0">${title}</div>
    <svg viewBox="0 0 640 210" style="display:block;width:100%" aria-label="A ferry crossing the bay" role="img">
      <circle cx="${newer?495:132}" cy="${newer?94:48}" r="44" fill="${newer?'#fb7252':'#fff9dd'}"/>
      <path fill="${newer?'#997894':'#86b7ad'}" d="M0 85 96 67 166 88 317 49 388 85 462 71 640 98V144H0Z"/>
      <path fill="${sea}" d="M0 90 180 117 286 111 318 125 464 92 568 98 640 71V210H0Z"/>
      <g transform="translate(${newer?235:375} 117)"><path fill="#fffdfa" d="M-62 18H68L48 33H-46ZM-41 15V0H26L46 15ZM-32-4V-16H-19V-4Z"/><path stroke="#293a4b" stroke-width="5" stroke-dasharray="7 5" d="M-34 8H25"/></g>
      <path stroke="#fff9dd" opacity=".65" stroke-width="2" d="M24 139h91m-25 18h104m292 7h105m-442 21h167m90-4h78m-226-20h80"/>
    </svg>
  </div>`
}
function buildPreviews(state,labels) {
  const {flow:f,ux} = state
  f.build ??= 41
  f.notes ??= {41:{draft:'',saved:''},42:{draft:'',saved:''}}
  const id = f.build
  const note = f.notes[id]
  const open = !ux||state.alternate
  const other = id===41?42:41
  return `<section class="work nf-builds">
    <div class="brandbar"><strong><svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true"><path stroke="#079ba9" stroke-width="3" d="M16 0v9m0 14v9M0 16h9m14 0h9M5 5l6 6m10 10 6 6M5 27l6-6M21 11l6-6"/><path fill="#079ba9" d="M12 12h8v8h-8z"/></svg>netlify</strong><button data-view="info">Build context</button></div>
    <div class="nf-wrap">
      <small>Journal / Deploy previews</small>
      <h2>Site previews</h2>
      <div class="nf-stage">
        <div class="nf-bar">
          <h3>Pinned · Build ${id}</h3>
          ${note.expired?'<span>Preview expired</span>':'<a data-open target="_blank" rel="noopener">Open preview #'+id+' ↗</a>'}
        </div>
        ${note.expired?`<div class="nf-expired" role="status">Build ${id} is no longer available.${ux?' Local notes remain with this build.':''}</div>`:journalPreview(id)}
        <div class="nf-status" role="status">${state.step?'Build 42 ready':'Build 42 in progress'}${ux?' · Reviewing #'+id:''}</div>
        <div class="nf-controls">
          ${state.step?`<button data-switch>Switch to build ${other}</button>`:''}
          ${ux?`<button data-alternate aria-expanded="${open}">${open?labels.undo:'Annotate build '+id}</button>`:''}
        </div>
        ${ux?`<div class="decision-note" role="status"></div>`:''}
        ${open?`<div class="nf-editor">
          <label for="nf-text">${ux?'Review for #'+id:'Review note'}</label>
          <textarea id="nf-text" rows="3" maxlength="280" placeholder="What should change in this edition?" aria-describedby="nf-hint"></textarea>
          <div id="nf-hint"></div>
          <button data-save>Save note for #${id}</button>
          <button data-revert>${note.previous===undefined?"Revert draft":"Undo revert"}</button>
        </div>`:''}
      </div>
      <div class="nf-lab"><span>Local simulation</span>
        ${id===41?`<button data-run>${state.step?'Replay build':'Finish newer build'}</button>`:''}
        <button data-expire>${note.expired?'Restore preview':'Expire preview'}</button>
      </div>
    </div>
  </section>`
}
function bindBuildPreviews(scene,state,draw) {
  const root = scene.querySelector('.nf-builds')
  const f = state.flow
  const id = f.build
  const note = f.notes[id]
  const link = root.querySelector('[data-open]')
  let url
  if (link) {
    const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>Field notes · Build ${id}</title><main style="max-width:980px;margin:4% auto;padding:0 12px;container-type:inline-size">
      <h1 style="font:600 18px Arial,sans-serif">Journal · Build ${id}</h1>${journalPreview(id)}</main></html>`
    url = URL.createObjectURL(new Blob([html],{type:'text/html'}))
    link.href = url
  }
  function update(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  const input = root.querySelector('textarea')
  function feedback() {
    const dirty = note.draft!==note.saved
    const status = dirty?'Unsaved draft':note.saved?'Note saved locally':'No note saved'
    const other = id===41?42:41
    const sibling = f.notes[other]
    if (state.ux) root.querySelector('.decision-note').textContent = status+' · Build '+id+
      (sibling.draft!==sibling.saved?' · Unsaved draft on #'+other:'')
    if (input) {
      root.querySelector('#nf-hint').textContent = note.expired?'Restore this preview before saving.':
        dirty&&!note.draft.trim()?'Write a note or revert the draft.':note.draft.length+' / 280 · '+(state.ux?'Stored on this page only':status)
      root.querySelector('[data-save]').disabled = note.expired||!dirty||!note.draft.trim()
      root.querySelector('[data-revert]').disabled = !dirty&&note.previous===undefined
    }
  }
  if (input) {
    input.value = note.draft
    input.oninput = ()=>{note.draft = input.value;delete note.previous;feedback()}
    input.onkeydown = e=>{
      if (state.ux&&e.key==='Escape'&&!e.isComposing) {
        e.preventDefault()
        root.querySelector('[data-alternate]').click()
      }
    }
  }
  feedback()
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('run' in d) {
      state.step = state.step?0:1
      return update('[data-run]')
    }
    if ('switch' in d) {
      f.build = id===41?42:41
      return update('[data-switch]')
    }
    if ('expire' in d) {
      note.expired = !note.expired
      return update('[data-expire]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return update('[data-alternate]')
    }
    if ('save' in d&&!note.expired&&note.draft.trim()) note.saved = note.draft
    else if ('revert' in d) {
      if (note.previous===undefined) {
        note.previous = note.draft
        note.draft = note.saved
      } else {
        note.draft = note.previous
        delete note.previous
      }
    } else return
    update('#nf-text')
  }
  return ()=>{if (url) URL.revokeObjectURL(url)}
}
