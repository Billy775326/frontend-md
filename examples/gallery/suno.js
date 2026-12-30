// Each envelope contains 80 normalized RMS measurements from its local take.
const nightRecordings = [
  {name:'Take A',duration:60,file:'suno-full.mp3',levels:[84,78,86,77,89,81,71,85,79,84,71,87,64,73,70,86,81,74,82,72,63,53,86,77,71,77,70,72,55,91,79,92,68,100,79,59,71,78,79,71,82,61,60,57,87,79,55,72,59,61,46,58,39,51,37,36,32,26,36,34,29,24,27,19,15,13,7,7,6,5,5,4,3,3,3,3,3,3,3,3]},
  {name:'Take B',duration:24,file:'suno-short.mp3',levels:[69,90,84,79,69,94,77,70,67,84,90,84,79,75,83,61,71,79,72,92,76,77,70,93,75,64,71,67,100,76,69,58,81,68,51,36,64,98,89,78,67,86,87,66,66,59,94,80,70,64,75,52,45,48,55,97,75,73,69,78,76,62,71,62,85,69,68,63,67,76,58,48,55,96,92,81,66,45,41,13]},
]

function nightTakes(state,labels) {
  const buttons = nightRecordings.map((take,i)=>`<button data-take="${i}">${take.name}</button>`).join('')
  return `<section class="work night-takes">
    <div class="brandbar"><strong>SUNO</strong><span>Library / Drafts</span><button data-view="info">Recording notes</button></div>
    <div class="night-session">
      <div class="night-sleeve" role="img" aria-label="Night train reflected in a lake beneath a pink sun"></div>
      <div class="night-console">
        <span>Instrumental　 /　 2 takes</span>
        <h2>Night train</h2>
        <p>Electric piano, brushed drums and a slow ride through the mountains.</p>
        <div class="night-pick" role="group" aria-label="Select a recording">${buttons}</div>
        <div class="night-cue"><strong data-name></strong><output></output></div>
        <div class="night-wave">
          <div aria-hidden="true"></div>
          <input type="range" min="0" step="1" aria-label="Listening position">
        </div>
        <div class="night-state" role="status"></div>
        <div class="night-controls">
          <button data-listen>Play</button>
          ${state.ux?`<button data-alternate data-start="${labels.action}" data-return="${labels.undo}"></button>`:''}
        </div>
        ${state.ux?'<div class="decision-note"></div>':''}
        <audio preload="auto"></audio>
      </div>
    </div>
  </section>`
}

function bindNightTakes(scene,state) {
  const root = scene.querySelector('.night-takes')
  const find = css=>root.querySelector(css)
  const f = state.flow
  const media = find('audio')
  const slider = find('input')
  const play = find('[data-listen]')
  const compare = find('[data-alternate]')
  const time = seconds=>[Math.floor(seconds/60),Math.floor(seconds%60)].map(v=>String(v).padStart(2,'0')).join(':')
  let take
  let failed = false
  f.position ??= 38
  const point = ()=>Math.min(take.duration,f.position)
  function clocks() {
    const position = point()
    const clock = time(position)+' / '+time(take.duration)
    find('output').textContent = clock
    slider.value = String(Math.floor(position))
    find('.night-wave div').querySelectorAll('i').forEach((bar,i)=>bar.classList.toggle('past',i<position/take.duration*take.levels.length))
    slider.setAttribute('aria-valuetext',clock)
    find('.night-wave').style.setProperty('--elapsed',position/take.duration*100+'%')
  }
  function controls() {
    const end = point()>=take.duration
    const limited = f.position>take.duration
    const status = failed?'Recording unavailable':limited?'Clamped to '+time(take.duration):end?'End of take':media.paused?'Paused':'Playing'
    find('.night-state').textContent = status
    play.textContent = failed?'Retry playback':media.paused?end?'Replay':'Play':'Pause'
    if (compare) {
      compare.textContent = state.alternate?compare.dataset.return:compare.dataset.start
      find('.decision-note').textContent = state.alternate?
        'Return point · '+time(Math.min(f.bookmark,take.duration))+' on '+take.name:
        limited?'Your position of '+time(f.position)+' is beyond this edit. Take A keeps the original position.':
        failed?'Your position is saved at '+time(point())+'.':'Compare both openings without losing your place.'
    }
    clocks()
  }
  function load() {
    media.pause()
    failed = false
    take = nightRecordings[state.step]
    media.src = take.file
    media.currentTime = point()
    slider.max = String(take.duration)
    find('[data-name]').textContent = take.name+(state.step?' · Short edit':' · Full draft')
    root.querySelectorAll('[data-take]').forEach((button,i)=>button.setAttribute('aria-pressed',i===state.step))
    find('.night-wave div').innerHTML = take.levels.map(v=>`<i style="height:${v}%"></i>`).join('')
    controls()
  }
  function seek(position) {
    f.position = position
    if (position>=take.duration) media.pause()
    if (!failed) media.currentTime = point()
    controls()
  }
  function error() {
    failed = true
    controls()
  }
  function start() {
    if (failed) load()
    if (point()>=take.duration) seek(0)
    media.play().catch(e=>{if (e.name!=='AbortError') error()})
  }
  function capture() {
    if (!media.paused && !media.seeking && !failed) f.position = Math.min(take.duration,media.currentTime)
    clocks()
  }
  media.ontimeupdate = capture
  media.onplay = media.onpause = controls
  media.onended = ()=>{f.position=take.duration;controls()}
  media.onerror = error
  slider.oninput = ()=>seek(Number(slider.value))
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    capture()
    if ('take' in d && state.step!==Number(d.take)) {
      state.step = Number(d.take)
      load()
    }
    if ('listen' in d) {
      if (media.paused) start()
      else media.pause()
    }
    if ('alternate' in d) {
      media.pause()
      state.alternate = !state.alternate
      if (state.alternate) {
        f.bookmark = f.position
        seek(0)
        if (!failed) start()
      } else seek(f.bookmark)
      compare.focus()
    }
  }
  load()
  return ()=>{
    capture()
    media.pause()
  }
}
