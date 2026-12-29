// The full document and every crop share one immutable sample.
const mercuryScan = `<g id="my-document" fill="#242337" font-family="Arial, sans-serif" font-size="16">
  <rect width="440" height="498" fill="white"/>
  <path d="M30 61L48 25 68 61H55L48 47 42 61Z" fill="#474064"/>
  <text x="78" y="55" font-size="24" font-weight="600">North Studio</text>
  <text x="410" y="50" text-anchor="end" font-size="13" letter-spacing="2">INVOICE</text>
  <path d="M30 88H410M30 214H410M30 260H410M30 357H410" stroke="#d9d8e4"/>
  <g font-size="13" fill="#605e75"><text x="30" y="122">BILL TO</text><text x="295" y="122">REFERENCE</text>
    <text x="30" y="244">DESCRIPTION</text><text x="410" y="244" text-anchor="end">USD</text></g>
  <text x="30" y="150">Billy · Studio</text><text x="30" y="176">Creative services</text>
  <text x="295" y="160" font-size="26" font-family="monospace">B102</text>
  <text x="30" y="292">Art direction</text><text x="410" y="292" text-anchor="end">480.00</text>
  <text x="30" y="327">Print proofs</text><text x="410" y="327" text-anchor="end">160.00</text>
  <text x="30" y="397" font-size="21">Total</text>
  <text x="410" y="397" font-size="23" text-anchor="end">$640.00</text>
  <path d="M30 453H142" stroke="#474064" stroke-width="3"/><text x="30" y="477" font-size="13">North Studio · Sample invoice</text>
</g>`

const mercuryFailure = 'Correction failed. 8102 is unchanged. Your draft is here.'
const mercuryFields = [
  ['Vendor','North Studio',70,27,175,40],
  ['Total','$640.00',305,366,114,44],
  ['Reference','8102',286,130,90,42],
]

function invoiceEvidence(state,labels) {
  const {flow:f,step,alternate,ux} = state
  f.draft ??= 'B'
  const reference = step?'B102':'8102'
  const magnified = ux&&alternate
  const glyph = [295,135,16,32]
  const area = magnified?glyph:mercuryFields[f.field??2].slice(2)
  const crop = ([x,y,w,h])=>`<svg class="my-crop" viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">
      <clipPath id="my-clip-${x}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>
      <use href="#my-document" clip-path="url(#my-clip-${x})"/>
    </svg>`
  const line = ([label,value,...box],i)=>{
    const open = ux&&!magnified&&f.field===i
    const text = `<span>${label}</span><strong>${i===2?reference:value}</strong>`
    if (!ux) return `<div class="my-line">${text}</div>`
    return `<button data-source="${i}" aria-label="Show ${label.toLowerCase()} source" aria-expanded="${open}"
      aria-controls="my-source-${i}">${text}<span aria-hidden="true">${open?'−':'+'}</span></button>
      <div class="my-source" id="my-source-${i}" ${open?'':'hidden'}>
        <span>Scan 19 · ${i===2?'B102':value}</span>${crop(box)}
      </div>`
  }
  return `<section class="work my-invoice">
    <div class="brandbar">
      <strong>Mercury</strong><span>Studio　/　Invoices</span>
      <button data-view="info">Invoice notes</button>
    </div>
    <div class="my-body">
      <div class="my-head"><h2>Invoice review</h2><span>Accounts payable　/　Sample file</span></div>
      <div class="my-spread">
        <section class="my-paper">
          <div class="my-head"><h3>Original · Scan 19</h3><span>Read only</span></div>
          <svg class="my-sheet" viewBox="0 0 440 498" role="img" aria-label="Invoice B102 from North Studio. Art direction 480 USD, print proofs 160 USD. Total 640 USD.">
            ${mercuryScan}
            ${ux?`<rect x="${area[0]}" y="${area[1]}" width="${area[2]}" height="${area[3]}" rx="4" fill="#5266eb12" stroke="#5266eb" stroke-width="2"/>`:''}
          </svg>
        </section>
        <section class="my-fields">
          <div class="my-head"><h3>Extracted fields</h3><span>USD</span></div>
          ${mercuryFields.map(line).join('')}
          ${ux?`<button data-alternate aria-controls="my-proof" aria-expanded="${alternate}">${alternate?labels.undo:labels.action}</button>
            <div id="my-proof" ${alternate?'':'hidden'}>
              <div>Scan · B${crop(glyph)}</div>
              <div>Extracted · ${reference[0]}<svg viewBox="0 0 16 32" aria-hidden="true"><text x="0" y="25" font-family="monospace" font-size="26" fill="#242337">${reference[0]}</text></svg></div>
            </div>`:''}
          <div class="decision-note" role="status">
            <strong>${step?'Reference matched':'Check first character'}</strong>
            ${ux?`<p>${step?'8102 → B102 · Only the extracted reference changed.':'The scan begins with a letter. The extracted value begins with a digit.'}</p>`:''}
          </div>
          ${step?`<button data-undo>Undo correction</button>`:`<form novalidate>
            <label for="my-glyph">Replacement for 8</label>
            <div class="my-edit"><input id="my-glyph" autocomplete="off" spellcheck="false" aria-describedby="my-help my-error" aria-invalid="${!!f.invalid}">
              <span>102</span><button class="my-primary" type="submit">${f.failed?'Retry correction':'Correct reference'}</button>
            </div>
            <p id="my-help">Only the first character can change.</p>
            <p id="my-error" role="alert">${f.invalid?'Use the uppercase letter shown before 102.':f.failed?mercuryFailure:''}</p>
            <label class="my-fail"><input type="checkbox" ${f.failNext?'checked':''}>Fail next correction</label>
          </form>`}
        </section>
      </div>
    </div>
  </section>`
}

function bindInvoiceEvidence(scene,state,draw) {
  const {flow:f} = state
  const root = scene.querySelector('.my-invoice')
  const input = root.querySelector('#my-glyph')
  function render(selector) {
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    const rect = target.getBoundingClientRect()
    const detail = target.getAttribute('aria-expanded')==='true'?target.nextElementSibling:target
    if (rect.top<96||detail.getBoundingClientRect().bottom>innerHeight) target.scrollIntoView({block:'center'})
  }
  if (input) {
    input.value = f.draft
    input.oninput = event=>{
      event.stopPropagation()
      f.draft = input.value
      if (f.invalid) {
        f.invalid = false
        input.setAttribute('aria-invalid','false')
        root.querySelector('#my-error').textContent = f.failed?mercuryFailure:''
      }
    }
    root.querySelector('[type=checkbox]').onchange = event=>{
      event.stopPropagation()
      f.failNext = event.target.checked
    }
    root.querySelector('form').onsubmit = event=>{
      event.preventDefault()
      event.stopPropagation()
      f.invalid = f.draft!=='B'
      if (f.invalid) return render('#my-glyph')
      f.failed = f.failNext
      f.failNext = false
      if (f.failed) return render('.my-primary')
      state.step = 1
      render('[data-undo]')
    }
  }
  root.onkeydown = event=>{
    if (event.isComposing||event.key!=='Escape') return
    const open = root.querySelector('button[aria-expanded=true]')
    if (open) {
      event.preventDefault()
      open.click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('alternate' in d) {
      state.alternate = !state.alternate
      f.field = null
      return render('[data-alternate]')
    }
    if ('source' in d) {
      const index = Number(d.source)
      f.field = f.field===index?null:index
      state.alternate = false
      return render('[data-source="'+index+'"]')
    }
    if ('undo' in d) {
      state.step = 0
      render('#my-glyph')
    }
  }
}
