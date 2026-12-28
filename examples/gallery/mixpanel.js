const funnelWindows = [
  ['Last 7 days',[600,360,180],[120,108,96]],
  ['Previous 7 days',[480,240,120],[50,10,0]],
  ['Launch day',[24,0,0],[0,0,0]],
]
function onboardingFunnel(state,labels) {
  const {flow:f,ux,step} = state
  f.window ??= 0
  f.transition ??= 0
  const sample = funnelWindows[f.window]
  const cohort = step?'Returning':'New visitors'
  const counts = sample[step+1]
  const [visits,starts,finishes] = counts
  const open = ux&&state.alternate
  const rate = (n,d)=>d?Number((100*n/d).toFixed(1))+'%':'Unavailable'
  function losses() {
    const index = f.transition
    const base = counts[index]
    const lost = base-counts[index+1]
    return `<div class="mp-losses">
      <div role="group" aria-label="Inspect drop-off">
        ${['before start','before completion'].map((name,i)=>`<button data-loss="${i}" aria-pressed="${i===index}">
          <strong>${counts[i]-counts[i+1]} ${name}</strong>
          <span>${counts[i]?rate(counts[i]-counts[i+1],counts[i])+' of '+counts[i]:'No'} ${i?'starters':'visitors'}</span>
        </button>`).join('')}
      </div>
      <div class="mp-explain" role="status"><strong>${cohort} · ${sample[0]}</strong>
        <span>${base?`${lost} of ${base} ${index?'starters did not finish':'visitors did not start'} (${rate(lost,base)}).`:
          'No '+(index?'starters':'visitors')+' in this window. Drop-off is unavailable.'}</span>
      </div>
    </div>`
  }
  return `<section class="work mp-funnel">
    <div class="brandbar"><strong><svg width="28" height="26" viewBox="0 0 28 26" aria-hidden="true"><path fill="#7856ff" d="M0 1h7l7 11 7-11h7L17 18v7h-6v-7Z"/></svg>mixpanel</strong><button data-view="info">Funnel definition</button></div>
    <div class="mp-inner">
      <div class="mp-head"><small>Reports / Onboarding</small><h2>Conversion funnel</h2></div>
      <div class="mp-controls">
        <div role="group" aria-label="Cohort">${['New visitors','Returning'].map((name,i)=>`<button data-cohort="${i}" aria-pressed="${step===i}">${name}</button>`).join('')}</div>
        <div class="mp-picker">
          <button data-period aria-expanded="false" aria-controls="mp-options">${sample[0]}<svg width="16" height="12" aria-hidden="true"><path d="M2 3l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
          <div id="mp-options" role="group" aria-label="Reporting window" hidden>
            ${funnelWindows.map(([name],i)=>`<button data-window="${i}" aria-pressed="${i===f.window}">${name}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="mp-report" role="status">
        <div class="mp-result"><span>${cohort} · ${sample[0]}</span>
          <strong>${rate(finishes,visits)}</strong>
          <span>${visits?finishes+' / '+visits+' visitors completed':'No visitors in this window'}</span>
          ${ux?`<div class="decision-note">Completion among starters<br><b>${rate(finishes,starts)}</b> · ${starts?finishes+' of '+starts+' starters':'No starters'}</div>`:''}
        </div>
        <div class="mp-chart">${['Visited','Started','Completed'].map((name,i)=>`<div class="mp-stage">
          <div><span>${name}</span><b>${counts[i]}</b></div>
          <div class="mp-track"><i style="width:${visits?counts[i]/visits*100:0}%"></i></div>
          <span>${visits?rate(counts[i],visits)+' of visitors':'No visitor base'}</span>
        </div>`).join('')}</div>
      </div>
      ${ux?`<div class="mp-analysis">
        <div class="mp-intro"><h3>Where visitors leave</h3><button data-alternate aria-expanded="${open}">${open?labels.undo:labels.action}</button></div>
        ${open?losses():''}
      </div>`:''}
    </div>
  </section>`
}
function bindOnboardingFunnel(scene,state,draw) {
  const root = scene.querySelector('.mp-funnel')
  const picker = root.querySelector('.mp-picker')
  const trigger = picker.querySelector('[data-period]')
  const list = picker.querySelector('#mp-options')
  const options = [...list.querySelectorAll('button')]
  function update(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest'})
  }
  function toggle(open,restore=false) {
    list.hidden = !open
    trigger.setAttribute('aria-expanded',String(open))
    if (open) {
      options[state.flow.window].focus({preventScroll:true})
      list.scrollIntoView({block:'nearest'})
    } else if (restore) trigger.focus()
  }
  const outside = e=>{
    if (!list.hidden&&!picker.contains(e.target)) toggle(false)
  }
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
  root.onkeydown = e=>{
    if (e.isComposing) return
    if (e.key==='Escape') {
      if (!list.hidden) {
        e.preventDefault()
        toggle(false,true)
      } else if (state.ux&&state.alternate) {
        e.preventDefault()
        root.querySelector('[data-alternate]').click()
      }
      return
    }
    if (e.target===trigger&&['ArrowDown','ArrowUp'].includes(e.key)) {
      e.preventDefault()
      return toggle(true)
    }
    const i = options.indexOf(e.target)
    if (i<0) return
    if (e.key==='Tab'&&e.shiftKey&&i===0) {
      e.preventDefault()
      return toggle(false,true)
    }
    if (e.key==='Tab'&&!e.shiftKey&&i===options.length-1) return toggle(false,true)
    const next = {Home:0,End:options.length-1,ArrowUp:(i+options.length-1)%options.length,ArrowDown:(i+1)%options.length}[e.key]
    if (next===undefined) return
    e.preventDefault()
    options[next].focus()
  }
  root.onclick = e=>{
    const b = e.target.closest('button')
    if (!b||b.hasAttribute('data-view')) return
    e.stopPropagation()
    const d = b.dataset
    if ('period' in d) return toggle(list.hidden,true)
    if ('window' in d) {
      state.flow.window = Number(d.window)
      return update('[data-period]')
    }
    if ('cohort' in d) {
      state.step = Number(d.cohort)
      return update('[data-cohort="'+d.cohort+'"]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return update('[data-alternate]')
    }
    if ('loss' in d) {
      state.flow.transition = Number(d.loss)
      update('[data-loss="'+d.loss+'"]')
    }
  }
  return ()=>{
    document.removeEventListener('pointerdown',outside)
    document.removeEventListener('focusin',outside)
  }
}
