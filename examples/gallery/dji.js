const flightFrames = [
  {name:'Summit',body:'Studio 3',id:'SUM-018',lens:'70 mm',aperture:'f/2.8',iso:400,
    subject:'A hiker on a sunlit alpine ridge above the clouds',note:'A longer lens brings the distant ridges close to the trail.'},
  {name:'Coast',body:'Air 2',id:'CST-042',lens:'24 mm',aperture:'f/4',iso:100,
    subject:'A white lighthouse on a cliff above turquoise water',note:'A wide view holds the lighthouse and the curve of the shore in one frame.'},
]

function flightGallery(state,labels) {
  const {step,ux,flow} = state
  const compare = ux && state.alternate
  const current = flightFrames[step]
  const photo = shot=>`<div class="flight-photo" data-frame="${shot.id}" role="img" aria-label="${shot.subject}"></div>`
  const settings = shot=>flow[shot.id]?'Camera and settings unavailable':`${shot.lens} · ${shot.aperture} · ISO ${shot.iso}`
  const frame = (shot,i)=>{
    const copy = !!flow[shot.id]
    const selected = step===i
    return `<section class="flight-tile" aria-label="${shot.name} settings" data-shot="${shot.id}" data-current="${selected}">
      <button class="flight-open" data-enlarge="${i}" aria-label="Enlarge ${shot.name}" aria-haspopup="dialog">
        ${photo(shot)}<span aria-hidden="true">＋</span>
      </button>
      <div class="flight-caption">
        <div class="flight-label">${shot.id}${compare&&selected?' · Current frame':''}</div>
        <h3>${shot.name}${copy?' · Shared copy':' · '+shot.body}</h3>
        <p class="flight-settings" role="status">${settings(shot)}</p>
        <p>${shot.note}</p>
        <button data-copy="${i}">${copy?'Restore original':'View shared copy'}</button>
        ${copy?'<p class="flight-missing">This copy has no capture data. Restore the original for settings.</p>':''}
      </div>
      <dialog aria-label="${shot.name} preview">
        <div class="flight-inspect" tabindex="-1" role="region" aria-label="Inspect ${shot.name}">${photo(shot)}</div>
        <div class="flight-line"><div><strong>${shot.name} · ${copy?'Shared copy':shot.body}</strong><p>${settings(shot)}</p></div>
          <button data-zoom aria-pressed="false">Inspect at 2×</button>
          <button data-close autofocus>Close preview</button>
        </div>
      </dialog>
    </section>`
  }
  const missing = !!flow[current.id]
  const notes = [current.id,current.name,current.body,settings(current),current.note].join('\n')
  return `<section class="work flight-gallery">
    <div class="brandbar"><strong>DJI</strong><span>Camera / Field tests</span><button data-view="info">Shoot notes</button></div>
    <div class="flight-main">
      <div class="flight-line">
        <h2>Through the lens</h2>
        <div class="flight-actions" role="group" aria-label="Current shot">
          ${flightFrames.map((s,i)=>`<button data-pick="${i}" aria-pressed="${step===i}">${s.name}</button>`).join('')}
          ${ux?`<button data-alternate aria-pressed="${compare}">${compare?labels.undo:labels.action}</button>`:''}
        </div>
      </div>
      <div class="flight-frames" data-compare="${compare}">${compare?flightFrames.map(frame).join(''):frame(current,step)}</div>
    </div>
    ${ux?`<div class="decision-note">
      <div><strong>Current · ${current.name}</strong><p>${current.id} · ${missing?'No settings to export':current.body+' · '+settings(current)}</p></div>
      ${missing?'<button disabled>Download settings</button>':
        `<a download="${current.id}.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(notes)}">Download settings</a>`}
    </div>`:''}
  </section>`
}

function bindFlightGallery(scene,state,draw) {
  const root = scene.querySelector('.flight-gallery')
  root.onkeydown = event=>{
    const crop = event.target
    if (!crop.classList.contains('flight-zoom') || event.altKey || event.ctrlKey || event.metaKey) return
    const moves = {ArrowLeft:[-48,0],ArrowRight:[48,0],ArrowUp:[0,-48],ArrowDown:[0,48]}
    if (event.key==='Home') crop.scrollTop = 0
    else if (event.key==='End') crop.scrollTop = crop.scrollHeight
    else if (Object.hasOwn(moves,event.key)) crop.scrollBy(...moves[event.key])
    else return
    event.preventDefault()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('enlarge' in d) {
      button.focus({preventScroll:true})
      const dialog = button.closest('.flight-tile').querySelector('dialog')
      const zoom = dialog.querySelector('[data-zoom]')
      const region = dialog.querySelector('.flight-inspect')
      region.classList.remove('flight-zoom')
      region.tabIndex = -1
      zoom.textContent = 'Inspect at 2×'
      zoom.setAttribute('aria-pressed','false')
      dialog.showModal()
      dialog.scrollTop = 0
      return
    }
    if ('zoom' in d) {
      const region = button.closest('dialog').querySelector('.flight-inspect')
      const active = region.classList.toggle('flight-zoom')
      region.tabIndex = active?0:-1
      button.setAttribute('aria-pressed',String(active))
      button.textContent = active?'Fit frame':'Inspect at 2×'
      if (active) {
        region.scrollLeft = (region.scrollWidth-region.clientWidth)/2
        region.scrollTop = (region.scrollHeight-region.clientHeight)/2
        region.focus({preventScroll:true})
      }
      return
    }
    if ('close' in d) return button.closest('dialog').close()
    if ('alternate' in d) state.alternate = !state.alternate
    if ('pick' in d) state.step = Number(d.pick)
    if ('copy' in d) {
      const id = flightFrames[d.copy].id
      state.flow[id] = !state.flow[id]
    }
    const focus = 'alternate' in d?'[data-alternate]':'pick' in d?'[data-pick="'+d.pick+'"]':'[data-copy="'+d.copy+'"]'
    draw()
    scene.querySelector(focus).focus()
  }
}
