function flightChoice(state) {
  const older = !!state.step
  const deluxe = !!state.flow.deluxe
  const edition = deluxe?'Deluxe':'Core'
  const hardware = older?'Previous console':'Current console'
  const price = deluxe?'$49':'$39'
  return {older,deluxe,hardware,edition,price,blocked:older&&deluxe}
}

function gliderEditions(state,labels) {
  const {ux,alternate,flow:f} = state
  const {older,deluxe,hardware,edition,price,blocked} = flightChoice(state)
  const diff = ux && alternate
  const saved = f.saved
  const same = saved && saved.deluxe===deluxe && saved.older===older
  const hardwareButton = (previous,text)=>`<button data-console="${Number(previous)}" aria-pressed="${older===previous}">${text}</button>`
  const pick = (extra,name)=>`<button data-edition="${Number(extra)}" aria-pressed="${deluxe===extra}" ${older&&extra?'disabled aria-describedby="flight-access"':''}>${name}</button>`
  return `<section class="work flight-store">
    <div class="brandbar"><strong>PlayStation</strong><span>Games</span><button data-view="info">Edition guide</button></div>
    <div class="flight-key">
      <div><span>Flight adventure</span><h2>Cloudbreak Reach</h2>
        <p>Ride the updrafts between snowy peaks and light the beacons above the clouds.</p>
      </div>
      <div class="flight-art" role="img" aria-label="An orange glider flying above a sea of clouds"></div>
    </div>
    <div class="flight-compare">
      <h3>Choose an edition</h3>
      <div class="flight-options">
        <div role="group" aria-label="Your hardware">${hardwareButton(false,'Current console')}${hardwareButton(true,'Previous console')}</div>
        ${ux?`<button data-alternate aria-controls="flight-contents">${diff?labels.undo:labels.action}</button>`:''}
      </div>
      <table id="flight-contents" aria-label="Contents by edition">
        <thead><tr><th scope="col">${diff?'Expansion only':'Content'}</th><th scope="col">Core · $39</th><th scope="col">Deluxe · $49</th></tr></thead>
        <tbody>
          ${diff?'':'<tr><th scope="row">Base game</th><td>Included</td><td>Included</td></tr><tr><th scope="row">Offline flight</th><td>Included</td><td>Included</td></tr>'}
          <tr><th scope="row">North Ridge expansion</th><td>Not included</td><td>${older?'Unavailable':'Included'}</td></tr>
          <tr><th scope="row">Edition</th><td>${pick(false,'Core')}</td><td>${pick(true,'Deluxe')}</td></tr>
        </tbody>
      </table>
      <div id="flight-access" role="status" class="${ux?'decision-note':''}">
        <strong>${older?'Expansion unavailable':'Both editions available'}</strong>
        <p>${older?'North Ridge requires the current console. The base game and offline flight still work.':
          'Deluxe adds the North Ridge expansion.'}</p>
        ${ux?`<div class="flight-value">
          <div><span>Core · $39</span><b>2 of 2 playable</b></div>
          <div><span>Deluxe · $49</span><b>${older?'2':'3'} of 3 playable</b></div>
          <div><span>Extra $10</span><b>${older?'No extra flights':'6 extra flights'}</b></div>
        </div>`:''}
      </div>
    </div>
    <div class="flight-plan">
      <div class="flight-row">
        <div><span>${hardware}</span><strong>${edition} · ${price}</strong>
          ${blocked?'<p>Deluxe cannot be saved for this console.</p>':''}
        </div>
        ${blocked&&ux?'<button data-core>Switch to Core · $39</button>':''}
        <button data-review aria-haspopup="dialog" ${blocked?'disabled aria-describedby="flight-access"':''}>Review choice</button>
      </div>
      <div class="flight-saved" role="status">
        ${saved?`<span>Saved on this page · ${saved.hardware} · ${saved.edition} · ${saved.price}</span>
          ${same?'':'<button data-restore>Restore saved choice</button>'}
          <button data-clear>Clear saved choice</button>`:'<span>No choice saved</span>'}
      </div>
    </div>
    <dialog aria-labelledby="flight-title">
      <h3 id="flight-title">Review your choice</h3>
      <strong>${hardware} · ${edition} · ${price}</strong>
      <p>Base game and offline flight${deluxe&&!older?', plus North Ridge.':'.'}</p>
      <p>For this visit only. No purchase will be made.</p>
      <div class="flight-row"><button data-cancel autofocus>Cancel</button><button data-confirm>${saved?'Replace choice':'Save choice'}</button></div>
    </dialog>
  </section>`
}

function bindGliderEditions(scene,state,draw) {
  const root = scene.querySelector('.flight-store')
  const dialog = root.querySelector('dialog')
  const f = state.flow
  function refresh(selector) {
    draw()
    scene.querySelector('.flight-store '+selector).focus()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view') || button.disabled) return
    event.stopPropagation()
    const d = button.dataset
    if ('console' in d) {
      state.step = Number(d.console)
      return refresh('[data-console="'+state.step+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('edition' in d || 'core' in d) {
      f.deluxe = d.edition==='1'
      return refresh('core' in d?'[data-review]':'[data-edition="'+d.edition+'"]')
    }
    if ('review' in d) return dialog.showModal()
    if ('cancel' in d) return dialog.close()
    if ('confirm' in d && dialog.open) {
      const choice = flightChoice(state)
      if (choice.blocked) return
      f.saved = choice
      dialog.close()
    }
    if ('restore' in d) {
      state.step = Number(f.saved.older)
      f.deluxe = f.saved.deluxe
    }
    if ('clear' in d) delete f.saved
    refresh(flightChoice(state).blocked?'[data-edition="0"]':'[data-review]')
  }
}
