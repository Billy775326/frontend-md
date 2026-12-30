const coastPins = [
  ['Harbor','Two fishing boats at the stone quay','4/5'],
  ['Breakfast','Lemons and pastries on a seaside terrace','5/4'],
  ['Poster','A sailboat beneath a vermilion sun','1/1'],
  ['Old town','Flowering vines over a village staircase','3/4'],
  ['Lighthouse','A white tower on a rocky headland','4/5'],
  ['Sunset','Orange light across the bay','5/4'],
]
const coastBoards = ['Travel','Typography','Palette']

function coastPhoto(i) {
  const tile = [0,3,1,5,4,2][i]
  return `<span class="coast-image" style="--x:${tile%3*50}%;--y:${Math.floor(tile/3)*100}%" role="img" aria-label="${coastPins[i][1]}"></span>`
}

function coastBoard(state,labels) {
  const f = state.flow
  f.board ??= 0
  f.pins ??= [[],[],[]]
  return `<section class="work coast-pins">
    <div class="brandbar"><strong>Pinterest</strong><span>Explore</span><button data-view="info">Board notes</button></div>
    <div class="coast-mast">
      <h2>Weekend inspiration</h2>
      <div class="coast-toolbar">
        <button data-choose aria-haspopup="dialog"></button>
        ${state.ux?`<button data-alternate data-preview="${labels.action}" data-undo="${labels.undo}" aria-controls="coast-board"></button>`:''}
      </div>
    </div>
    ${state.ux?'<div class="decision-note" id="coast-board" hidden></div>':''}
    <div class="coast-grid">
      ${coastPins.map(([name,caption,ratio],i)=>`<article>
        <button class="coast-open" data-open="${i}" aria-label="Open ${name}" aria-haspopup="dialog" style="aspect-ratio:${ratio}"><span class="coast-crop">${coastPhoto(i)}</span></button>
        <div class="coast-caption"><strong>${name}</strong><button data-save="${i}"></button></div>
        <div class="coast-feedback" role="status"></div>
      </article>`).join('')}
    </div>
    <dialog aria-labelledby="coast-title"></dialog>
  </section>`
}

function bindCoastBoard(scene,state) {
  const root = scene.querySelector('.coast-pins')
  const dialog = root.querySelector('dialog')
  const f = state.flow
  const preview = root.querySelector('[data-alternate]')
  const chooser = root.querySelector('[data-choose]')
  function update() {
    const board = coastBoards[f.board]
    const saved = f.pins[f.board]
    chooser.textContent = 'Board · '+board+' ▾'
    if (preview) {
      preview.textContent = state.alternate?preview.dataset.undo:preview.dataset.preview.replace('Travel',board)
      preview.setAttribute('aria-expanded',state.alternate)
      const strip = root.querySelector('#coast-board')
      strip.hidden = !state.alternate
      strip.innerHTML = state.alternate?`<strong>${board} · ${saved.length?saved.map(i=>coastPins[i][0]).join(', '):f.board===0?'No Harbor pin':'Empty board'}</strong>
        <span>${saved.length} ${saved.length===1?'pin':'pins'}</span>
        ${saved.map(i=>`<button data-locate="${i}" aria-label="${coastPins[i][0]}">${coastPhoto(i)}${coastPins[i][0]}</button>`).join('')}`:''
    }
    root.querySelectorAll('[data-save]').forEach((button,i)=>{
      const member = saved.includes(i)
      const name = coastPins[i][0]
      button.setAttribute('aria-pressed',member)
      button.textContent = member?'Undo save':'Save to '+board
      button.setAttribute('aria-label',i===0?button.textContent:member?'Undo '+name+' save':'Save '+name+' to '+board)
      const feedback = button.parentElement.nextElementSibling
      const failed = f.failed===i
      feedback.setAttribute('role',failed?'alert':'status')
      feedback.innerHTML = failed?`${board} sync failed. Nothing saved.
        <button data-retry="${i}">Retry</button><button data-other="${i}">Choose another board</button>`:
        member?'Saved to '+board:''
    })
  }
  function open(button,title,body,close) {
    dialog.innerHTML = `<div class="coast-head"><h3 id="coast-title">${title}</h3><button data-dismiss autofocus>${close}</button></div>${body}`
    dialog.onclose = ()=>{
      dialog.replaceChildren()
      button.focus()
      button.scrollIntoView({block:'nearest'})
    }
    dialog.showModal()
  }
  function changeMembership(i) {
    const saved = f.pins[f.board]
    const index = saved.indexOf(i)
    f.failed = null
    if (index!==-1) saved.splice(index,1)
    else if (state.ux && f.failNext) {
      f.failNext = false
      f.failed = i
    } else saved.push(i)
    state.step = Number(f.pins[0].includes(0))
    update()
    root.querySelector('[data-save="'+i+'"]').focus()
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('dismiss' in d) return dialog.close()
    if ('open' in d) {
      const [name,description] = coastPins[d.open]
      return open(button,name,`<div class="coast-full">${coastPhoto(d.open)}</div><p>${description}</p>`,'Close image')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      update()
      return preview.focus()
    }
    if ('locate' in d) return root.querySelector('[data-open="'+d.locate+'"]').focus()
    if ('choose' in d || 'other' in d) {
      const options = coastBoards.map((name,i)=>`<button data-board="${i}" aria-pressed="${f.board===i}">${name}<span>${f.pins[i].length}</span></button>`).join('')
      const simulate = state.ux?`<label><input type="checkbox" ${f.failNext?'checked':''}> Fail next save locally</label>`:''
      return open(button,'Choose board',options+simulate,'Cancel')
    }
    if ('board' in d) {
      f.board = Number(d.board)
      f.failNext = !!dialog.querySelector('input:checked')
      const failed = f.failed
      f.failed = null
      dialog.onclose = ()=>{
        dialog.replaceChildren()
        const target = failed==null?chooser:root.querySelector('[data-save="'+failed+'"]')
        target.focus()
      }
      dialog.close()
      return update()
    }
    if ('save' in d || 'retry' in d) changeMembership(Number(d.save??d.retry))
  }
  update()
}
