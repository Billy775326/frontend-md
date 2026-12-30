const signalStories = [
  {id:'orbit',time:'10:42',topic:'Space',title:'A different view from orbit',text:'A shutter the size of a postage stamp takes a thin slice of Earth on every pass. Line up a day of those slices and the gaps between clouds turn into a map.'},
  {id:'radio',time:'09:36',topic:'Audio',title:'A radio you tune by touch',text:'A notched wheel clicks once for every saved station. The first and last grooves are deeper, so you can find the ends of the dial without looking down.'},
  {id:'pocket',time:'09:18',topic:'Hardware',title:'A pocket computer returns',text:'The tiny clamshell opens flat, with a full row of number keys below its amber screen. I typed a page on the train with both thumbs and spent the ride home looking for a better way to hit Shift.'},
  {id:'film',time:'08:35',topic:'Photography',title:'Inside a darkroom on wheels',text:'An old delivery van hides a folding enlarger and a row of trays. A red light over the door warns passersby when the next print is in the developer.'},
]

function signalCover(pocket) {
  const repeat = (n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
  const computer = `<g transform="translate(310 156) rotate(-12) skewX(10)" stroke="#131313" stroke-width="5">
    <rect x="-161" y="-125" width="322" height="183" rx="13" fill="#eeebe1"/>
    <rect x="-146" y="-111" width="292" height="142" rx="6" fill="#16141e"/>
    <path d="M-119 -80l15 12 -15 12m24 0h22" fill="none" stroke="#ffcc37" stroke-width="7"/>
    <path d="M-161 46h322l72 85v17h-333l-61-85z" fill="#a09ba4"/>
    <path d="M-161 46h322l72 85h-333z" fill="#eeebe1"/>
    <g transform="translate(-132 57) skewX(39)" fill="#131313" stroke="none">
    ${repeat(3,y=>repeat(12,x=>`<rect x="${24*x}" y="${y*17}" width="20" height="13" rx="2"/>`))}
    <rect x="68" y="52" width="139" height="12" fill="#5200ff"/></g></g>`
  const planet = `<circle cx="320" cy="160" r="129" fill="#3cffd0"/>
    <g transform="rotate(-23 320 160)" fill="none" stroke="#131313" stroke-width="3">
    ${repeat(15,i=>`<ellipse cx="320" cy="160" rx="${i*8.6}" ry="129"/>`)}
    <path d="M190 130C-140 270 700 237 552 137" stroke="#fff" stroke-width="5"/>
    <circle cx="467" cy="193" r="14" fill="#ffdf29"/></g>`
  return `<svg viewBox="0 0 640 320" aria-hidden="true">
    <path fill="#5200ff" d="M0 0h640v320H0z"/>
    <g fill="none" stroke="#bc9dff" stroke-width="1.4">${repeat(25,i=>`<path d="M${i*33-160} 0l-240 320M0 ${i*25}h640"/>`)}</g>
    <path fill="#ffde2c" d="M87 41l7 29 29 8-29 7-7 30-8-30-29-7 29-8zM552 220l6 25 25 6-25 6-6 25-6-25-25-6 25-6z"/>
    ${pocket?computer:planet}</svg>`
}

function signalEdition(state,labels) {
  return `<section class="work signal-feed">
    <div class="brandbar"><strong>The Verge</strong><button data-view="info">More stories</button></div>
    <div class="signal-tools"><span role="status"></span><button data-refresh></button></div>
    ${state.ux?`<div class="decision-note" data-add="${labels.action}" data-remove="${labels.undo}" aria-label="Reading list" role="region" aria-live="polite"></div>`:''}
    <div class="signal-grid"><div class="signal-lead"></div><div><b class="signal-label">StoryStream</b><ol></ol></div></div>
    <dialog aria-labelledby="signal-title"></dialog>
  </section>`
}

function bindSignalEdition(scene,state) {
  const root = scene.querySelector('.signal-feed')
  const find = css=>root.querySelector(css)
  const dialog = find('dialog')
  const list = find('.decision-note')
  const f = state.flow
  f.saved ??= []
  f.read ??= []
  const saved = id=>f.saved.includes(id)
  const available = id=>!state.step || id!=='film'
  const refreshLabel = ()=>state.step?'Older lead':'Refresh lead'
  function tile(story,lead) {
    const {id,time,topic,title} = story
    const label = id==='pocket'
      ? (saved(id)?list?.dataset.remove:list?.dataset.add)
      : (saved(id)?'Remove ':'Save ')+time+' story'
    const heading = lead?'h2':'h3'
    return `<div class="signal-tile">
      ${lead?signalCover(id==='pocket'):''}
      <div class="signal-copy">
        <div class="signal-meta"><time>${time}</time> / ${topic}${f.read.includes(id)?' · Read':''}</div>
        <${heading}><button data-story="${id}" aria-haspopup="dialog">${title}</button></${heading}>
        ${list?`<button data-pin="${id}" ${id==='pocket'?'data-alternate':''} aria-pressed="${saved(id)}">${label}</button>`:''}
      </div>
    </div>`
  }
  function update() {
    const lead = state.step?'pocket':'orbit'
    const stream = signalStories.filter(s=>s.id!==lead && available(s.id))
    find('.signal-tools span').textContent = (state.step?'New lead':'Morning edition')+' / Technology'
    find('[data-refresh]').textContent = refreshLabel()
    find('.signal-lead').innerHTML = tile(signalStories.find(s=>s.id===lead),true)
    find('ol').innerHTML = stream.map(s=>`<li class="signal-${s.id}">${tile(s,false)}</li>`).join('')
    if (!list) return
    const records = signalStories.filter(s=>saved(s.id))
    list.innerHTML = `<strong>Reading list (${records.length})</strong>` + records.map(({id,time,title})=>
      available(id)?`<button data-jump="${id}">Saved · ${time} — ${title}</button>`:
      `<span>${title} · ${time} · Unavailable</span><button data-pin="${id}">Remove ${time} story</button>`).join('')
  }
  function locate(id) {
    const target = find(`[data-story="${id}"]`) || find(`[data-pin="${id}"]`) || find('[data-refresh]')
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function read(id) {
    const story = signalStories.find(s=>s.id===id)
    if (!f.read.includes(id)) f.read.push(id)
    dialog.innerHTML = `<div class="signal-meta">${story.time} / ${story.topic}</div>
      <h3 id="signal-title">${story.title}</h3><p>${story.text}</p>
      <div role="status"></div><button data-close autofocus>Back to feed</button>
      <button data-queue>${refreshLabel()}</button>`
    let pending = false
    find('[data-queue]').onclick = e=>{
      pending = !pending
      e.currentTarget.textContent = pending?'Cancel update':refreshLabel()
      find('dialog [role=status]').textContent = pending?'Edition will change on return.':'Edition unchanged.'
    }
    find('[data-close]').onclick = ()=>dialog.close()
    dialog.onclose = ()=>{
      if (pending) state.step = 1-state.step
      update()
      if (!available(id)) find('.signal-tools span').textContent = '08:35 · Story unavailable in this edition'
      locate(id)
    }
    dialog.showModal()
  }
  root.onclick = e=>{
    const button = e.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = button.dataset
    if (d.story) read(d.story)
    if (d.jump) locate(d.jump)
    if ('refresh' in d) {
      state.step = 1-state.step
      update()
      button.focus()
    }
    if (d.pin) {
      if (saved(d.pin)) f.saved = f.saved.filter(id=>id!==d.pin)
      else f.saved.push(d.pin)
      state.alternate = saved('pocket')
      update()
      const pin = find(`[data-pin="${d.pin}"]`)
      if (pin) pin.focus()
      else find('[data-refresh]').focus()
    }
  }
  update()
}
