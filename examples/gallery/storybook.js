// Shared links carry only a built-in variant, a canvas width and the gallery edition.
const sbStates = ['idle','error','uploading','complete']
const sbStories = ['Default','Error variant','Uploading','Complete']
function restoreStory(state,gallery) {
  state.flow.gallery = gallery
  const query = new URLSearchParams(location.search || document.querySelector('meta[name=upload-story]')?.content)
  if (!query.has('state')&&!query.has('w')) return
  if (gallery&&['design','ux'].includes(query.get('edition'))) state.ux = query.get('edition')==='ux'
  const step = sbStates.indexOf(query.get('state'))
  const width = query.get('w')
  if (step<0||!['360','640'].includes(width)||(!state.ux&&width==='640')||
      query.getAll('state').length!==1||query.getAll('w').length!==1) {
    state.flow.unsupported = true
    return
  }
  state.step = step
  state.alternate = width==='640'
}
function storyCanvas(state,labels) {
  const {ux,alternate,step,flow:f} = state
  const width = ux&&alternate?640:360
  const key = sbStates[step]
  const query = '?state='+key+'&w='+width
  const link = query+(f.gallery!==false?'&edition='+(ux?'ux':'design')+'#storybook':'')
  const statuses = ['Choose a sample PDF.','Upload interrupted. Your file is retained.','Uploading 48% · Paused for review','Upload complete.']
  const actions = [
    [['Use sample PDF',2]],
    [['Retry upload',2],['Remove file',0]],
    [['Finish upload',3],['Simulate failure',1],['Cancel upload',0]],
    [['Start over',0]],
  ]
  return `<div class="work sb-studio">
    <div class="brandbar"><strong><svg width="28" height="34" viewBox="0 0 28 34" aria-hidden="true"><path d="M2 3L26 1V33L2 31Z" fill="#ff4785"/><path d="M18 1V7L20 5L22 7V1M19 13C19 7 9 7 9 13C9 18 19 17 19 23C19 29 9 28 9 22" fill="none" stroke="white" stroke-width="3"/></svg>Storybook</strong>
      <span>Components / Forms</span><button data-view="info">Component notes</button></div>
    <div class="sb-hero"><h2>Upload stories</h2><p>Inspect the PDF upload button in four states.</p></div>
    <div class="sb-workbench">
      ${f.unsupported?'<div class="sb-warning" role="alert">Unsupported story or width. Open the default story at 360 px to continue.<button data-default>Use default story</button></div>':`
      <div class="sb-toolbar">
        <button aria-expanded="${!f.hidden}" aria-controls="sb-stories" data-tree>${f.hidden?'Show stories':'Hide stories'}</button>
        <span>Upload / ${sbStories[step]}</span>
        ${ux?`<button data-alternate>${alternate?labels.undo:labels.action}</button>`:''}
      </div>
      <div class="sb-layout">
        <div id="sb-stories" role="group" aria-label="Upload stories" ${f.hidden?'hidden':''}>
          <strong>Upload</strong>
          ${sbStories.map((name,i)=>`<button data-story="${i}" aria-pressed="${step===i}">${name}</button>`).join('')}
        </div>
        <section class="sb-area" aria-label="Story preview">
          <div class="sb-axis"><strong>Canvas</strong><span>${width} px</span>
            <div class="sb-pan" hidden><button data-pan="left" aria-label="Scroll canvas left">←</button>
              <button data-pan="right" aria-label="Scroll canvas right">→</button></div></div>
          <div class="sb-scroll" tabindex="0" role="region" aria-label="Scrollable canvas">
            <div class="sb-viewport" style="width:${width}px">
              <div class="sb-component" data-state="${key}">
                <div><strong>${step?'workshop.pdf':'Project attachment'}</strong>
                  <p role="status">${statuses[step]}</p>
                  ${step===2?'<progress aria-label="Upload progress" value="48" max="100"></progress>':''}</div>
                <div class="sb-buttons">${actions[step].map(([name,to],i)=>
                  `<button data-transition="${to}" class="${i?'':'sb-primary'}">${name}</button>`).join('')}</div>
              </div>
            </div>
          </div>
          <div class="sb-share decision-note">
            <div><strong>Reproduction link</strong><code tabindex="0">${query}</code></div>
            <div class="sb-links">${ux&&f.gallery===false?'<button data-save>Save example</button>':''}<button data-copy>Copy link</button><a href="${link}" target="_blank" rel="noopener">Open in new tab</a></div>
            <p role="status"></p>
          </div>
        </section>
      </div>`}
    </div><p class="sb-foot">Local example · Sample file only · No network upload</p>
  </div>`
}
function bindStoryCanvas(scene,state,draw) {
  const root = scene.querySelector('.sb-studio')
  const f = state.flow
  const viewport = root.querySelector('.sb-scroll')
  const pan = root.querySelector('.sb-pan')
  function syncPan() {
    pan.hidden = viewport.scrollWidth<=viewport.clientWidth+1
    pan.querySelector('[data-pan=left]').disabled = viewport.scrollLeft<1
    pan.querySelector('[data-pan=right]').disabled = viewport.scrollLeft+viewport.clientWidth>=viewport.scrollWidth-1
  }
  const observer = new ResizeObserver(syncPan)
  if (viewport) {
    syncPan()
    viewport.onscroll = syncPan
    observer.observe(viewport)
  }
  function save() {
    // Keep the built-in fixture and scripts. Exclude transient inputs and local paths.
    const html = document.documentElement.cloneNode(true)
    html.querySelector('#scene').replaceChildren()
    html.querySelector('meta[name=upload-story]')?.remove()
    const preset = document.createElement('meta')
    preset.name = 'upload-story'
    preset.content = root.querySelector('.sb-share code').textContent
    html.querySelector('head').append(preset)
    const file = new Blob(['<!doctype html>\n',html.outerHTML],{type:'text/html;charset=utf-8'})
    const a = document.createElement('a')
    a.download = 'upload-'+sbStates[state.step]+'-'+(state.alternate?640:360)+'.html'
    a.href = URL.createObjectURL(file)
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
    root.querySelector('.sb-share [role=status]').textContent = 'Portable example prepared. Open the HTML file offline.'
  }
  function show(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  async function copy(button) {
    const status = root.querySelector('.sb-share [role=status]')
    const link = root.querySelector('.sb-share a')
    if (button.getAttribute('aria-busy')==='true') return
    button.setAttribute('aria-busy','true')
    try {
      await navigator.clipboard.writeText(link.href)
      if (button.isConnected) status.textContent = location.protocol==='file:'?'Local link copied. Open it with the same file path.':'Link copied.'
    } catch {
      if (!button.isConnected) return
      status.textContent = 'Copy unavailable. Copy the selected link manually.'
      const input = document.createElement('input')
      input.readOnly = true
      input.value = link.href
      input.setAttribute('aria-label','Story link')
      status.append(input)
      input.focus()
      input.select()
    } finally {
      button.removeAttribute('aria-busy')
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing) return
    if (root.querySelector('.sb-share input')) {
      event.preventDefault()
      root.querySelector('.sb-share [role=status]').textContent = ''
      root.querySelector('[data-copy]').focus()
    } else if (f.hidden) {
      event.preventDefault()
      root.querySelector('[data-tree]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('pan' in d) {
      viewport.scrollLeft = d.pan==='left'?0:viewport.scrollWidth
      syncPan()
      pan.querySelector('button:enabled')?.focus({preventScroll:true})
      return
    }
    if ('save' in d) return save()
    if ('copy' in d) return copy(button)
    if ('default' in d) {
      f.unsupported = false
      state.step = 0
      state.alternate = false
      return show('[data-story="0"]')
    }
    if ('tree' in d) {
      f.hidden = !f.hidden
      return show('[data-tree]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return show('[data-alternate]')
    }
    if ('story' in d) {
      state.step = Number(d.story)
      return show('[data-story="'+d.story+'"]')
    }
    if ('transition' in d) {
      state.step = Number(d.transition)
      show('.sb-component .sb-primary')
    }
  }
  return ()=>observer.disconnect()
}
