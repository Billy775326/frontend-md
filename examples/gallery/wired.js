const nightServices = [
  {name:'North',before:18,after:31},
  {name:'West',before:22,after:26},
]

function departureChart() {
  const rows = nightServices.map(({name,before,after})=>
    `<tr><th scope="row">${name}</th><td>${before}</td><td>${after}</td></tr>`).join('')
  const bars = nightServices.map(({name,before,after})=>`<div class="rail-bars">
    <strong>${name}</strong>
    ${[before,after].map((n,i)=>`<div><span>${2024+i}</span><i style="width:${n/35*100}%"></i><b>${n}</b></div>`).join('')}
  </div>`).join('')
  return `<div aria-hidden="true">${bars}</div>
    <table><caption>Weekly departures by corridor</caption>
      <thead><tr><th scope="col">Route</th><th scope="col">2024</th><th scope="col">2025</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <small>Source · Fictional transport survey, 2024–25 timetables.</small>`
}

function sleeperFeature(state,labels) {
  return `<section class="work sleeper-report">
    <div class="brandbar">
      <strong aria-label="WIRED">${[...'WIRED'].map(c=>`<span>${c}</span>`).join('')}</strong>
      <button data-view="info">Reporting notes</button>
    </div>
    <div class="rail-cover">
      <div class="rail-meta">Transport　 /　 Feature</div>
      <h2>Inside the Night Train</h2>
      <p>The timetable changed. What did that mean for a passenger with a suitcase and a morning appointment?</p>
      <div class="rail-image" role="img" aria-label="An overnight train arriving under a glass station roof"></div>
    </div>
    <div class="rail-story">
      <div class="rail-tools" role="group" aria-label="Reading tools">
        <button data-part="0">01 Platform</button><button data-part="1">02 Sleeper</button>
        <button data-part="2">03 Timetable</button><button data-font></button>
      </div>
      <h3 tabindex="-1">01　On the platform</h3>
      <p>At 10:47 the luggage wheels fall silent. A light comes on above the last carriage and the line takes a small step forward. In front of me, a woman folds a paper timetable into a square small enough to fit behind her phone.</p>
      <p>Last year, she tells me, she would have made this trip on a Tuesday. That was the night the train ran after her shift ended. Tonight is Thursday.</p>
      <h3 tabindex="-1">02　A room on rails</h3>
      <p>The compartment is exactly one suitcase wide. A metal latch holds the bed against the wall. The attendant releases it, checks the ladder, and writes my breakfast time on a card.</p>
      <p>It is tempting to judge a sleeper by the width of the bed. For the people boarding at the next stop, the important measurement is the length of the wait if they miss it.</p>
      <h3 tabindex="-1">03　Counting departures</h3>
      <p>In the two timetables we compared, night services grew fastest on the northern corridor. The west started with more departures each week. A year later the north had overtaken it.</p>
      <div class="rail-citation" data-source="0">
        <button data-cite="0">Open exhibit 3</button>
      </div>
      <div class="rail-evidence">
        ${state.ux?`<button data-alternate data-open="${labels.action}" data-back="${labels.undo}" aria-controls="rail-delta"></button>
          <div id="rail-delta" class="decision-note" role="status"></div>`:''}
        <div class="rail-figure" id="rail-figure">
          <h4 tabindex="-1">Exhibit 3 · Source values</h4>
          ${departureChart()}
          <button data-enlarge aria-haspopup="dialog">Enlarge exhibit</button>
          <button data-resume>Return to paragraph</button>
        </div>
      </div>
      <p>A departure counts once, however many coaches run behind the locomotive. The survey tells us how many chances there were to board, but it cannot tell us whether a berth was free.</p>
      <p>For the western route, even the smaller gain matters. Four more departures a week can put a train on the one night a passenger needs to travel.</p>
      <div class="rail-citation" data-source="1"><button data-cite="1">Check the western route</button></div>
      <p>At breakfast the woman from the platform unfolds her timetable. She circles a return train, pockets the pencil and steps into the aisle as the city comes into view.</p>
      <button data-contents>Back to sections</button>
    </div>
    <dialog aria-labelledby="rail-title">
      <h4 id="rail-title">Exhibit 3 · Weekly departures</h4>${departureChart()}
      <button data-font></button><button data-close autofocus>Close enlargement</button>
    </dialog>
  </section>`
}

function bindSleeperFeature(scene,state) {
  const root = scene.querySelector('.sleeper-report')
  const find = css=>root.querySelector(css)
  const f = state.flow
  const evidence = find('.rail-evidence')
  const compare = find('[data-alternate]')
  const figure = find('.rail-figure')
  const dialog = find('dialog')
  const source = index=>find(`[data-source="${index}"]`)
  function locate(target) {
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'center',behavior:'instant'})
  }
  function setType() {
    root.classList.toggle('magnified',Boolean(f.large))
    for (const button of root.querySelectorAll('[data-font]')) {
      button.textContent = f.large?'Default text':'Large text'
      button.setAttribute('aria-pressed',Boolean(f.large))
    }
  }
  function showFigure() {
    const index = state.step ? f.reference : 0
    source(index).after(evidence)
    figure.hidden = !state.step
    for (const button of root.querySelectorAll('[data-cite]')) {
      const expanded = Boolean(state.step) && button.dataset.cite===index
      button.setAttribute('aria-controls','rail-figure')
      button.setAttribute('aria-expanded',expanded)
    }
    if (!compare) return
    compare.setAttribute('aria-expanded',state.alternate)
    compare.textContent = state.alternate?compare.dataset.back:compare.dataset.open
    const delta = find('#rail-delta')
    delta.hidden = !state.alternate
    delta.innerHTML = state.alternate?nightServices.map(({name,before,after})=>
      `<div><strong>${name} +${after-before}</strong> per week (${after} − ${before})</div>`).join(''):''
  }
  function resume() {
    const trigger = source(f.reference).querySelector('button')
    state.step = 0
    showFigure()
    locate(trigger)
  }
  setType()
  showFigure()
  root.onkeydown = e=>{
    if (e.key==='Escape' && state.step && !dialog.open) {
      e.stopPropagation()
      resume()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('part' in d) locate(root.querySelectorAll('h3')[Number(d.part)])
    else if ('contents' in d) locate(find('[data-part]'))
    else if ('font' in d) {
      f.large = !f.large
      setType()
      button.focus()
    } else if ('cite' in d) {
      if (state.step && f.reference===d.cite) return resume()
      f.reference = d.cite
      state.step = 1
      showFigure()
      locate(find('h4'))
    } else if (button===compare) {
      state.alternate = !state.alternate
      showFigure()
      compare.focus()
    } else if ('enlarge' in d) {
      dialog.onclose = ()=>locate(button)
      dialog.showModal()
    } else if ('close' in d) dialog.close()
    else if ('resume' in d) resume()
  }
}
