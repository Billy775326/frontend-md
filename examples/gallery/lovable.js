// A deterministic, local book-club prototype. A sample never becomes a project.
const clubPages = ['Reading list','Notes','Next meeting']
const gardenPages = ['Beds','Planting dates','Reminders']
const gardenHints = [
  ['Audience','For two neighbors sharing a garden,','Identify who needs access. Your project notes name six readers.'],
  ['Actions','map our beds and track planting dates.','Name what people can do. Readers can save books and write notes.'],
  ['Timing','Remind us a day before sowing.','Say when something happens. When should the club meet?'],
]
const lvText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function lvArt(garden) {
  return `<svg viewBox="0 0 168 100" width="168" height="100" aria-hidden="true">
    <ellipse cx="84" cy="91" rx="68" ry="5" fill="#e8dfcd"/>
    ${garden?`<g stroke="#344c36" stroke-width="2" fill="none">
      <path d="M75 78Q62 30 84 8M76 78Q86 43 120 23M75 78Q54 49 30 43"/>
      <path fill="#74925c" d="M72 49Q41 52 38 17Q71 15 72 49ZM82 63Q91 31 132 44Q108 67 82 63Z"/>
      <path fill="#acc27a" d="M74 35Q72 8 99 4Q97 25 74 35ZM56 58Q28 65 18 37Q48 33 56 58Z"/>
      <path fill="#e16e4c" d="M55 66H100L93 92H62Z"/><rect x="51" y="61" width="53" height="9" rx="3" fill="#f99b69"/>
      <path d="M122 86L137 60" stroke-width="4"/><path fill="#f1ba46" d="M129 69Q139 49 153 53Q147 70 129 69Z"/>
      </g><circle cx="121" cy="22" r="10" fill="#f79d36"/><circle cx="121" cy="22" r="4" fill="#9f4d30"/>`:
    `<g stroke="#49382e" stroke-width="2"><path fill="#d07450" d="M28 70H138V91H28Q10 80 28 70Z"/>
      <path fill="#fcf0cd" d="M36 75H138V86H36Q25 80 36 75Z"/>
      <path fill="#99aba0" d="M41 70V49H141Q155 59 141 70Z"/><path fill="#faedcf" d="M41 54H133Q143 59 133 65H41Z"/>
      <path fill="#faedcf" d="M83 47Q55 29 22 37L32 8Q64 2 83 23Q104 4 138 11L148 43Q115 33 83 47Z"/>
      <path fill="none" d="M83 23V47M43 19L65 23M40 25L61 28M101 23L122 19M104 28L128 25"/>
      <path fill="#de5451" d="M104 39L114 38V63L109 58L104 63Z"/></g>`}
  </svg>`
}
function briefStudio(state,labels) {
  const {flow:f,ux,step} = state
  f.draft ??= 'A reading journal for my book club. Let six readers save books, take notes and plan our next meeting.'
  f.include ??= [true,true,true]
  f.values ??= ['A Room with a View','Compare the two narrators.','Saturday at 10 am']
  f.hint ??= 0
  const sample = !!step
  const review = ux && state.alternate
  const count = f.include.filter(Boolean).length
  const pages = sample?gardenPages:clubPages
  const heading = f.preview?'Book club':review?(sample?'Sample outline':'Your outline'):sample?'Garden planner':'What shall we build?'
  const back = '<button data-back>Back to my brief</button>'
  const alt = ux?`<button class="${review?'':'lv-primary'}" data-alternate>${review?labels.undo:labels.action}</button>`:''
  const build = `<button class="lv-primary" data-create ${!count?'disabled':''}>${f.failed?'Retry prototype':'Create prototype'}</button>`
  const prompt = gardenHints.map(h=>h[1]).join(' ')
  const editor = `<label for="lv-brief">Your brief</label>
    <textarea id="lv-brief" rows="4" placeholder="Describe your reading journal" ${f.invalid?'aria-invalid="true" aria-describedby="lv-warning"':''}>\n${lvText(f.draft)}</textarea>
    ${f.invalid?'<p id="lv-warning" role="alert">Describe the reading journal before continuing.</p>':''}
    ${f.failed?'<p role="alert">Preview interrupted. Your brief and page choices are still here.</p>':''}
    <div class="lv-row"><button data-sample>Try a sample</button>${ux?alt:build}</div>`
  const garden = `<strong>Sample outline</strong>
    <p class="lv-copy">${ux?gardenHints.map((h,i)=>i===f.hint?'<mark>'+h[1]+'</mark>':h[1]).join(' '):prompt}</p>
    ${ux?`<div class="lv-hints" role="group" aria-label="Inspect the sample">${gardenHints.map(([label],i)=>
      `<button data-hint="${i}" aria-pressed="${i===f.hint}">${label}</button>`).join('')}</div>
      <p class="lv-caption" role="status">${gardenHints[f.hint][2]}</p>`:`<p class="lv-caption">${gardenPages.join(' · ')}</p>`}
    <div class="lv-row">${back}${alt}</div>`
  const plan = `<p class="lv-copy">${sample?prompt:lvText(f.draft)}</p>
    <div class="lv-pages">${pages.map((name,i)=>`<div><strong>${i+1} · ${name}</strong>
      ${sample?`<span>${['Group by plot','Schedule sowing','Notify both neighbors'][i]}</span>`:
      i===0?'<span>Required</span>':`<button data-include="${i}" aria-label="Include ${name}" aria-pressed="${f.include[i]}">${f.include[i]?'✓ Included':'+ Include'}</button>`}
    </div>`).join('')}</div>
    <p role="status" class="lv-caption">${sample?'Example only · Preview your own brief to create a project.':count+(count===1?' page':' pages')+' in this prototype'}</p>
    <div class="lv-row">${alt}${sample?back:build}</div>`
  function preview() {
    const i = f.page
    return `<p class="lv-copy">${lvText(f.draft)}</p>
      <div class="lv-hints" role="group" aria-label="Prototype pages">${clubPages.map((name,n)=>f.include[n]?
        `<button data-page="${n}" aria-pressed="${i===n}">${name}</button>`:'').join('')}</div>
      <label for="lv-value">${['Current book','Discussion note','Meeting time'][i]}</label>
      <textarea id="lv-value" rows="2">\n${lvText(f.values[i])}</textarea>
      <p class="lv-caption" role="status">Changes stay in this local preview.</p>
      <div class="lv-row"><button data-edit>Edit brief</button></div>`
  }
  return `<div class="work lv-studio">
    <div class="brandbar"><strong><svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32">
      <defs><linearGradient id="lv-tint" x2=".25" y2="1"><stop stop-color="#ffbc3e"/><stop offset=".44" stop-color="#ff4854"/><stop offset=".73" stop-color="#ef3aa1"/><stop offset="1" stop-color="#5165ff"/></linearGradient></defs>
      <path fill="url(#lv-tint)" d="M2 10C2 0 15 0 17 9C27 1 36 14 27 21L15 30H2Z"/></svg>Lovable</strong>
      <span>Studio / New project</span><button data-view="info">Project notes</button></div>
    <div class="lv-center">
      ${lvArt(sample)}<h2 tabindex="-1">${heading}</h2>
      <div class="lv-paper">${f.preview?preview():review?plan:sample?garden:editor}</div>
      ${ux&&sample?`<div class="lv-hold decision-note"><strong>Your brief · On hold</strong><p>${lvText(f.draft)||'Empty draft'}</p></div>`:''}
      ${!sample&&!f.preview?`<div class="lv-sim"><span>Local book club prototype</span>
        <button data-fail aria-pressed="${!!f.fail}">${f.fail?'Cancel simulated failure':'Simulate next build failure'}</button></div>`:''}
    </div></div>`
}
function bindBriefStudio(scene,state,draw) {
  const root = scene.querySelector('.lv-studio')
  const f = state.flow
  function show(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
    if (target.id==='lv-brief' && f.cursor) {
      target.setSelectionRange(...f.cursor)
      target.scrollTop = f.scroll
    }
  }
  const input = root.querySelector('#lv-brief')
  if (input) {
    input.oninput = ()=>{
      f.draft = input.value
      if (input.value.trim()) {
        f.invalid = false
        root.querySelector('#lv-warning')?.remove()
        input.removeAttribute('aria-invalid')
        input.removeAttribute('aria-describedby')
      }
    }
    input.onblur = ()=>{
      f.cursor = [input.selectionStart,input.selectionEnd]
      f.scroll = input.scrollTop
    }
  }
  const value = root.querySelector('#lv-value')
  if (value) value.oninput = ()=>f.values[f.page] = value.value
  root.onkeydown = event=>{
    if (event.key!=='Escape'||event.isComposing||event.keyCode===229) return
    const close = root.querySelector('[data-edit]') ||
      (state.ux && state.alternate && root.querySelector('[data-alternate]')) || root.querySelector('[data-back]')
    if (close) {
      event.preventDefault()
      close.click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button || button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('sample' in d) {
      state.step = 1
      state.alternate = false
      f.hint = 0
      show('[data-back]')
    } else if ('back' in d || 'edit' in d) {
      state.step = 0
      f.preview = state.alternate = false
      show('#lv-brief')
    } else if ('hint' in d) {
      f.hint = Number(d.hint)
      show('[data-hint="'+d.hint+'"]')
    } else if ('include' in d) {
      f.include[d.include] = !f.include[d.include]
      show('[data-include="'+d.include+'"]')
    } else if ('fail' in d) {
      f.fail = !f.fail
      show('[data-fail]')
    } else if ('page' in d) {
      f.page = Number(d.page)
      show('[data-page="'+d.page+'"]')
    } else if (!f.draft.trim() && !state.step) {
      f.invalid = true
      show('#lv-brief')
    } else if ('alternate' in d) {
      state.alternate = !state.alternate
      show('[data-alternate]')
    } else if ('create' in d && !state.step) {
      state.alternate = false
      f.failed = !!f.fail
      f.fail = false
      f.preview = !f.failed
      f.page = 0
      show(f.failed?'#lv-brief':'.lv-center h2')
    }
  }
}
