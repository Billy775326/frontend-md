const monzaYears = [
  {year:1983,ref:'MZ 83 / 04',title:'Starting grid and team notes',grid:'Row three',pit:null,
    note:'The mechanics kept the narrow front wing for the start. The car left the third row on slick tyres.'},
  {year:1984,ref:'MZ 84 / 07',title:'Chassis notes and pit log',grid:'Row two',pit:'Lap 18 · Front wing adjustment',
    note:'The crew set the nose one turn lower before the start. On lap 18 they restored the original setting.'},
]

function monzaArchive(state,labels) {
  const {step,ux,alternate,flow:f} = state
  const text = ux && alternate
  const selected = monzaYears[step]
  const comparison = ux && f.compare
  return `<section class="work monza">
    <div class="brandbar"><strong>Ferrari</strong><button data-view="info" aria-label="Archive notes">Archive notes</button></div>
    <div class="monza-hero ${text?'monza-text':''}">
      <small>Heritage　 /　 Italy</small>
      <h2>Racing archive</h2>
      ${ux?`<button data-alternate aria-pressed="${text}">${text?labels.undo:labels.action}</button>`:''}
    </div>
    <div class="monza-page">
      ${text?`<h3>Season index</h3>`:''}
      <div class="monza-seasons" role="group" aria-label="Monza season">
        ${monzaYears.map((r,i)=>`<button data-year="${i}" aria-label="${r.year} season" aria-pressed="${i===step}">${r.year} season${text?`<span>${r.title}</span>`:''}</button>`).join('')}
      </div>
      <div class="monza-record" aria-live="polite">
        <div><small>${selected.ref}</small><h3>Monza · ${selected.year}</h3></div>
        <div><strong>${selected.title}</strong><p>${selected.note}</p>
          <button data-sheet aria-controls="monza-sheet" aria-expanded="${!!f.sheet}">${f.sheet?'Close record':'Read record'}</button>
          <div id="monza-sheet" ${f.sheet?'':'hidden'}>${selected.year} · Grid · ${selected.grid}<br>Pit log · ${selected.pit || 'Not archived'}</div>
        </div>
      </div>
      ${ux?`<div class="decision-note">
        <button data-compare aria-expanded="${!!comparison}" aria-controls="monza-compare">${comparison?'Close comparison':'Compare seasons'}</button>
        <div id="monza-compare" ${comparison?'':'hidden'}>
          <table><caption>Monza · Same circuit</caption>
            <thead><tr><th scope="col">Season</th><th scope="col">Grid</th><th scope="col">Pit log</th></tr></thead>
            <tbody>${monzaYears.map((r,i)=>`<tr ${i===step?'aria-current="true"':''}><th scope="row">${r.year}${i===step?'<span>Reading</span>':''}</th><td>${r.grid}</td><td>${r.pit || 'Not archived'}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>`:''}
      <small class="monza-credit">Illustrative still and fictional race records</small>
    </div>
  </section>`
}

function bindMonzaArchive(scene,state,draw) {
  const root = scene.querySelector('.monza')
  const f = state.flow
  function update(selector) {
    draw()
    scene.querySelector('.monza '+selector).focus()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      update('[data-alternate]')
    } else if ('year' in d) {
      state.step = Number(d.year)
      if (state.ux && state.step===1) f.compare ??= true
      update(`[data-year="${state.step}"]`)
    } else if ('sheet' in d) {
      f.sheet = !f.sheet
      update('[data-sheet]')
    } else if ('compare' in d) {
      f.compare = button.getAttribute('aria-expanded')!=='true'
      update('[data-compare]')
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    const close = event.target.matches('[aria-expanded=true]')?event.target:
      root.querySelector('[data-compare][aria-expanded=true], [data-sheet][aria-expanded=true]') ||
      root.querySelector('[data-alternate][aria-pressed=true]')
    if (close) {
      event.stopPropagation()
      close.click()
    }
  }
}
