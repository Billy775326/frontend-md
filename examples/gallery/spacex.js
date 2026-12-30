function polarSlot(state) {
  const {flow:f,step} = state
  if (f.hold) return null
  if (f.late) return Date.UTC(2026,5,14,16,20)
  return Date.UTC(2026,5,14,14,step?30:0)
}

function polarClock(time,beijing) {
  const clock = zone=>new Intl.DateTimeFormat('en-US',{
    timeZone:zone,month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23',
  }).format(time)
  return `<time datetime="${new Date(time).toISOString()}">${clock('UTC')} UTC</time>`+
    (beijing?`<time datetime="${new Date(time).toISOString()}">${clock('Asia/Shanghai')} Beijing</time>`:'')
}

function polarSchedule(state,labels) {
  const {flow:f,step,ux,alternate} = state
  const current = polarSlot(state)
  const zones = ux && alternate
  const target = current===null?'On hold':f.late?'New window':step?'Delayed':'Scheduled'
  const reminder = f.reminder!=null
  return `<div class="polar-window">
    <div class="polar-heading">
      <h3>Launch window</h3>
      ${ux?`<button data-alternate aria-pressed="${zones}">${zones?labels.undo:labels.action}</button>`:''}
    </div>
    <div class="polar-current" role="status">
      <strong>${target}</strong>
      ${current===null?'<span>Awaiting a new launch time</span>':polarClock(current,zones)}
    </div>
    ${ux?`<div class="decision-note">
      <div role="status">
        <strong>${f.hold?'Reminders paused':!reminder?'No reminder saved':current===f.reminder?'Reminder saved':'Reminder needs updating'}</strong>
        ${reminder&&!f.hold?polarClock(f.reminder,zones):''}
      </div>
      ${!f.hold&&current!==f.reminder?`<button data-keep>${reminder?'Update reminder':'Save reminder'}</button>`:''}
      ${reminder?'<button data-clear>Clear reminder</button>':''}
      <p>Local preview only. No notification will be sent.</p>
    </div>`:''}
    <div class="polar-events">
      <span>Schedule simulation</span>
      ${f.hold?'<button data-resume>Set new window</button>':
        `${!step?'<button data-delay>Delay 30 min</button>':`<button data-history aria-expanded="${!!f.history}">${f.history?'Hide original time':'View original time'}</button>`}
        <button data-hold>Put on hold</button>`}
      ${step||f.hold?'<button data-reset>Reset schedule</button>':''}
    </div>
    ${step&&f.history&&!f.hold?`<div class="polar-history"><strong>Original time · Superseded</strong>${polarClock(Date.UTC(2026,5,14,14),zones)}</div>`:''}
  </div>`
}

function polarWindow(state,labels) {
  return `<section class="work polar-mission">
    <div class="polar-hero">
      <div class="brandbar"><strong>SpaceX</strong><span>Launches</span><button data-view="info">Flight plan</button></div>
      <div class="polar-title"><span>Polar orbit　 /　 June 2026</span><h2>Mission 08</h2></div>
    </div>
    <div data-schedule data-action="${labels?.action||''}" data-undo="${labels?.undo||''}">${polarSchedule(state,labels)}</div>
    <div class="polar-media">
      <div>
        <h3>Orbit rehearsal</h3>
        <p>Recorded simulation · June 12, 2026</p>
        <p>North to south over the equator.</p>
        <button data-play>Play replay</button>
        <span role="status" data-playback>Paused</span>
      </div>
      <video muted playsinline preload="auto" aria-label="Illustration of the polar pass" src="spacex-orbit.webm"></video>
    </div>
  </section>`
}

function bindPolarWindow(scene,state) {
  const root = scene.querySelector('.polar-mission')
  const f = state.flow
  const toggle = root.querySelector('[data-play]')
  const video = root.querySelector('video')
  const status = root.querySelector('[data-playback]')
  const schedule = root.querySelector('[data-schedule]')
  function mediaStatus() {
    toggle.textContent = video.paused?'Play replay':'Pause replay'
    status.textContent = video.ended?'Replay ended':video.paused?'Paused':'Playing'
  }
  function unavailable() {
    toggle.disabled = true
    status.textContent = 'Replay unavailable. The schedule is still readable.'
  }
  video.onplay = video.onpause = video.onended = mediaStatus
  video.onerror = unavailable
  if (video.error) unavailable()
  else if (f.position) video.currentTime = f.position
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.disabled || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('play' in d) {
      if (video.paused) video.play().catch(error=>{
        if (error.name!=='AbortError') unavailable()
      })
      else video.pause()
      return
    }
    let focus
    if ('alternate' in d) {
      state.alternate = !state.alternate
      focus = 'alternate'
    }
    if ('delay' in d) {
      state.step = 1
      focus = 'history'
    }
    if ('history' in d) {
      f.history = !f.history
      focus = 'history'
    }
    if ('hold' in d) {
      f.hold = true
      f.history = false
      focus = 'resume'
    }
    if ('resume' in d || 'reset' in d) {
      f.hold = false
      f.history = false
      f.late = 'resume' in d
      state.step = Number(f.late)
      focus = f.late?'history':'delay'
    }
    if ('keep' in d) {
      f.reminder = polarSlot(state)
      focus = 'clear'
    }
    if ('clear' in d) {
      delete f.reminder
      focus = f.hold?'resume':'keep'
    }
    // Never replace or seek the replay when a clock or reminder changes.
    schedule.innerHTML = polarSchedule(state,schedule.dataset)
    root.querySelector('[data-'+focus+']').focus()
  }
  return ()=>{
    f.position = video.ended ? 0 : video.currentTime
    video.pause()
  }
}
