function checkoutReplay(state,labels) {
  const {flow:f,ux} = state
  const seconds = f.time??6
  const clock = t=>'00:'+String(t).padStart(2,'0')
  const hedgehog = `<svg aria-hidden="true" width="110" height="76" viewBox="0 0 110 76" fill="#f7a501" stroke="#23251d" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M20 65 5 53l9-2L2 37l12 2L8 22l13 6-1-15 12 7L36 6l8 12L56 9v13l12-4-3 12q12 16-6 33Z"/>
    <path fill="#fff2d0" d="M49 29Q59 22 67 33l14 9q-6 22-26 19L48 70H34l5-8c-18-6-13-26 0-27q-5-13 6-11Z"/>
    <path fill="#23251d" d="M77 44q-5-9 6-5l-2 6Z"/><circle fill="#23251d" cx="59" cy="36" r="1.7"/>
    <path d="m18 42 6 5m4-15 1-6m-5 31 5 1m15-25-3-3m18 19q5 5 11 1M59 63l26-15" fill="none"/>
    <circle cx="90" cy="31" r="17" fill="#b8def7" fill-opacity=".7" stroke-width="4"/><path d="M80 28q3-8 10-8" stroke="#fff" stroke-width="4"/>
    <path d="m85 46-9 23" stroke-width="6"/><path d="M60 57q20-12 21-2t-18 8" fill="#fff2d0"/>
  </svg>`
  const notebook = `<svg aria-hidden="true" viewBox="0 0 96 98" width="88" height="90" stroke="#23251d" stroke-width="2" stroke-linejoin="round">
    <g transform="rotate(10 48 49)"><rect x="16" y="10" width="64" height="81" rx="4" fill="#fff6dd"/><rect x="15" y="6" width="65" height="81" rx="4" fill="#f7a501"/><path d="M25 6v81M64 6v81" fill="none"/><path d="m32 52 12-23 13 23z" fill="#346d52"/><path d="M44 52v8"/></g></svg>`
  const events = [[6,'Cart opened'],[18,'Address entered'],[28,'Payment details'],[42,'Validation error']]
  return `<section class="work ph-log">
    <div class="brandbar"><strong>PostHog</strong> / Billy’s shop<button data-view="info">Recording</button></div>
    <div class="ph-wrap">
      <div class="ph-title"><div><span>SESSION #B47 · DESKTOP WEB</span><h2>Session replay</h2></div>${hedgehog}</div>
      <div class="ph-desk">
        <section class="ph-player" aria-label="Checkout replay">
          <div class="ph-tab"><i></i><i></i><i></i> pine.example / checkout</div>
          <div class="ph-store">
            <div class="ph-shop">Pine &amp; Paper</div>
            <div class="ph-item">${notebook}<div><b>Trail notebook</b><span>Ochre · Qty 1</span></div><b>$18</b></div>
            <div class="ph-fields">
              <b data-heading></b><div data-preview></div>
            </div>
          </div>
          <div class="ph-controls">
            <div class="ph-readout"><button data-play>Play</button><output data-clock></output><span>/ 00:59</span></div>
            <div class="ph-track">
              ${ux?`<div class="ph-pins" aria-hidden="true">
                <i style="left:71.19%">!</i>
                ${state.alternate?`<b style="left:${f.saved/59*100}%">◆</b>`:''}
              </div>`:''}
              <input type="range" min="0" max="59" value="${seconds}" step="1" aria-label="Playback position">
              <div class="ph-ticks" aria-hidden="true"><span>00:00</span><span>00:26–31 hidden</span><span>00:59</span></div>
            </div>
            <div class="ph-gap" role="status"></div>
            ${ux?`<div class="ph-save"><button data-alternate aria-pressed="${state.alternate}">${state.alternate?labels.undo:labels.action}</button>
              ${state.alternate?`<button data-jump>Saved · ${clock(f.saved)}</button>`:''}
            </div>`:''}
          </div>
        </section>
        <section class="ph-events" aria-label="Recorded events">
          <h3>Events <span>04</span></h3>
          ${events.map(([t,name])=>`<button data-seek="${t}"><time>${clock(t)}</time><span>${name}</span></button>`).join('')}
          <div class="ph-annotation" aria-live="polite"></div>
          <button data-inspect>${state.step?'Return to start':'Inspect error'}</button>
          ${ux?`<div class="ph-origin" role="status"></div>`:''}
        </section>
      </div>
    </div>
  </section>`
}

function bindCheckoutReplay(scene,state,draw,updateHint) {
  const root = scene.querySelector('.ph-log')
  const el = css=>root.querySelector(css)
  const {flow:f,ux} = state
  f.time ??= 6
  const clock = t=>'00:'+String(t).padStart(2,'0')
  const slider = el('input')
  let timer
  function paint() {
    const time = f.time
    const error = time>=42
    slider.value = time
    slider.setAttribute('aria-valuetext',clock(time))
    slider.style.setProperty('--ph-fill',time/59*100+'%')
    el('[data-clock]').textContent = clock(time)+(timer?' playing':' paused')
    el('.ph-gap').textContent = f.gap?'Payment hidden · Still at '+clock(time):''
    el('[data-play]').textContent = timer?'Pause':time===59?'Replay':'Play'
    el('[data-heading]').textContent = time<18?'Order summary':'Shipping address'
    el('[data-preview]').textContent = error?'Postal code is required':time<18?'Subtotal    $18.00':time>=32?'Review order · $18.00':'Street address · ••••••'
    el('[data-preview]').classList.toggle('ph-error',error)
    root.querySelectorAll('[data-seek]').forEach(btn=>btn.setAttribute('aria-current',String(+btn.dataset.seek===(f.gap?28:time))))
    const note = el('.ph-annotation')
    const message = f.gap?'00:26–00:31 · Payment hidden for privacy. Frame held at '+clock(time)+'.':
      error?'Validation error · Postal code missing':time<18?'Cart · One notebook':time<32?'Shipping · Address masked':'Checkout · Order review'
    const context = timer||f.gap?message:clock(time)+' paused · '+message
    if (note.textContent!==context) note.textContent = context
    el('[data-inspect]').textContent = state.step?'Return to start':'Inspect error'
    if (ux) {
      if (!state.alternate) el('[data-alternate]').textContent = 'Bookmark '+clock(time)
      const origin = el('.ph-origin')
      origin.classList.toggle('decision-note',!!state.step)
      origin.textContent = state.step?'Inspection started at '+clock(f.origin)+'. Return here after checking the error.':''
      updateHint?.()
    }
  }
  function pause() {
    clearInterval(timer)
    timer = null
  }
  function seek(t) {
    pause()
    f.gap = t>=26&&t<=31
    if (!f.gap) f.time = t
    paint()
  }
  function inspect() {
    if (!state.step) f.origin = f.time
    state.step = 1
    seek(42)
  }
  slider.oninput = ()=>seek(+slider.value)
  slider.onkeydown = e=>{
    if (e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowLeft'||e.key==='ArrowDown') {
      const forward = e.key==='ArrowRight'||e.key==='ArrowUp'
      if ((forward&&f.time===25)||(!forward&&f.time===32)) {
        e.preventDefault()
        seek(f.gap?(forward?32:25):28)
      }
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button) return
    const d = button.dataset
    if ('view' in d) {
      pause()
      paint()
      return
    }
    e.stopPropagation()
    if ('play' in d) {
      if (timer) pause()
      else {
        if (f.time===59) f.time = 0
        if (f.gap&&f.time===25) f.time = 32
        f.gap = false
        timer = setInterval(()=>{
          if (f.time===25) return seek(26)
          f.time++
          if (f.time===59) pause()
          paint()
        },1000)
      }
      paint()
    } else if ('inspect' in d) {
      if (!state.step) inspect()
      else {
        state.step = 0
        seek(ux?f.origin:6)
      }
    } else if ('seek' in d) {
      if (+d.seek===42) inspect()
      else seek(+d.seek)
    } else if ('alternate' in d) {
      pause()
      state.alternate = !state.alternate
      f.saved = state.alternate?f.time:null
      draw()
      scene.querySelector('[data-alternate]').focus({preventScroll:true})
    } else if ('jump' in d) {
      seek(f.saved)
    }
  }
  paint()
  return pause
}
