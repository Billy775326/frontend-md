const northBoundaries = [0,34,62,91]
const northClock = seconds=>[Math.floor(seconds/60),Math.floor(seconds%60)].map(n=>String(n).padStart(2,'0')).join(':')

function northSession(state,labels) {
  return `<section class="work north-lap">
    <div class="brandbar"><strong>BMW <i>M</i></strong><button data-view="info">Session</button></div>
    <div class="north-hero"><span>North course　 /　 Dry</span><h2>Lap 04</h2></div>
    <div class="north-console">
      <div class="north-display">
        <video muted playsinline preload="auto" src="bmw-m-lap.webm" aria-label="Lap four simulated track replay"></video>
        <svg hidden aria-hidden="true" viewBox="0 0 720 340" fill="none" stroke="#53565b" stroke-width="16" stroke-linecap="round">
          <path data-part="0" d="M300 276 L543 276 Q670 276 663 187 Q658 128 603 154 L541 181 Q503 199 490 158 L467 87"/>
          <path data-part="1" d="M467 87 Q450 37 400 58 L306 101 Q275 119 264 84 Q254 48 218 52 L115 68 Q51 79 50 136"/>
          <path data-part="2" d="M50 136 Q47 183 109 183 L183 183 Q209 183 212 218 Q222 276 300 276"/>
        </svg>
        <div class="north-clock"><span>Lap time</span><output></output></div>
        <input type="range" min="0" max="62" step="1" aria-label="Replay position in seconds">
        <div class="north-transport">
          <button data-play></button>
          <div role="status"></div>
        </div>
      </div>
      <div class="north-timing">
        <div class="north-select" role="group" aria-label="Select a sector">
          ${[1,2,3].map(n=>`<button data-section="${n-1}">Sector ${n}</button>`).join('')}
        </div>
        <div class="north-window" aria-live="polite"><span></span><strong></strong></div>
        ${state.ux?`<div class="north-split-clock"><span>Sector duration</span><strong></strong></div>
          <button data-alternate data-add="${labels.action}" data-back="${labels.undo}" aria-controls="north-splits"></button>
          <div class="decision-note" id="north-splits"></div>`:''}
      </div>
    </div>
  </section>`
}

function bindNorthSession(scene,state) {
  const root = scene.querySelector('.north-lap')
  const find = css=>root.querySelector(css)
  const video = find('video')
  const replaySource = video.getAttribute('src')
  const slider = find('input')
  const play = find('[data-play]')
  const splits = find('[data-alternate]')
  const f = state.flow
  f.at ??= 0
  let failed = false
  let disposed = false
  const unavailable = ()=>state.step===2 || failed
  function clock() {
    const t = Math.floor(f.at)
    slider.value = Math.min(t,Number(slider.max))
    slider.setAttribute('aria-valuetext',state.step===2?'No recording':northClock(t))
    find('output').textContent = northClock(t)
  }
  function update() {
    const index = state.step
    const absent = index===2
    const noVideo = unavailable()
    video.hidden = noVideo
    find('svg').toggleAttribute('hidden',!noVideo)
    root.querySelectorAll('[data-part]').forEach((path,i)=>path.setAttribute('stroke',i===index?'#328de9':'#53565b'))
    slider.disabled = noVideo
    play.disabled = absent
    play.textContent = absent?'No replay':failed?'Retry replay':!video.paused?'Pause replay':f.at>=62?'Replay lap':'Play replay'
    find('[role=status]').textContent = absent?'Timing only · Sector 3 was not recorded.':
      failed?'Replay unavailable. Timing retained.':'Simulated replay · Sectors 1 and 2'
    root.querySelectorAll('[data-section]').forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
    find('.north-window span').textContent = 'Sector '+(index+1)+' · Lap interval'
    find('.north-window strong').textContent = northClock(northBoundaries[index])+' — '+northClock(northBoundaries[index+1])
    if (splits) {
      find('.north-split-clock strong').textContent = northClock(northBoundaries[index+1]-northBoundaries[index])
      splits.textContent = state.alternate?splits.dataset.back:splits.dataset.add
      splits.setAttribute('aria-expanded',state.alternate)
      const table = find('.decision-note')
      table.hidden = !state.alternate
      table.innerHTML = northBoundaries.slice(1).map((end,i)=>
        `<div ${index===i?'aria-current="true"':''}><span>S${i+1}${index===i?' · Selected':''}</span><strong>${end-northBoundaries[i]} seconds</strong></div>`).join('')
    }
    clock()
  }
  function seek(index,time) {
    video.pause()
    state.step = index
    f.at = time
    if (!unavailable() && video.readyState) video.currentTime = time
    update()
  }
  video.onloadedmetadata = ()=>{
    if (!disposed && !unavailable()) video.currentTime = f.at
  }
  video.ontimeupdate = ()=>{
    if (disposed || unavailable() || video.seeking || !video.readyState || video.error) return
    f.at = video.currentTime
    const index = f.at>=northBoundaries[1]?1:0
    if (state.step!==index || f.at>=62) {
      state.step = index
      update()
    } else clock()
  }
  video.onpause = video.onplay = video.onended = ()=>{if(!disposed) update()}
  video.onerror = ()=>{
    failed = true
    if (!disposed) update()
  }
  slider.oninput = ()=>seek(+slider.value>=northBoundaries[1]?1:0,Number(slider.value))
  root.onclick = async e=>{
    const button = e.target.closest('button')
    if (!button || button.disabled || button.hasAttribute('data-view')) return
    e.stopPropagation()
    if (button===play) {
      if (failed) {
        failed = false
        video.src = replaySource
        video.load()
        update()
      } else if (video.paused) {
        if (f.at>=62) seek(0,0)
        try { await video.play() } catch (error) {
          if (!disposed && error.name!=='AbortError') video.onerror()
        }
      } else video.pause()
    } else if (button===splits) {
      state.alternate = !state.alternate
      update()
    } else {
      const index = Number(button.dataset.section)
      seek(index,northBoundaries[index])
    }
    if (!disposed) button.focus()
  }
  seek(state.step,f.at)
  return ()=>{
    disposed = true
    video.pause()
    video.removeAttribute('src')
    video.load()
  }
}
