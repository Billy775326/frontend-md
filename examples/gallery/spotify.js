const walkTracks = {
  Orbit:{file:'spotify-orbit.mp3',start:72,color:'#ef774b',ink:'#3a1653'},
  Iris:{file:'spotify-iris.mp3',start:24,color:'#cedbfd',ink:'#2c3aab'},
  Echo:{file:'spotify-echo.mp3',start:45,color:'#f5d650',ink:'#a41e5c'},
}
const walkName = id=>id==='copy'?'Echo':id
function walkArtwork(id) {
  const name = walkName(id)
  const {color,ink} = walkTracks[name]
  const rings = Array.from({length:14},(_,i)=>{
    if (name==='Iris') return `<ellipse cx="150" cy="150" rx="117" ry="40" transform="rotate(${i*13} 150 150)"/>`
    if (name==='Echo') return `<path d="M-20 ${80+i*11}q80 -96 170 0t180 0"/>`
    return `<ellipse cx="150" cy="${80+i*11}" rx="130" ry="61" transform="rotate(-31 150 150)"/>`
  }).join('')
  return `<svg viewBox="0 0 300 300" role="img" aria-label="${name} cover">
    <rect width="300" height="300" fill="${color}"/><g stroke="${ink}" stroke-width="4" fill="none">${rings}</g>
    <circle cx="150" cy="150" r="28" fill="${ink}"/><circle cx="150" cy="150" r="6" fill="${color}"/>
  </svg>`
}

function eveningMix(state,labels) {
  const f = state.flow
  f.now ??= 'Orbit'
  f.queue ??= ['Iris','Echo']
  return `<section class="work evening-mix">
    <div class="brandbar"><strong>Spotify</strong><span>Evening walk</span><button data-view="info">Session</button></div>
    <div class="mix-body">
      <div class="mix-cover"></div>
      <div class="mix-list">
        <div class="mix-row"><h2>Up next</h2>
          ${state.ux?`<button data-alternate data-short="${labels.action}" data-large="${labels.undo}"></button>`:''}
        </div>
        <div class="mix-entries"></div>
        <div class="mix-actions"></div>
        <div class="mix-status" role="status"></div>
        ${state.ux?`<div class="decision-note">
          <button data-copy>Queue Echo again</button>
          <label><input type="checkbox" data-failure> Fail next move locally</label>
        </div>`:''}
      </div>
    </div>
    <div class="mix-player">
      <audio preload="auto" src="${walkTracks[walkName(f.now)].file}"></audio>
      <div class="mix-current"></div>
      <div class="mix-controls">
        <button data-play aria-label="Play preview"></button>
        <button data-next>Next track</button>
      </div>
      <div class="mix-time">
        <output aria-live="off"></output>
        <progress aria-label="Preview progress" value="0" max="10"></progress>
      </div>
      <span data-audio-status role="status">Preview paused</span>
    </div>
  </section>`
}

function bindEveningMix(scene,state) {
  const root = scene.querySelector('.evening-mix')
  const find = css=>root.querySelector(css)
  const f = state.flow
  const audio = find('audio')
  const play = find('[data-play]')
  const compact = find('[data-alternate]')
  const failure = find('[data-failure]')
  const entry = id=>id==='copy'?'Echo copy':id
  const stamp = sec=>[Math.floor(sec/60),Math.floor(sec%60)].map(n=>String(n).padStart(2,'0')).join(':')
  function tick() {
    find('output').textContent = stamp(walkTracks[walkName(f.now)].start+audio.currentTime)
    const progress = find('progress')
    if (Number.isFinite(audio.duration)) progress.max = audio.duration
    progress.value = audio.currentTime
  }
  function transport() {
    play.setAttribute('aria-label',audio.paused?'Play preview':'Pause preview')
    play.innerHTML = audio.paused?'&#9654;':'&#10074;&#10074;'
    find('[data-audio-status]').textContent = audio.ended?'Queue ended':audio.paused?'Preview paused':'Preview playing'
    tick()
  }
  function player() {
    const small = state.ux && state.alternate
    root.classList.toggle('mix-small',small)
    if (compact) {
      compact.textContent = small?compact.dataset.large:compact.dataset.short
      compact.setAttribute('aria-expanded',!small)
    }
    const art = walkArtwork(f.now)
    find('.mix-cover').innerHTML = art
    find('.mix-current').innerHTML = art+`<strong>${small?'Now playing · ':''}${entry(f.now)}</strong>`
  }
  function queue(message=f.message||'',focus) {
    f.message = message
    const [next] = f.queue
    find('.mix-entries').innerHTML = f.queue.map((id,i)=>`<div class="mix-row">
      ${walkArtwork(id)}<strong>${i?entry(id):'Next · '+entry(id)}</strong>
      ${i?`<button data-move="${id}">Move ${entry(id)} to next</button>`:''}
    </div>`).join('') || '<p>Nothing queued</p>'
    find('.mix-actions').innerHTML = f.undo?`<button data-undo>${state.ux?'Undo move':'Undo reorder'}</button>`:''
    find('.mix-status').textContent = message
    find('[data-next]').disabled = !next
    if (failure) {
      find('[data-copy]').disabled = f.queue.includes('copy') || f.now==='copy'
      failure.checked = !!f.fail
      failure.disabled = f.queue.length<2
    }
    if (focus) find(focus).focus()
  }
  function failed() {
    transport()
    find('[data-audio-status]').textContent = 'Preview unavailable. Try playback again.'
  }
  function start() {
    if (audio.error) audio.load()
    audio.play().catch(error=>{if (error.name!=='AbortError') failed()})
  }
  function advance(manual) {
    if (!f.queue.length) return transport()
    const playing = !audio.paused || audio.ended
    const inQueue = root.querySelector('.mix-entries :focus,.mix-actions :focus')
    f.now = f.queue.shift()
    f.undo = null
    audio.src = walkTracks[walkName(f.now)].file
    player()
    const lostTarget = inQueue || (!f.queue.length && (manual || find('[data-next]')===document.activeElement))
    queue('Now playing · '+entry(f.now),lostTarget?'[data-play]':null)
    transport()
    if (playing) start()
  }
  audio.onplay = transport
  audio.onpause = ()=>audio.error?failed():transport()
  audio.onloadedmetadata = audio.ontimeupdate = tick
  audio.onended = ()=>advance(false)
  audio.onerror = failed
  if (f.position) audio.currentTime = f.position
  if (failure) failure.onchange = ()=>{f.fail=failure.checked}
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view') || button.disabled) return
    event.stopPropagation()
    const d = button.dataset
    if ('play' in d) return audio.paused?start():audio.pause()
    if ('next' in d) return advance(true)
    if ('alternate' in d) {
      state.alternate = !state.alternate
      player()
      return compact.focus()
    }
    if ('copy' in d) {
      f.queue.push('copy')
      f.undo = null
      return queue('Added another Echo entry.',f.queue.length>1?'[data-move="copy"]':'[data-next]')
    }
    if (d.move) {
      if (f.queue.indexOf(d.move)<1) return
      if (state.ux && f.fail) {
        f.fail = false
        return queue('Move failed. Order unchanged. Try the move again.','[data-move="'+d.move+'"]')
      }
      f.undo = {order:f.queue,id:d.move}
      f.queue = [d.move,...f.queue.filter(id=>id!==d.move)]
      return queue(entry(d.move)+' moved to next.','[data-undo]')
    }
    if ('undo' in d && f.undo) {
      const {order,id} = f.undo
      f.queue = order
      f.undo = null
      queue('Order restored.','[data-move="'+id+'"]')
    }
  }
  player()
  queue()
  transport()
  return ()=>{
    f.position = audio.ended?0:audio.currentTime
    audio.pause()
  }
}
