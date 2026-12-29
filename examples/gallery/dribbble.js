function reelPoster(id) {
  const series = (count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('')
  const prints = [
    ['#211954',series(16,i=>`<ellipse cx="200" cy="150" rx="140" ry="52" transform="rotate(${i*11} 200 150)" fill="none" stroke="${i%2?'#faaaec':'#b4b4ff'}" stroke-width="3"/>`)+'<circle cx="200" cy="150" r="35" fill="#f5ff6d"/>'],
    ['#ffdcb1','<circle cx="264" cy="94" r="64" fill="#fa6844"/><path fill="#f79778" d="M0 203 170 31 305 197 400 99V300H0Z"/><path fill="#61335f" d="M0 112 155 233 280 141 400 219V300H0Z"/><path fill="#142e48" d="M0 230Q120 145 280 249L400 175V300H0Z"/>'],
    ['#fa6b5f',series(13,i=>`<rect x="${-54+i*29}" y="${94+64*Math.cos(i*.55)}" width="90" height="145" rx="45" fill="${i%2?'#ffdf55':'#451f39'}" transform="rotate(-24 ${i*29} 140)"/>`)],
    ['#0c4235',series(12,i=>`<ellipse cx="200" cy="87" rx="28" ry="68" fill="${i%2?'#e6f098':'#89c7a7'}" transform="rotate(${30*i} 200 150)"/>`)+'<circle cx="200" cy="150" r="46" fill="#f89138"/>'],
    ['#f7badf',series(9,i=>`<path d="M-10 ${i*29} Q96 ${i*29-120} 203 ${i*29} T410 ${i*29}" stroke="#762768" fill="none" stroke-width="16"/>`)],
    ['#132036',series(6,i=>`<circle cx="${103+i*39}" cy="150" r="89" stroke="#132036" stroke-width="3" fill="${i%2?'#579aff':'#84fce6'}"/>`)],
    ['#ffc947',series(6,i=>`<path d="M200 150 L90 30 Q251 -2 200 150" fill="#ab361e" transform="rotate(${60*i} 200 150)"/>`)],
    ['#b9b4fd',series(16,i=>`<rect x="${60+i*11}" y="${44+i*6}" width="130" height="130" rx="28" stroke="#33285d" fill="${i===15?'#fcede8':'#b9b4fd'}" stroke-width="3"/>`)],
  ]
  const [color,artwork] = prints[id]
  return `<svg viewBox="0 0 400 300" aria-hidden="true"><rect width="400" height="300" fill="${color}"/>${artwork}</svg>`
}

function shotCollection(state,labels) {
  const {flow:f,ux} = state
  f.shots ??= [
    ['Orbit','Arun','Identity'],['Sierra','June','Illustration'],['Afterglow','Arun','Identity'],['Bloom','Dara','Motion'],
    ['Echo','June','Illustration'],['Pulse','Dara','Motion'],['Spin','Max','Branding'],['Fold','Max','Branding'],
  ].map(([title,artist,kind],id)=>({id,title,artist,kind,saved:id===1}))
  const artist = ux&&state.alternate?f.shots[f.origin]:null
  const results = f.shots.filter(shot=>artist?shot.artist===artist.artist:
    (!f.saved||shot.saved)&&[shot.title,shot.artist,shot.kind].join(' ').toLowerCase().includes(f.query??''))
  const total = f.shots.filter(shot=>shot.saved).length
  const originVisible = results.some(shot=>shot.id===f.origin)
  const first = new Set()
  function shotCard({id,title,artist:name,kind,saved}) {
    const repeated = first.has(name)
    first.add(name)
    const link = repeated?'More by '+name:'View '+name
    return `<section class="dr-shot" data-shot="${id}">
      ${reelPoster(id)}
      <div class="dr-meta">
        <div><h3>${title}</h3>
          ${ux&&!artist?`<button class="dr-credit" data-author="${id}" ${name==='Arun'&&!repeated?'data-alternate':''}>${link}</button>`:`<span>${name} · ${kind}</span>`}
        </div>
        <button data-save="${id}" aria-pressed="${saved}">${saved?'Remove':'Save'} ${title}</button>
      </div>
      ${f.failed===id?`<p role="alert">Could not sync ${title}. Your previous choice is intact.</p>`:''}
    </section>`
  }
  return `<section class="work dr-wall">
    <div class="brandbar"><strong>Dribbble</strong><button data-view="info">Collection brief</button></div>
    <div class="dr-inner">
      <div class="dr-head"><h2>Studio shortlist</h2><b role="status">${total} saved</b></div>
      ${artist?`<div class="dr-profile"><button data-alternate data-back>${labels.undo}</button>
        <h3>${artist.artist} · ${artist.kind} portfolio</h3></div>`:`
      <div class="dr-controls">
        <div class="dr-search"><label for="dr-query">Find work</label>
          <input id="dr-query" type="text" placeholder="Title or creator">
          <button data-search>Search</button>
        </div>
        <button data-only aria-pressed="${!!f.saved}">Saved only</button>
        <button data-clear>Clear filters</button>
      </div>`}
      ${ux?`<div class="decision-note">${artist?'Saving here updates your shortlist.':f.returned&&!originVisible?
        'That shot left the filtered results. '+(results.length?'Showing the nearest match.':'Clear filters to see all work.'):
        results.length+(results.length===1?' matching work':' matching works')}</div>`:''}
      ${results.length?`<div class="dr-grid">${results.map(shotCard).join('')}</div>`:'<p role="status">No matching work. Clear filters to start over.</p>'}
      <div class="dr-footer"><span>Local collection · No account required</span>
        <button data-fail aria-pressed="${!!f.fail}">${f.fail?'Allow sync':'Fail next sync'}</button>
        <button data-reset-wall>Reset example</button>
      </div>
    </div>
  </section>`
}

function bindShotCollection(scene,state,draw) {
  const root = scene.querySelector('.dr-wall')
  const f = state.flow
  const search = root.querySelector('#dr-query')
  if (search) {
    search.value = f.draft??''
    search.oninput = ()=>{f.draft = search.value}
  }
  function render(selector,origin) {
    draw()
    let target = scene.querySelector(selector)
    if (!target&&origin!==undefined) {
      const remaining = [...scene.querySelectorAll('[data-shot]')]
      const nearest = remaining.sort((a,b)=>Math.abs(a.dataset.shot-origin)-Math.abs(b.dataset.shot-origin))[0]
      target = nearest?.querySelector('[data-author],[data-save]')??scene.querySelector('#dr-query')
    }
    target.focus({preventScroll:true})
    target.scrollIntoView({block:origin!==undefined?'center':'nearest'})
  }
  root.onkeydown = event=>{
    if (event.isComposing||event.keyCode===229) return
    if (event.key==='Enter'&&event.target===search) {
      event.preventDefault()
      root.querySelector('[data-search]').click()
    }
    if (event.key==='Escape'&&state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-back]').click()
    }
  }
  root.onclick = event=>{
    const btn = event.target.closest('button')
    if (!btn||btn.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = btn.dataset
    f.returned = false
    if ('author' in d) {
      f.origin = Number(d.author)
      state.alternate = true
      return render('[data-back]')
    }
    if ('back' in d) {
      state.alternate = false
      f.returned = true
      return render('[data-author="'+f.origin+'"]',f.origin)
    }
    if ('save' in d) {
      const shot = f.shots[d.save]
      f.failed = f.fail?shot.id:null
      if (!f.fail) shot.saved = !shot.saved
      f.fail = false
      state.step = Number(f.shots[0].saved)
      return render('[data-save="'+shot.id+'"]',f.saved&&!shot.saved?shot.id:undefined)
    }
    if ('fail' in d) {
      f.fail = !f.fail
      return render('[data-fail]')
    }
    if ('search' in d) {
      f.query = search.value.trim().toLowerCase()
      return render('#dr-query')
    }
    if ('only' in d) {
      f.saved = !f.saved
      return render('[data-only]')
    }
    if ('clear' in d) {
      f.draft = f.query = ''
      f.saved = false
      return render('#dr-query')
    }
    if ('resetWall' in d) {
      state.flow = {}
      state.step = 0
      state.alternate = false
      return render('#dr-query')
    }
  }
}
