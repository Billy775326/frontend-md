const walkthroughTime = t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')

function walkthroughPlayer(state,labels) {
  const {flow:f,ux} = state
  f.time ??= 16
  if (!('anchor' in f)) f.anchor = 16
  f.draft ??= 'Please slow down here.'
  f.comments ??= []
  return `<section class="work lo-room">
    <div class="brandbar"><strong><i aria-hidden="true"></i>loom</strong><button data-view="info">Chapters</button></div>
    <div class="lo-page">
      <h2>Walkthrough feedback</h2>
      <p>Billy · Workspace onboarding · 01:30</p>
      <div class="lo-body">
        <section class="lo-media" aria-label="Sample walkthrough">
          <div class="lo-stage">
            <div class="lo-screen">
              <div class="lo-browser"><i></i><i></i><i></i> Field guide</div>
              <div class="lo-document">
                <svg viewBox="0 0 240 160" aria-hidden="true">
                  <rect x="4" y="4" width="232" height="152" rx="20" fill="#e9f2fe"/>
                  <circle cx="172" cy="48" r="24" fill="#ffd461"/>
                  <path d="M4 115 68 42 159 156H24Q4 156 4 136Z" fill="#1868db"/>
                  <path d="M58 156 140 65 236 136Q236 156 216 156Z" fill="#4d8ced"/>
                  <path d="m108 100 32-35 28 30-18-5-10 10-10-10-8 9Z" fill="white"/>
                  <path d="M4 126Q68 88 154 118T236 115V136Q236 156 216 156H24Q4 156 4 136Z" fill="#203768"/>
                </svg>
                <div><small data-segment></small><h3 data-scene></h3><p data-caption></p></div>
              </div>
              <span class="lo-pointer" aria-hidden="true">➤</span>
            </div>
          </div>
          <div class="lo-controls">
            <div class="lo-row"><button data-play>Play</button><span data-clock></span></div>
            <div class="lo-track">
              ${ux?'<i aria-hidden="true"></i>':''}
              <input type="range" min="0" max="90" step="1" value="${f.time}" aria-label="Playback position">
            </div>
            <div class="lo-row">
              <button data-seek>Seek to 01:10</button>
              <button data-jump>Return to comment</button>
            </div>
          </div>
        </section>
        <section class="lo-comments">
          <h3>Feedback</h3>
          <div class="lo-posts">${f.comments.map(({at},i)=>
            `<div><button data-posted="${i}">${walkthroughTime(at)} · View moment</button><p></p></div>`).join('')}</div>
          <p class="lo-anchor"></p>
          <label>Comment<textarea maxlength="500" aria-describedby="lo-status"></textarea></label>
          ${ux?`<button data-alternate aria-pressed="${!!state.alternate}">${state.alternate?labels.undo:labels.action}</button>
            <button data-retime>Use current time</button><p class="decision-note"></p>`:''}
          <p role="status" id="lo-status"></p>
          <button class="lo-primary" data-send>Post locally</button>
        </section>
      </div>
      <div class="lo-foot"><span>Simulated walkthrough · Local comments only</span>
        <button data-fail aria-pressed="${!!f.fail}">${f.fail?'Allow next post':'Fail next post'}</button>
      </div>
    </div>
  </section>`
}

function bindWalkthroughPlayer(scene,state,draw) {
  const {flow:f,ux} = state
  const root = scene.querySelector('.lo-room')
  const el = css=>root.querySelector(css)
  const slider = el('input')
  const field = el('textarea')
  const frames = [
    [0,'Introduction','Meet your workspace','A shared home for your field notes.'],
    [15,'First screen','Find a project','Open the workspace switcher to see your projects.'],
    [35,'First screen','Choose a page','Select a trail to open its field notes.'],
    [60,'Review','Leave feedback','Choose a moment and write a comment.'],
    [80,'Review','Next steps','Invite the team to review your guide.'],
  ]
  field.value = f.draft
  for (const [i,p] of root.querySelectorAll('.lo-posts p').entries()) p.textContent = f.comments[i].text
  let timer
  function pause() {
    clearInterval(timer)
    timer = null
  }
  function paint() {
    const t = f.time
    const at = f.anchor??t
    const [start,part,title,caption] = frames.findLast(([time])=>time<=t)
    el('[data-segment]').textContent = part
    el('[data-scene]').textContent = title
    el('[data-caption]').textContent = caption
    el('.lo-stage').dataset.part = part
    el('.lo-pointer').style.left = 10+((t-start)*2)%28+'%'
    el('.lo-pointer').style.top = 32+Math.round(14*Math.sin(t/4))+'%'
    el('[data-play]').textContent = timer?'Pause':t===90?'Replay':'Play'
    el('[data-clock]').textContent = 'Player · '+walkthroughTime(t)+' / 01:30'
    slider.value = t
    slider.setAttribute('aria-valuetext',walkthroughTime(t))
    slider.style.setProperty('--progress',t/90*100+'%')
    el('.lo-anchor').textContent = (f.anchor==null?'New comment at ':ux&&state.alternate?'Pinned · ':'Comment at ')+walkthroughTime(at)
    el('[data-jump]').disabled = at===t
    el('[data-seek]').disabled = t===70
    if (ux) {
      el('[data-alternate]').disabled = !f.draft.trim()
      const marker = el('.lo-track i')
      marker.hidden = f.anchor==null
      marker.style.left = 'calc('+at/90*100+'% + '+(9-18*at/90)+'px)'
      el('[data-retime]').disabled = state.alternate||t===at
      el('.decision-note').textContent = state.alternate?'Unpin before changing the comment time.':
        !f.draft.trim()?'Type to set a new comment time.':at===t?'Seeking keeps this time.':'Posting at '+walkthroughTime(at)+'. The player is at '+walkthroughTime(t)+'.'
    }
    el('[data-send]').disabled = !f.draft.trim()
    el('[data-send]').textContent = f.error?'Retry post':'Post locally'
    el('#lo-status').textContent = f.error?'Post failed. Draft kept at '+walkthroughTime(at)+'.':
      f.posted!=null?'Posted locally at '+walkthroughTime(f.posted)+'.':f.draft.trim()?'':'Write a comment first.'
  }
  function seek(time) {
    pause()
    f.time = time
    paint()
  }
  function render(selector) {
    pause()
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  slider.oninput = ()=>seek(Number(slider.value))
  field.onfocus = ()=>seek(f.time)
  field.oninput = ()=>{
    pause()
    f.draft = field.value
    f.posted = null
    f.error = false
    if (!f.draft.trim()) {
      f.anchor = null
      state.alternate = false
    } else f.anchor ??= f.time
    if (ux&&!state.alternate) {
      el('[data-alternate]').textContent = 'Pin comment time'
      el('[data-alternate]').setAttribute('aria-pressed','false')
    }
    paint()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button) return
    const d = button.dataset
    if ('view' in d) return seek(f.time)
    event.stopPropagation()
    if ('play' in d) {
      if (timer) pause()
      else {
        if (f.time===90) f.time = 0
        const origin = performance.now()-f.time*1000
        timer = setInterval(()=>{
          const t = Math.min(90,Math.floor((performance.now()-origin)/1000))
          if (t===90) pause()
          if (f.time!==t) {
            f.time = t
            paint()
          }
        },100)
      }
      return paint()
    }
    pause()
    if ('seek' in d||'jump' in d||'posted' in d) {
      if ('posted' in d) seek(f.comments[Number(d.posted)].at)
      else seek('jump' in d?f.anchor:70)
      return slider.focus()
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      f.anchor ??= f.time
      return render('[data-alternate]')
    }
    if ('retime' in d) {
      f.anchor = f.time
      return render('textarea')
    }
    if ('fail' in d) {
      f.fail = !f.fail
      return render('[data-fail]')
    }
    if ('send' in d) {
      if (f.fail) {
        f.fail = false
        f.error = true
        return render('[data-send]')
      }
      f.comments.push({at:f.anchor,text:f.draft})
      f.posted = f.anchor
      f.anchor = null
      f.draft = ''
      f.error = state.alternate = false
      return render('textarea')
    }
  }
  paint()
  return pause
}
