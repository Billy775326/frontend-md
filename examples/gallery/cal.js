function bookingReview(state,labels) {
  const {flow:f,ux} = state
  f.slot ??= 2
  f.guest ??= 'Billy'
  f.taken ??= []
  const city = state.step?'Tokyo':'London'
  const review = ux&&(state.alternate||f.confirmed)
  const instants = Array.from({length:6},(_,i)=>Date.UTC(2027,4,5+Math.floor(i/3),21,30+30*(i%3)))
  const selected = instants[f.slot]
  const day = Math.floor(f.slot/3)
  function stamp(ms,place) {
    const zone = {London:'Europe/London',Tokyo:'Asia/Tokyo',UTC:'UTC'}[place]
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB',{
      timeZone:zone,weekday:'short',month:'short',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23',
    }).formatToParts(ms).map(({type,value})=>[type,value]))
    return {...parts,date:parts.month+' '+parts.day,time:parts.hour+':'+parts.minute}
  }
  const here = stamp(selected,city)
  const utc = stamp(selected,'UTC')
  const london = stamp(selected,'London')
  const tokyo = stamp(selected,'Tokyo')
  const dates = [0,1].map(i=>{
    const local = stamp(instants[i*3],city)
    return `<button data-day="${i}" aria-pressed="${day===i}"><small>${local.weekday}</small>${+local.day}</button>`
  }).join('')
  const choices = instants.map((value,i)=>{
    if (Math.floor(i/3)!==day) return ''
    const taken = f.taken.includes(i)
    return `<button data-slot="${i}" aria-pressed="${i===f.slot&&!taken}" ${taken?'disabled':''}>${stamp(value,city).time}${taken?' · Taken':''}</button>`
  }).join('')
  const closed = f.taken.includes(f.slot)
  const soldOut = f.taken.length===instants.length
  const dayFull = [0,1,2].every(i=>f.taken.includes(day*3+i))
  const conflict = soldOut?'All times are taken. Restore availability to restart the exercise.':
    dayFull?'No times left on this date. Try the other date.':'That time was taken. Choose another slot or try the other date.'
  return `<section class="work ca-plan">
    <div class="brandbar"><strong>Cal.com</strong><button data-view="info">Invitation</button></div>
    <div class="ca-shell">
      <div class="ca-book">
        <section class="ca-host">
          <div class="ca-icon" aria-hidden="true">S</div><b>Studio design team</b>
          <h2>Design review</h2>
          <p>Walk through the new project navigation with our London and Tokyo teams.</p>
          <span>30 min · Video call · May 2027</span>
        </section>
        <section class="ca-selection">
          <div class="ca-switch" role="group" aria-label="Display city">
            ${['London','Tokyo'].map((name,i)=>`<button data-city="${i}" aria-pressed="${name===city}">${name}</button>`).join('')}
          </div>
          ${f.confirmed?'':`<h3>Available dates</h3>
          <div class="ca-days">${dates}</div>`}
          <h3 role="status">${here.weekday}, ${here.date} · ${city}</h3>
          ${f.confirmed?'':`<div class="ca-slots">${choices}</div>`}
          <pre>${closed?'Unavailable · ':''}${here.time} ${city} · ${utc.date} ${utc.time} UTC</pre>
          ${closed?`<p role="alert">${conflict}</p>`:''}
        </section>
        <section class="ca-guest">
          <h3>${f.confirmed?'Reserved locally':'Your details'}</h3>
          <label>Invitee name<input maxlength="60" autocomplete="off" aria-describedby="ca-help" ${f.confirmed?'readonly':''}></label>
          <p id="ca-help" class="ca-help" role="status"></p>
          ${ux&&!f.confirmed?`<button data-alternate aria-expanded="${!!review}" ${closed?'disabled':''}>${review?labels.undo:labels.action}</button>`:''}
          ${review?`<div class="ca-pair" aria-live="polite">
            <div>London · ${london.date}, 2027<b>${london.time} BST</b></div>
            <div>Tokyo · ${tokyo.date}, 2027<b>${tokyo.date===london.date?'Same day':'Next day'} · ${tokyo.time} JST</b></div>
          </div>`:''}
          ${f.confirmed?`<p role="status">Design review · ${here.date}, 2027 · ${here.time} ${city}</p>
            <button data-cancel>Undo reservation</button>`:
            `<button class="ca-primary" data-confirm>Reserve slot</button>`}
        </section>
      </div>
      <div class="ca-sample"><span>Local booking exercise · No invitations sent</span>
        ${f.confirmed?'':`<button data-race aria-pressed="${!!f.race}" ${closed?'disabled':''}>${f.race?'Keep slot available':'Simulate slot taken'}</button>`}
        ${f.taken.length?'<button data-restore>Restore availability</button>':''}
      </div>
    </div>
  </section>`
}

function bindBookingReview(scene,state,draw) {
  const {flow:f,ux} = state
  const root = scene.querySelector('.ca-plan')
  const el = css=>root.querySelector(css)
  const guest = el('input')
  guest.value = f.guest
  const unavailable = index=>f.taken.includes(index)
  function validate() {
    if (f.confirmed) return
    const message = !f.guest.trim()?'Enter your name.':unavailable(f.slot)?'Reservation unavailable.':
      ux&&!state.alternate?'Check both dates to continue.':f.race?'Testing a conflict at confirmation.':'Ready to reserve.'
    el('.ca-help').textContent = message
    guest.setAttribute('aria-invalid',String(!f.guest.trim()))
    el('[data-confirm]').disabled = !f.guest.trim()||unavailable(f.slot)||(ux&&!state.alternate)
  }
  guest.oninput = ()=>{
    f.guest = guest.value
    validate()
  }
  validate()
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  root.onkeydown = e=>{
    if (e.key==='Escape'&&!e.isComposing&&ux&&state.alternate&&!f.confirmed) {
      e.preventDefault()
      el('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const control = e.target.closest('button')
    if (!control||control.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = control.dataset
    if ('city' in d) {
      state.step = +d.city
      return render('[data-city="'+state.step+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return render('[data-alternate]')
    }
    if ('day' in d||'slot' in d) {
      const day = +d.day
      const index = 'slot' in d?+d.slot:day*3+f.slot%3
      if (index!==f.slot) {
        f.slot = index
        f.race = state.alternate = false
      }
      return render('slot' in d?'[data-slot="'+index+'"]':'[data-day="'+day+'"]')
    }
    if ('race' in d) {
      f.race = !f.race
      return render('[data-race]')
    }
    if ('restore' in d) {
      f.taken = []
      return render('[data-city="'+state.step+'"]')
    }
    if ('cancel' in d) {
      f.confirmed = state.alternate = false
      return render('input')
    }
    if ('confirm' in d) {
      if (f.race) {
        f.taken.push(f.slot)
        f.race = state.alternate = false
        const other = el('.ca-slots button:enabled:not([aria-pressed=true])')
        return render(other?'.ca-slots button:enabled':f.taken.length===6?'[data-restore]':'[data-day][aria-pressed=false]')
      }
      f.confirmed = true
      return render('[data-cancel]')
    }
  }
}
