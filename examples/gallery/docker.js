const imageManifests = {
  v4:{
    amd64:'7c23bd8540c90dac8cd7e9542c13b98c7cda52eabf3a1e980aa957998ba39ae1',
    arm64:'1f9d8d42760bb0ad6ac2befd08619bc5c3d140b2a7dbd4b52865540d939eaa10',
  },
  v3:{amd64:'31e598d48d726527d4cc0b7a221d5cc4cf67650635020fbae99420081134e7a8'},
  edge:{amd64:'71fc',arm64:'8ddc'},
}
function pullTarget(state,labels) {
  const {flow:f,ux} = state
  f.tag ??= 'v4'
  f.platform ??= 'amd64'
  const digest = imageManifests[f.tag][f.platform]
  const full = /^[a-f0-9]{64}$/.test(digest??'')
  const arch = f.platform.toUpperCase()
  const platform = 'linux/'+f.platform
  const prefix = digest?.slice(0,4)
  const command = full?'docker pull --platform '+platform+' registry.example.invalid/studio/sample-api@sha256:'+digest:''
  const expanded = ux&&state.alternate
  function choice(group,names,current) {
    return `<div role="group" aria-label="${group}">${names.map(name=>`<button data-${group}="${name}" aria-pressed="${name===current}">${group==='platform'?name.toUpperCase():name}</button>`).join('')}</div>`
  }
  const unavailable = !digest?'No ARM64 manifest for this tag.':'Preview only · Digest abbreviated'
  const target = `<div class="dk-match">
    <b>ARM laptop</b>
    ${f.platform==='arm64'?'<span>Platform matches linux/arm64</span>':'<span>AMD64 targets a different machine.</span><button data-match>Use ARM64</button>'}
  </div>`
  return `<section class="work dk-image">
    <div class="brandbar"><strong><svg width="44" height="31" viewBox="0 0 44 31" fill="#475bff" aria-hidden="true"><path d="M1 16h31q4 0 6-4l5 2q-2 5-8 5Q30 30 16 30T1 16M3 10h5v5H3zm6 0h5v5H9zm6 0h5v5h-5zm6 0h5v5h-5zm6 0h5v5h-5zM9 4h5v5H9zm6 0h5v5h-5zm6 0h5v5h-5z"/></svg>docker</strong>
    <button data-view="info">Image details</button></div>
    <div class="dk-body">
      <small>Studio / sample-api</small>
      <h2>Choose an image</h2>
      <div class="dk-choices">
        <div><h3>Image tag</h3>${choice('tag',Object.keys(imageManifests),f.tag)}</div>
        <div><h3>Linux architecture</h3>${choice('platform',['amd64','arm64'],f.platform)}</div>
        ${ux?target:''}
      </div>
      ${!full?`<div class="dk-warning" role="alert">${unavailable}<button data-recover>Use v4 for ${arch}</button></div>`:''}
    </div>
    <div class="dk-terminal">
      <div class="dk-row"><h3>Pull command</h3>
        ${ux?`<button data-alternate aria-expanded="${expanded}">${expanded?labels.undo:labels.action}</button>`:''}
      </div>
      <div class="dk-identity" role="status">sample-api:${f.tag} · ${platform}</div>
      ${ux&&full?`<div class="dk-pin">Pinned digest <b>${prefix}…${digest.slice(-4)}</b> · 64 digits</div>`:''}
      ${expanded?`<div class="dk-inspect">
        <span>${platform}${digest?' · '+prefix+'…':' · No manifest'}</span>
        <b>${full?'64 hexadecimal digits':digest?'Incomplete digest':'Unavailable'}</b>
        ${digest?`<code>sha256:${digest}${full?'':'…'}</code>`:''}
      </div>`:''}
      ${full?`<pre tabindex="0" aria-label="Full pull command">${command}</pre>`:
        `<div class="dk-missing">${digest?'sha256:'+digest+'… · Preview only':'Manifest unavailable'} · No command generated</div>`}
      <div class="dk-row dk-actions">
        <button data-copy ${full&&!f.copying?'':'disabled'}>${ux?'Copy for '+arch:'Copy command'}</button>
        <span data-feedback role="status">${f.copying?'Copying '+f.copying+'…':''}</span>
      </div>
      <p>Offline sample · The registry and image digests are fictional.</p>
    </div>
  </section>`
}
function bindPullTarget(scene,state,draw) {
  const root = scene.querySelector('.dk-image')
  const f = state.flow
  root.pullFlow = f
  function update(selector) {
    state.step = Number(f.platform==='arm64')
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.isComposing) return
    if (e.key==='Escape'&&state.ux&&state.alternate) {
      e.preventDefault()
      return root.querySelector('[data-alternate]').click()
    }
    const group = e.target.closest('[role=group]')
    if (!group) return
    const choices = [...group.querySelectorAll('button')]
    const index = choices.indexOf(e.target)
    const next = {Home:0,End:choices.length-1,ArrowRight:(index+1)%choices.length,ArrowLeft:(index+choices.length-1)%choices.length}[e.key]
    if (next===undefined) return
    e.preventDefault()
    choices[next].click()
  }
  root.onclick = async e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return update('[data-alternate]')
    }
    if ('tag' in d||'recover' in d) {
      f.tag = d.tag??'v4'
      return update('[data-tag="'+f.tag+'"]')
    }
    if ('platform' in d||'match' in d) {
      f.platform = d.platform??'arm64'
      return update('[data-platform="'+f.platform+'"]')
    }
    if (!('copy' in d)||b.disabled||f.copying) return
    const pre = root.querySelector('pre')
    const target = root.querySelector('.dk-identity').textContent
    const feedback = root.querySelector('[data-feedback]')
    f.copying = target
    b.setAttribute('aria-disabled','true')
    feedback.textContent = 'Copying…'
    try {
      await navigator.clipboard.writeText(pre.textContent)
      feedback.textContent = 'Copied '+target
    } catch {
      if (!root.isConnected) return
      pre.focus()
      const range = document.createRange()
      range.selectNodeContents(pre)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      feedback.textContent = 'Copy blocked. Copy the selected command manually.'
    } finally {
      f.copying = null
      const active = scene.querySelector('.dk-image')
      if (active?.pullFlow===f) {
        const copy = active.querySelector('[data-copy]')
        copy.removeAttribute('aria-disabled')
        copy.disabled = !active.querySelector('pre')
        if (active!==root) active.querySelector('[data-feedback]').textContent =
          feedback.textContent.startsWith('Copied')?'Copied '+target:'Copy failed for '+target
      }
    }
  }
}
