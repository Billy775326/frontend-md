const consoleItems = [
  [
    {id:'Clip 04',title:'Studio tour',length:'3 min',text:[
      '00:00 · The host opens a drawer of colour studies for the controller shell.',
      '01:00 · A designer compares the thumb reach on two foam models.',
      '02:00 · The test desk checks the directional pad and both action buttons.',
    ]},
    {id:'Clip 05',title:'Sound booth',length:'2 min',text:null},
  ],
  [
    {id:'Guide 07',title:'Controller setup',text:[
      'Check the box for the wired controller and its connector cover.',
      'Switch off the console before connecting the controller.',
      'Remove the cover and align the arrow on the plug with port one.',
      'Insert the connector gently. If it resists, check its orientation.',
      'Place the controller on a flat surface and turn the console on.',
      'Open Input test and press each direction once. Check the four indicators.',
      'Press each action button. If a light stays on, release the button and reset the test.',
      'Choose Done. To disconnect, turn the power off and hold the plug by its housing.',
    ]},
    {id:'Guide 08',title:'Display setup',text:[
      'Connect the display cable to the matching socket with both devices off.',
      'Turn on the display, select the connected input and check the test picture.',
    ]},
  ],
]
function consoleArtwork(manual) {
  return `<svg viewBox="0 0 300 172" aria-hidden="true" class="console-art">
    <path d="M0 36H57L80 59H260L280 39H300M0 128H110L136 154H300M190 0V45L219 74V172M0 86H300" stroke="#9fbee7" stroke-width="3" fill="none"/>
    <g transform="rotate(-9 150 86)" stroke="#21242e" stroke-width="5" stroke-linejoin="round">
      ${manual?`<path d="M76 49Q150 27 224 49Q242 55 259 126Q260 159 229 145L194 119H106L71 145Q40 159 41 126Q58 55 76 49Z" fill="#8ba1d4"/>
        <path d="M82 61H98V76H113V92H98V107H82V92H67V76H82Z" fill="#21242e"/>
        <circle cx="192" cy="90" r="12" fill="#ecab37"/><circle cx="220" cy="73" r="12" fill="#e60012"/>
        <path d="M141 98H159" stroke-linecap="round"/>`:`<rect x="60" y="41" width="180" height="102" fill="#acace7"/>
        <path d="M60 70H240M60 39L228 15L232 35L60 59Z" fill="#dedede"/>
        <path stroke-width="12" d="M77 37l15 17M113 32l15 17M149 27l15 17M185 22l15 17"/>
        <path d="M86 95H210M86 120H157"/>`}
    </g>
  </svg>`
}

function consoleLibrary(state,labels) {
  const {ux,step,alternate,flow:f} = state
  const text = ux && alternate
  const categories = ['Clips','Manuals']
  const section = categories[step]
  const records = consoleItems[step]
  const item = records[f.chosen?.[step] || 0]
  const number = f.pages?.[item.id] || 0
  const pages = item.text?.length
  const reading = f.open && item.text
  return `<section class="work console-media">
    <div class="brandbar"><strong>Nintendo</strong><button data-view="info">Library guide</button></div>
    <div class="console-head"><h2>Media library</h2><span>ARCHIVE / 2001</span></div>
    <div class="console-nav" role="group" aria-label="Media type">
      ${categories.map((name,i)=>`<button data-category="${i}" aria-pressed="${step===i}">${name}</button>`).join('')}
      ${ux?`<button data-alternate aria-pressed="${text}">${text?labels.undo:labels.action}</button>`:''}
    </div>
    <div class="console-bay">
      <div class="console-list" role="group" aria-label="${section} catalogue">
        ${records.map((r,i)=>`<button data-item="${i}" aria-pressed="${item===r}">${r.id} · ${r.title}</button>`).join('')}
      </div>
      <div class="console-screen">
        ${!text?consoleArtwork(step):''}
        <div class="console-card" aria-live="polite">
          ${ux?`<div class="decision-note">${text?'Selected · ':''}${section} / <span style="white-space:nowrap">${item.id}</span></div>`:`<strong>${item.id}</strong>`}
          <h3>${item.title}</h3>
          <div>${step?pages+' pages':item.length}</div>
          ${item.text?`<button data-open aria-expanded="${!!reading}" aria-controls="console-reader">${reading?'Close reader':step?'Read manual':'Read transcript'}</button>`:
            `<p>Transcript unavailable · ${item.id}</p><button data-other>Go to Clip 04</button>`}
        </div>
      </div>
      <div id="console-reader" ${reading?'':'hidden'}>
        ${reading?`<div role="status"><strong>${item.id} · ${step?'Page':'Part'} ${number+1} of ${pages}</strong><p>${item.text[number]}</p></div>
          <div class="console-turn"><button data-move="-1" ${number===0?'disabled':''}>Previous</button>
            <button data-move="1" ${number===pages-1?'disabled':''}>Next</button></div>`:''}
      </div>
    </div>
    <div class="console-foot">${ux?'← → Switch category · Esc Close reader':'2001 collection'} · Sample records</div>
  </section>`
}

function bindConsoleLibrary(scene,state,draw) {
  const root = scene.querySelector('.console-media')
  const f = state.flow
  f.chosen ??= [0,0]
  f.pages ??= {}
  function focus(selector) {
    draw()
    scene.querySelector('.console-media '+selector).focus()
  }
  function select(i) {
    state.step = i
    f.open = false
    focus(`[data-category="${i}"]`)
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('category' in d) select(Number(d.category))
    else if ('item' in d || 'other' in d) {
      const i = Number(d.item || 0)
      f.chosen[state.step] = i
      f.open = false
      focus(`[data-item="${i}"]`)
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      focus('[data-alternate]')
    } else if ('open' in d) {
      f.open = !f.open
      focus('[data-open]')
    } else if ('move' in d) {
      const item = consoleItems[state.step][f.chosen[state.step]]
      const page = (f.pages[item.id] || 0)+Number(d.move)
      if (page<0 || page>=item.text.length) return
      f.pages[item.id] = page
      focus(`[data-move="${!page?1:page===item.text.length-1?-1:d.move}"]`)
    }
  }
  root.onkeydown = event=>{
    if (event.key==='Escape' && f.open) {
      event.stopPropagation()
      root.querySelector('[data-open]').click()
    } else if (event.target.matches('[data-category]') && ['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
      event.preventDefault()
      event.stopPropagation()
      select(event.key==='Home'?0:event.key==='End'?1:1-state.step)
    }
  }
}
