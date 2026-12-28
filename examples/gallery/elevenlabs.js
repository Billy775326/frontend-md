// The two original readings share five four-second cues. Each bar is a
// compressed peak from 125 ms of decoded mono audio, normalized per take.
const stationTakes = [
  { name: 'Rowan', direction: 'Reflective', file: stationAudio.rowan, peaks: [15,29,69,100,76,50,65,67,61,70,62,19,69,66,56,56,84,84,29,61,67,71,59,59,72,69,48,59,43,10,8,8,9,68,67,64,76,61,52,65,65,61,10,7,44,59,60,42,68,68,59,47,11,8,59,64,63,67,52,45,38,30,8,7,7,7,64,63,44,65,65,44,34,25,7,67,74,72,71,42,43,66,36,61,42,30,8,57,69,54,16,24,22,9,7,7,7,31,67,69,40,33,8,7,52,46,84,73,31,65,55,56,21,78,74,46,37,23,91,73,42,56,67,39,17,12,7,7,7,7,54,46,44,72,51,56,36,19,7,7,68,70,51,35,26,9,8,7,7,24,71,73,63,35,19,10,7,7,7,7] },
  { name: 'June', direction: 'Suspenseful', file: stationAudio.june, peaks: [23,67,64,63,63,71,71,68,61,55,55,26,73,68,74,66,72,66,60,59,71,59,63,63,64,62,59,61,36,10,10,10,10,64,70,63,76,57,53,78,69,65,15,51,75,84,83,63,86,76,74,55,47,24,69,68,68,71,59,51,14,64,10,10,16,30,77,86,71,74,59,52,46,15,14,83,88,86,74,76,48,73,70,55,62,56,57,15,67,75,35,54,78,71,13,14,10,16,75,94,91,87,83,68,70,72,67,59,74,63,64,42,63,69,48,62,67,53,78,52,60,66,65,57,28,29,16,14,10,72,100,74,70,80,84,82,61,63,60,14,43,77,76,64,54,57,27,71,76,75,64,12,81,80,71,48,43,36,16,13] },
]
const stationScript = stationLines()
const cueSeconds = 4
const sceneSeconds = stationScript.length * cueSeconds
const stationTenth = t => Math.floor(t * 10) / 10
const stationLine = t => Math.min(stationScript.length - 1, Math.floor(t / cueSeconds))
function studioIcon(key) {
  const shapes = {
    script: '<path d="M5 4h14v16H5zM9 9h6M9 13h4"/>',
    play: '<path fill="currentColor" d="M7 4.5v15l12-7.5z"/>',
    pause: '<path stroke-width="4" d="M8 5v14M16 5v14"/>',
    start: '<path d="M5 5v14M18 5v14L8 12z"/>',
    compare: '<path d="M3 8h17l-4-4m5 12H4l4 4"/>',
    save: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    star: '<path d="m12 3 3 6 6 1-4.5 4.5 1 6-5.5-3-5.5 3 1-6L3 10l6-1z"/>',
  }
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[key]}</svg>`
}

function auditionPage(state, control = '') {
  const { ux, step, flow } = state
  const pos = flow.position ?? 8
  const line = stationLine(pos)
  const take = stationTakes[step]
  return `<div class="work el-studio">
    <div class="brandbar el-head">
      <strong>ElevenLabs</strong><button data-view="info">${studioIcon('script')}Voice direction</button>
    </div>
    <div class="el-stage">
      <div class="el-title">
        <span>The empty station <i>/</i> Scene 01</span>
        <h2>One script, two voices</h2>
        <p>Choose the narrator for the opening scene of a radio drama.</p>
      </div>
      <div class="el-desk">
        <div class="el-voices" role="group" aria-label="Narrators">
          ${stationTakes.map((v,i) => `<button class="el-take" data-voice="${i}" aria-pressed="${step===i}" aria-label="${v.name}">
            <span class="el-orb"></span><span>${v.name}<small>${v.direction}</small></span>
            <span class="el-radio">${studioIcon('check')}</span></button>`).join('')}
        </div>
        <audio preload="auto"></audio>
        <div class="el-player">
          <button class="el-play" aria-label="Play">${studioIcon('play')}</button>
          <div class="el-track ${ux ? 'el-follow' : ''}">
            ${stationTakes.map((v,i) => `<div class="el-bars" aria-hidden="true" ${step===i?'':'hidden'}>
              ${v.peaks.map(h => `<i style="height:${h}%"></i>`).join('')}</div>`).join('')}
            <input type="range" min="0" max="${sceneSeconds}" step="0.1" value="${pos}"
              aria-label="Playback position" aria-description="${sceneSeconds} seconds total, in 0.1-second steps.">
          </div>
          <button class="el-start" aria-label="Back to start">${studioIcon('start')}</button>
        </div>
        <div class="el-times"><span>${take.name} · ${stationClock(pos)}</span><span>${stationClock(sceneSeconds)}</span></div>
        <div class="el-error" role="alert" hidden></div>
        ${ux ? `<div class="el-ab">
          <button class="el-compare">${studioIcon('compare')}<span>Compare line ${line+1}</span></button>
          <span class="decision-note el-order" role="status"></span>
        </div>` : ''}
        <div class="el-script">
          <div class="el-linehead"><h3>Script</h3>${control}</div>
          ${stationScript.map((text,i) => {
            const body = `<span aria-hidden="true">0${i+1}</span>${text}`
            return ux ? `<button data-cue="${i}" aria-current="${i===line}">${body}</button>` : `<p>${body}</p>`
          }).join('')}
        </div>
        <div class="el-export">
          ${ux ? `<div class="el-choices" role="group" aria-label="Choose a full take">
            ${stationTakes.map((v,i) => `<button data-pick="${i}" class="el-pick">${studioIcon('star')}Pick ${v.name}</button>`).join('')}
          </div>` : '<span>Full take · MP3</span>'}
          <a class="el-save">${studioIcon('save')}<span>Download ${take.name}</span></a>
        </div>
      </div>
    </div>
  </div>`
}

function stationClock(t) {
  // Show the last completed tenth so a pause never rounds into the next cue.
  return (t < 10 ? '00:0' : '00:') + stationTenth(t)
}

function bindAudition(scene, state, draw, refreshHint) {
  const { flow, ux } = state
  const root = scene.querySelector('.el-studio')
  const get = s => root.querySelector(s)
  const player = get('audio')
  const range = get('input')
  const play = get('.el-play')
  const error = get('.el-error')
  const bars = root.querySelectorAll('.el-bars')
  const voices = root.querySelectorAll('[data-voice]')
  const cues = root.querySelectorAll('[data-cue]')
  const jump = get('[data-alternate]')
  const save = get('.el-save')
  flow.position ??= 8
  let pair, frame, lastLine, lastSecond
  let version = 0

  function showPosition() {
    const seconds = Math.floor(flow.position)
    const line = stationLine(flow.position)
    const track = get('.el-track')
    track.style.setProperty('--pos', flow.position / sceneSeconds * 100 + '%')
    // Animate the waveform continuously. Publish the clock and accessible
    // range together once per second during playback and on every user seek.
    if (player.paused || seconds !== lastSecond) {
      const value = player.paused ? stationTenth(flow.position) : seconds
      range.value = value
      get('.el-times span').textContent = stationTakes[state.step].name + ' · ' + stationClock(value)
      range.setAttribute('aria-valuetext', value + ' of ' + sceneSeconds + ' seconds')
      lastSecond = seconds
    }
    if (!ux || lastLine === line) return
    lastLine = line
    cues.forEach((cue,i) => cue.setAttribute('aria-current', i === line))
    track.style.setProperty('--from', line * 20 + '%')
    get('.el-compare span').textContent = pair ? 'Stop comparison' : 'Compare line ' + (line + 1)
    get('.el-order').textContent = pair
      ? `${pair.pass} of 2 · ${stationTakes[state.step].name} · Line ${line+1}`
      : stationTakes[state.step].name + ' → ' + stationTakes[1-state.step].name
  }

  function selection() {
    const current = stationTakes[state.step]
    const selected = ux ? stationTakes[flow.pick] : current
    root.querySelectorAll('[data-pick]').forEach((button,i) => {
      const picked = flow.pick === i
      button.innerHTML = studioIcon(picked ? 'check' : 'star') + (picked ? 'Picked ' : 'Pick ') + stationTakes[i].name
      button.setAttribute('aria-pressed', picked)
    })
    save.hidden = !selected
    if (selected) {
      save.href = selected.file
      save.download = 'station-' + selected.name.toLowerCase() + '.mp3'
      get('.el-save span').textContent = 'Download ' + selected.name
    }
  }

  function pause() {
    version++
    cancelAnimationFrame(frame)
    player.pause()
    play.innerHTML = studioIcon('play')
    play.setAttribute('aria-label','Play')
  }
  function pauseHere() {
    pause()
    flow.position = Math.min(sceneSeconds, player.currentTime)
    showPosition()
  }
  function fail() {
    pause()
    pair = null
    lastLine = null
    showPosition()
    error.hidden = false
    error.textContent = 'Could not play ' + stationTakes[state.step].name + '. Press Play to retry or switch voices.'
  }
  function run() {
    if (flow.position >= sceneSeconds) flow.position = 0
    if (player.error) player.load()
    error.hidden = true
    player.currentTime = flow.position
    const attempt = ++version
    player.play().then(() => {
      if (version !== attempt) return
      frame = requestAnimationFrame(tick)
    }).catch(() => { if (version === attempt) fail() })
    play.innerHTML = studioIcon('pause')
    play.setAttribute('aria-label','Pause')
  }
  // A single media element owns playback. Invalidate pending play promises
  // before a source change or gallery navigation can interrupt them.
  function move(time, index, resume = false) {
    pause()
    flow.position = time
    if (!player.hasAttribute('src') || index !== state.step) {
      state.step = index
      player.src = stationTakes[index].file
      error.hidden = true
      voices.forEach((v,i) => {
        v.setAttribute('aria-pressed',i === index)
        bars[i].hidden = i !== index
      })
      selection()
    }
    player.currentTime = time
    lastSecond = lastLine = null
    showPosition()
    if (resume && time < sceneSeconds) run()
  }
  function tick() {
    if (pair && (player.ended || player.currentTime >= pair.start + cueSeconds)) {
      if (pair.pass === 1) {
        pair.pass++
        move(pair.start, 1-state.step, true)
      } else {
        const { start, first } = pair
        pair = null
        move(start, first)
        get('.el-order').textContent = 'Both takes played · Line ' + (stationLine(start)+1)
      }
      return
    }
    flow.position = player.ended ? sceneSeconds : Math.min(sceneSeconds,player.currentTime)
    showPosition()
    if (player.ended) pause()
    else if (!player.paused) frame = requestAnimationFrame(tick)
  }

  range.onkeydown = e => {
    // Let the native slider step from the audio position, even between clock updates.
    if (!player.paused && /^(Arrow(Left|Right|Up|Down)|Page(Up|Down)|Home|End)$/.test(e.key)) {
      range.value = stationTenth(player.currentTime)
    }
  }
  range.oninput = () => {
    pair = null
    move(range.valueAsNumber, state.step, !player.paused)
  }
  root.onclick = e => {
    const b = e.target.closest('button')
    if (!b || b.dataset.view) return
    e.stopPropagation()
    const { voice, cue } = b.dataset
    if (b === play) {
      if (player.paused) run()
      else pauseHere()
    } else if (b.matches('.el-pick')) {
      const index = Number(b.dataset.pick)
      flow.pick = flow.pick === index ? undefined : index
      selection()
    } else if (b.matches('.el-compare')) {
      if (pair) {
        const { start, first } = pair
        pair = null
        move(start, first)
      } else {
        const start = stationLine(flow.position) * cueSeconds
        pair = { start, first: state.step, pass: 1 }
        move(start, state.step, true)
      }
    } else {
      pair = null
      if (b === jump) {
        if (!state.alternate) flow.bookmark = flow.position
        state.alternate = !state.alternate
        move(state.alternate ? 16 : flow.bookmark, state.step)
        jump.textContent = state.alternate ? 'Return to ' + stationClock(flow.bookmark) : 'Jump to final phrase'
        refreshHint?.()
      } else if (voice !== undefined) {
        move(flow.position, Number(voice), !player.paused)
      } else {
        move(Number(cue ?? 0) * cueSeconds, state.step, !player.paused)
      }
    }
  }
  if (jump && state.alternate) jump.textContent = 'Return to ' + stationClock(flow.bookmark)
  move(flow.position, state.step)
  player.onerror = fail
  // Hidden tabs throttle animation frames. Pause before a comparison can
  // drift into the following line while the producer is away.
  const suspend = () => { if (document.hidden && !player.paused) pauseHere() }
  document.addEventListener('visibilitychange', suspend)
  return () => {
    pause()
    document.removeEventListener('visibilitychange', suspend)
    player.onerror = null
    player.removeAttribute('src')
    player.load()
  }
}
