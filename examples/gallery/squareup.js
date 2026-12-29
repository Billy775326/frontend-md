function cafeReceipt(step) {
  const coffee = step+1
  return {
    id:'SC-018',
    count:coffee+1,
    lines:[['Coffee',coffee,400],['Bun',1,300]],
    total:coffee*400+300,
  }
}

function cafeCash(cents) {
  return '$'+(cents/100).toFixed(2)
}

function cafePaper(receipt) {
  return `<div class="sq-paper">
    <h3>Studio Café</h3>
    <p>${receipt.id} · Takeaway</p>
    <div class="sq-lines">${receipt.lines.map(([name,qty,unit])=>`<div><span>${qty} × ${name} @ ${cafeCash(unit)}</span><strong>${cafeCash(qty*unit)}</strong></div>`).join('')}</div>
    <div class="sq-due"><span>Total</span><strong>${cafeCash(receipt.total)}</strong></div>
    <p>${receipt.count} items · ${receipt.lines.length} lines · USD</p>
  </div>`
}

function cafeRegister(state,labels) {
  const {ux,alternate,step,flow:f} = state
  const bill = cafeReceipt(step)
  const preview = ux&&alternate
  const cups = [76,213].slice(0,step+1).map(x=>`<g transform="translate(${x} 86)">
    <ellipse cx="12" cy="14" rx="64" ry="64" fill="#59270b" opacity=".2"/>
    <circle r="63" fill="#faf1da"/><circle r="56" fill="#dfcfb0"/>
    <rect x="36" y="-9" width="25" height="18" rx="8" fill="#fffef9"/>
    <circle r="44" fill="white"/><circle r="38" fill="#67330d"/><circle r="34" fill="#bc763c"/>
    <path d="M-19 -15Q-8 -26 0 -9Q10 -27 21 -15C35 0 4 14 0 23C-4 14 -31 1 -19 -15" fill="#fff3cf"/>
    <path d="M-17 -6Q0 14 18 -6M-13 -12Q0 1 13 -12" stroke="#bc763c" stroke-width="2" fill="none"/>
  </g>`).join('')
  return `<section class="work sq-register">
    <div class="brandbar"><strong>Square</strong><button data-view="info">Order details</button></div>
    <div class="sq-body">
      <div class="sq-heading"><div><span>Register · Takeaway</span><h2>Studio Café</h2></div>
        ${ux?`<button data-alternate aria-expanded="${preview}" aria-controls="sq-copy">${preview?labels.undo:labels.action}</button>`:''}
      </div>
      <section class="sq-layout">
        <div class="sq-display">
          ${preview?`<div id="sq-copy" role="status"><span>Customer copy · Preview</span>${cafePaper(bill)}</div>`:
            `<svg viewBox="0 0 454 330" role="img" aria-label="${step?'Two coffees':'One coffee'} and a bun on the café counter">
              <rect width="454" height="330" fill="#cae1ff"/>
              <path d="M0 258L454 100V330H0Z" fill="#006aff"/>
              <path d="M5 312L264 210M80 340L285 259" stroke="white" stroke-width="3" opacity=".6"/>
              <g transform="translate(339 209) rotate(-18)">
                <circle cx="8" cy="15" r="106" fill="#00387f" opacity=".28"/>
                <circle r="106" fill="#fffef8"/><circle r="89" fill="#ece1c8"/>
                <circle r="74" fill="#a94c19"/><circle cy="-4" r="71" fill="#e39942"/>
                <path d="M4 -65C-83 -40 -59 52 -3 52C57 52 64 -35 9 -40C-41 -44 -42 28 -1 28C28 28 32 -16 2 -16Q-16 -13 -3 5" stroke="#ad501b" stroke-width="11" fill="none" stroke-linecap="round"/>
                <path d="M-62 -11Q-12 -56 54 -23M-58 28Q0 -15 55 12M-36 52Q0 25 44 36" fill="none" stroke="#fff6dc" stroke-width="6" stroke-linecap="round"/>
              </g>${cups}
            </svg><div id="sq-copy" hidden></div>`}
        </div>
        <section class="sq-cart">
          <h3>Order ${bill.id}</h3>
          <div class="sq-lines">${bill.lines.map(([name,qty,unit])=>`<div><span>${name} × ${qty}</span><strong>${cafeCash(qty*unit)}</strong></div>`).join('')}</div>
          <button data-adjust>${step?'Remove extra coffee':'Add one coffee'}</button>
          <div class="sq-due"><span>Total · USD</span><strong>${cafeCash(bill.total)}</strong></div>
          <div class="decision-note" role="status">${ux?`${bill.count} to serve · ${bill.lines.length} receipt lines`:''}</div>
          ${f.result?`<p class="sq-message" role="status">${f.result} · ${bill.id}</p>`:''}
          ${!ux||preview?`<div class="sq-handoff">
            ${f.failed?`<p role="alert">Paper jam · ${bill.id} was not printed. Clear the tray and reprint.</p>`:''}
            <button data-print class="sq-primary">${f.failed?'Reprint receipt':'Print receipt'}</button>
            <button data-digital>Digital copy</button>
            <label><input type="checkbox" ${f.jam?'checked':''}>Jam next print</label>
          </div>`:''}
          <p>Local sample · No charge, printer or email service.</p>
        </section>
      </section>
    </div>
    <dialog aria-labelledby="sq-result"><h4 id="sq-result"></h4><div class="sq-issued"></div>
      <button data-close autofocus>Close copy</button>
    </dialog>
  </section>`
}

function bindCafeRegister(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.sq-register')
  const dialog = root.querySelector('dialog')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    if (rect.top<96||rect.bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  root.onkeydown = event=>{
    if (!dialog.open&&event.key==='Escape'&&state.ux&&state.alternate) {
      event.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onchange = event=>{
    event.stopPropagation()
    f.jam = event.target.checked
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      f.keepRegister = !state.alternate
      return render('[data-alternate]')
    }
    if ('adjust' in d) {
      state.step = 1-state.step
      if (state.ux&&!f.keepRegister) state.alternate = true
      f.failed = false
      f.result = ''
      return render('[data-adjust]')
    }
    if ('close' in d) return dialog.close()
    if ('print' in d||'digital' in d) {
      const print = 'print' in d
      if (print&&f.jam) {
        f.jam = false
        f.failed = true
        f.result = ''
        return render('[data-print]')
      }
      f.result = print?(f.failed?'Reprinted':'Printed'):'Digital copy prepared'
      f.failed = false
      const bill = cafeReceipt(state.step)
      render(print?'[data-print]':'[data-digital]')
      const copy = scene.querySelector('.sq-register dialog')
      copy.querySelector('h4').textContent = f.result+' · '+bill.id
      copy.querySelector('.sq-issued').innerHTML = cafePaper(bill)
      copy.showModal()
    }
  }
}
