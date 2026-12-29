function deckEditor(state,labels) {
  const {flow:f,ux} = state
  f.order ??= ['Market','Launch','Team']
  f.section ??= 'Launch'
  f.page ??= 1
  const slides = {
    Market:[
      ['Field notes','“I need to know when the next bus is coming before I leave the house.”','Rider interview'],
      ['Opportunity','Seven of twelve riders check more than one app before their morning trip.','Discovery'],
      ['First route','Start with the airport express, where a missed connection costs an hour.','Pilot corridor'],
    ],
    Launch:[
      ['Overview','Put live departures on the first screen of the transit app.','Airport express'],
      ['Timeline','Three steps to the first public departure.','Launch plan'],
      ['Decision','Approve a two-week trial with the station crew before opening access.','Launch gate'],
    ],
    Team:[
      ['Owners','Billy coordinates the station test. Mae owns service alerts.','Operations'],
      ['Coverage','Dispatch monitors arrival times from the first train to the final shuttle.','Field support'],
      ['Next steps','Review missed connections with the station crew on Friday.','Weekly review'],
    ],
  }
  const index = f.order.indexOf(f.section)
  const number = index*3+f.page
  const [title,copy,kicker] = slides[f.section][f.page]
  const pad = n=>String(n+1).padStart(2,'0')
  const outline = f.order.map((section,i)=>{
    const current = section===f.section
    return `<div class="ga-chapter" data-chapter="${section}">
      <button data-heading="${section}" aria-pressed="${current}">${pad(i)} · ${section}</button>
      ${current?`<div class="ga-pages">${slides[section].map(([name],j)=>
        `<button data-slide="${j}" aria-pressed="${f.page===j}"><small>${pad(j)}</small>${name}</button>`).join('')}</div>`:''}
    </div>`
  }).join('')
  const path = pad(index)+' / '+f.section+' / '+pad(f.page)+' · '+title
  return `<section class="work ga-deck">
    <div class="brandbar"><strong>Gamma</strong><button data-view="info">Speaker notes</button></div>
    <div class="ga-editor">
      <div class="ga-title"><h2>Product story</h2><span>Airport express · 9 slides</span></div>
      <div class="ga-body">
        <section class="ga-outline" aria-label="Outline">
          <h3>Outline</h3>
          ${outline}
          <p>${f.section} · 3 slides</p>
          <div class="ga-tools">
            <button data-move="-1" ${index===0?'disabled':''}>Move section up</button>
            <button data-move="1" ${index===2?'disabled':''}>Move section down</button>
          </div>
        </section>
        <section class="ga-preview" aria-label="Slide preview">
          ${ux?`<div class="ga-location">
            <button data-alternate aria-pressed="${state.alternate}">${state.alternate?labels.undo:labels.action}</button>
            <span class="decision-note" role="status">${state.alternate?path:'Moves all three slides together'}</span>
          </div>`:''}
          <div class="ga-feedback">
            <span role="${f.failed?'alert':'status'}">${f.message||'Local draft · No changes yet'}</span>
            ${f.failed?'<button data-retry>Retry move</button>':''}
            ${ux&&f.undo&&!f.failed?'<button data-undo>Undo move</button>':''}
          </div>
          <div class="ga-poster" data-sky="${f.section}">
            <div class="ga-copy">
              <small>${kicker}</small><h3>${title}</h3><p>${copy}</p>
              ${title==='Timeline'?`<ol class="ga-line"><li>May 4<b>Prototype</b></li><li>May 11<b>Station test</b></li><li>May 25<b>Public pilot</b></li></ol>`:''}
            </div>
            <svg viewBox="0 0 800 150" preserveAspectRatio="none" aria-hidden="true">
              <path fill="#fff" opacity=".65" d="M0 77Q35 40 60 57Q98 -4 150 56Q195 38 218 88H0 M496 79Q510 53 546 61Q574 6 624 40Q640 20 680 41Q750 -38 812 53V94H496"/>
              <path fill="#93c1fe" d="M0 74L90 52L178 97L292 53L422 97L551 65L630 82L800 32V150H0"/>
              <path fill="#426ce6" d="M0 84Q140 39 319 119Q607 55 800 110V150H0"/>
              <path fill="#132f89" d="M0 95Q300 162 500 111T800 94V150H0"/>
              <path d="M0 119H800" stroke="white" stroke-width="2"/>
              <g transform="translate(${44+number*57} 96)"><path fill="white" d="M0 20V1H139Q157 1 170 20Z"/><path stroke="#0540ad" stroke-width="6" stroke-dasharray="17 4" d="M5 9H151"/></g>
            </svg>
          </div>
          <div class="ga-controls">
            <button data-turn="-1" ${!number?'disabled':''}>Previous slide</button>
            <span role="status">Slide ${number+1} of 9</span>
            <button data-turn="1" ${number===8?'disabled':''}>Next slide</button>
          </div>
        </section>
      </div>
      <footer><span>Local rehearsal · Sample deck</span>
        <button data-fail aria-pressed="${!!f.fail}">${f.fail?'Allow next move':'Fail next move'}</button>
      </footer>
    </div>
  </section>`
}

function bindDeckEditor(scene,state,draw) {
  const {flow:f,ux} = state
  const root = scene.querySelector('.ga-deck')
  const heading = ()=>'[data-heading="'+f.section+'"]'
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function move(direction) {
    const from = f.order.indexOf(f.section)
    const to = from+direction
    if (to<0||to>=f.order.length) return
    const order = f.order.slice()
    order.splice(from,1)
    order.splice(to,0,f.section)
    if (f.fail) {
      f.fail = false
      f.failed = direction
      f.message = 'Could not save '+f.section+'. All three slides stayed in section '+(from+1)+'.'
      return render('[data-retry]')
    }
    f.failed = 0
    f.undo = {order:f.order,section:f.section,page:f.page}
    f.order = order
    f.message = 'Last move · '+f.section+' moved to section '+(to+1)+' of 3.'
    if (ux) state.alternate = true
    return render(heading())
  }
  root.onkeydown = e=>{
    if (e.key==='Escape'&&ux&&state.alternate) {
      e.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if ('fail' in d) {
      f.fail = !f.fail
      return render('[data-fail]')
    }
    if ('retry' in d) return move(f.failed)
    if ('move' in d) return move(+d.move)
    if ('undo' in d) {
      Object.assign(f,f.undo)
      f.undo = null
      f.message = f.section+' restored to section '+(f.order.indexOf(f.section)+1)+'.'
      return render(heading())
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      if (!state.alternate) return render('[data-alternate]')
      f.section = 'Launch'
      f.page = 1
    } else if ('heading' in d) {
      if (d.heading===f.section) return render('[data-slide="'+f.page+'"]')
      f.section = d.heading
      f.page = 0
    } else if ('slide' in d) {
      f.page = +d.slide
    } else if ('turn' in d) {
      const next = f.order.indexOf(f.section)*3+f.page+Number(d.turn)
      f.section = f.order[Math.floor(next/3)]
      f.page = next%3
      return finish(next===0||next===8?'[data-slide="'+f.page+'"]':'[data-turn="'+d.turn+'"]')
    }
    finish('alternate' in d?'[data-alternate]':'slide' in d?'[data-slide="'+f.page+'"]':heading())
    function finish(selector) {
      if (f.failed) {
        f.failed = 0
        f.message = 'Move discarded. Order unchanged.'
      }
      render(selector)
    }
  }
}
