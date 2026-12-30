const archiveComputers = [
  {family:'Desktop',code:'D-440',ref:'A04',name:'OptiPlex',summary:'Tower system with a separate monitor.',details:'15-inch monitor · 16 MB RAM · 1.2 GB hard disk'},
  {family:'Notebook',code:'N-220',ref:'B16',name:'Latitude',summary:'Portable system with a built-in screen.',details:'11-inch panel · 8 MB RAM · 800 MB hard disk'},
]

// Keep artwork optional. Identification and navigation live outside the image.
function directoryCutout(portable) {
  const outer = portable?'#555166':'#ded9c4'
  const casing = portable?`<path d="M22 8H129L139 82H32Z" fill="#5f6066"/>
    <path d="M32 82H139L119 111H7V104Z" fill="#333"/>
    <path d="M32 82H139L119 105H7Z" fill="#787a80"/>
    <path d="M37 86H128L116 99H22Z" fill="#181818"/>
    <path d="M28 94H120M33 90H124" stroke="#777"/>`:
    `<path d="M10 9L25 3H116V78L98 87H10Z" fill="#999588"/>
    <path d="M10 9H99V84H10Z" fill="#e4dfcf"/>
    <path d="M30 84H78V92H30ZM109 24H145V100H109Z" fill="#cbc7b6"/>
    <path d="M114 32H140M114 39H140M114 52H140" stroke="#444" stroke-width="3"/>
    <path d="M21 94H106L93 109H8Z" fill="#eee8da"/>
    <path d="M22 99H100M18 103H96" stroke="#777"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 154 118" shape-rendering="crispEdges">
    <ellipse cx="78" cy="104" rx="75" ry="12" fill="#000" opacity=".23"/>
    <g stroke="#161616" stroke-width="2">${casing}</g>
    <g transform="${portable?'translate(30 15) skewX(7) scale(1.25 1)':'translate(18 17)'}">
      <rect width="73" height="58" fill="#007675" stroke="${outer}" stroke-width="4"/>
      <path d="M11 10H65V48H11Z" fill="#ccc" stroke="black"/>
      <path d="M12 11H64V18H12Z" fill="navy"/>
      <path d="M15 23H60V44H15Z" fill="white"/>
      <path d="M19 27H45M19 31H54M19 35H34" stroke="black"/>
    </g></svg>`
  return 'data:image/svg+xml,'+encodeURIComponent(svg)
}

function computerDirectory(state,labels) {
  const {step,flow:f,alternate,ux} = state
  const found = ux && alternate
  const entry = found?1:f.record
  const item = archiveComputers[entry]
  const book = (r,i)=>`<button data-book="${i}" aria-label="${r.code} details">${step?`Model ${r.code}`:`${r.code} details`}</button>`
  return `<section class="work pc-directory">
    <div class="brandbar"><strong>DELL</strong><button data-view="info">Ordering guide</button></div>
    <div class="pc-banner"><h2>Computer directory</h2><strong>1996</strong></div>
    <div class="pc-nav">
      ${!item?`<button data-mode-switch>${step?'Picture catalogue':'Text index'}</button>`:''}
      ${ux?`<button data-alternate aria-pressed="${found}">${found?labels.undo:labels.action}</button>`:''}
    </div>
    ${item?`<div class="pc-file" tabindex="-1">
      ${found?'<strong role="status">Notebook matched</strong>':''}
      <h3>${item.family} / ${item.code}</h3>
      <p>${item.name} · 1996 catalogue · ${item.ref}</p>
      <p>${item.summary}</p><p>${item.details}</p>
      ${!found?'<button data-close>Return to list</button>':''}
    </div>`:`${ux?`<form class="pc-search">
        <label for="pc-code">Model or reference</label>
        <input id="pc-code" aria-describedby="pc-result" autocomplete="off" maxlength="30" placeholder="e.g. B16">
        <button type="submit">Look up</button><button type="button" data-clear>Clear</button>
        <span role="status" id="pc-result"></span>
      </form>`:''}
      ${step?`<table><thead><tr><th scope="col">Model</th><th scope="col">Family</th><th scope="col">Ref.</th></tr></thead>
        <tbody>${archiveComputers.map((r,i)=>`<tr><th scope="row">${book(r,i)}</th><td>${r.family}</td><td>${r.ref}</td></tr>`).join('')}</tbody></table>`:
        archiveComputers.map((r,i)=>`<div class="pc-ribbon">
          <h3>${r.name} · ${r.family}</h3>
          <div class="pc-band"><div><p>${r.summary}</p><strong>${r.code} · Ref. ${r.ref}</strong><br>${book(r,i)}</div>
          <img alt="" src="${directoryCutout(i)}"></div>
        </div>`).join('')}`}
    ${ux?`<div class="decision-note">${item?`Print reference · 1996 / ${item.ref}`:"Use the complete model number or the printed catalogue code."}</div>`:''}
    <div class="pc-footer">Dell · 1996 collection · Sample catalogue</div>
  </section>`
}

function bindComputerDirectory(scene,state,draw) {
  const root = scene.querySelector('.pc-directory')
  const f = state.flow
  function update(selector) {
    draw()
    scene.querySelector('.pc-directory '+selector).focus()
  }
  const input = root.querySelector('input')
  if (input) {
    const message = root.querySelector('[role=status]')
    input.value = f.query || ''
    input.oninput = ()=>{
      f.query = input.value
      message.textContent = ''
      input.removeAttribute('aria-invalid')
    }
    root.querySelector('form').onsubmit = event=>{
      event.preventDefault()
      const key = input.value.trim().toUpperCase()
      const i = archiveComputers.findIndex(r=>[r.code,r.ref].includes(key))
      if (i<0) {
        input.setAttribute('aria-invalid','true')
        message.textContent = key?'No exact match. Try a printed code such as N-220.':'Enter a model or catalogue reference.'
        input.focus()
        return
      }
      f.record = i
      f.source = '#pc-code'
      update('.pc-file')
    }
  }
  root.onclick = event=>{
    const b = event.target.closest('button')
    if (!b || b.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = b.dataset
    if ('modeSwitch' in d) {
      state.step = 1-state.step
      update('[data-mode-switch]')
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      f.record = null
      update('[data-alternate]')
    } else if ('clear' in d) {
      input.value = ''
      input.oninput()
      input.focus()
    } else if ('book' in d) {
      f.record = Number(d.book)
      f.source = `[data-book="${d.book}"]`
      update('.pc-file')
    } else if ('close' in d) {
      f.record = null
      update(f.source)
    }
  }
  root.onkeydown = event=>{
    if (event.key!=='Escape') return
    const back = root.querySelector('[data-close],[data-alternate][aria-pressed=true]')
    if (back) {
      event.stopPropagation()
      back.click()
    }
  }
}
