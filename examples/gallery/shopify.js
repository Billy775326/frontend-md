const stonewareTitle = 'Handmade stoneware breakfast set with linen napkins'

function stonewareShop(state,labels) {
  const {ux,flow:f,step,alternate} = state
  f.title ??= stonewareTitle
  const studio = step&&!(ux&&f.compare)
  const phone = ux&&alternate
  return `<section class="work sy-store">
    <header class="brandbar"><strong>shopify</strong><span>Stoneware / Online store</span><button data-view="info">Store settings</button></header>
    <div class="sy-main">
      <div class="sy-intro">
        <div><h2>Storefront themes</h2><p class="sy-live">Live · Canvas</p></div>
        <div class="sy-choice">
          <strong>Studio</strong>
          <span>${step?'Unpublished draft':f.saved?'Draft saved':'Theme library'}</span>
          <button data-trial>${step?'Leave preview':f.failed?'Retry Studio':'Try Studio'}</button>
          ${step?'<button data-edit aria-haspopup="dialog">Edit draft</button>':
            `<label><input type="checkbox" data-fail ${f.fail?'checked':''}> Simulate install failure</label>`}
        </div>
      </div>
      ${f.failed?'<p class="sy-error" role="alert">Studio could not install. Your draft is intact. Canvas is still live.</p>':''}
      <section class="sy-stage" aria-label="Storefront preview">
        <div class="sy-toolbar">
          <div><strong>${studio?'Studio preview':'Canvas storefront'}</strong><p>${studio?'Only you can see this draft.':'Customers see this theme.'}</p></div>
          ${ux?`<div class="sy-tools">
            ${step?`<button data-compare aria-pressed="${!!f.compare}">${f.compare?'Back to Studio':'Compare with live'}</button>`:''}
            <button data-alternate aria-pressed="${phone}">${phone?labels.undo:labels.action}</button>
          </div>`:''}
        </div>
        ${ux?`<div class="decision-note" role="status">
          <span>${phone?'Phone · 320 px target':'Responsive'}</span>
          <span class="sy-measure"></span>
        </div>`:''}
        <div class="sy-preview ${phone?'sy-phone':''} ${studio?'sy-studio':''}">
          <div class="sy-mast">Stoneware <span>Collection 04</span></div>
          <article class="sy-product">
            <div class="sy-photo" role="img" aria-label="Glazed breakfast set with striped linen napkins"></div>
            <div class="sy-detail">
              <h3></h3>
              <strong>$79</strong>
              <p>Speckled glaze · Made in small batches</p>
              <button data-product aria-expanded="${!!f.details}">${f.details?'Hide contents':'What’s included'}</button>
              ${f.details?'<p>One mug, two bowls, a plate and a pair of linen napkins.</p>':''}
            </div>
          </article>
        </div>
      </section>
    </div>
    <dialog aria-labelledby="sy-heading">
      <h3 id="sy-heading">Studio draft</h3>
      <p>Only the sample preview changes. Canvas stays live.</p>
      <label for="sy-title">Product title</label>
      <textarea id="sy-title" rows="4" maxlength="160" aria-describedby="sy-error" autofocus></textarea>
      <p id="sy-error" role="alert"></p>
      <div class="sy-tools"><button data-close>Cancel</button><button data-save>Save draft</button></div>
    </dialog>
  </section>`
}

function bindStonewareShop(scene,state,draw) {
  const root = scene.querySelector('.sy-store')
  const f = state.flow
  const dialog = root.querySelector('dialog')
  const input = dialog.querySelector('textarea')
  const title = root.querySelector('.sy-detail h3')
  const preview = root.querySelector('.sy-preview')
  const readout = root.querySelector('.sy-measure')
  title.textContent = preview.classList.contains('sy-studio')?f.title:stonewareTitle
  function measure() {
    if (!readout) return
    const lines = Math.round(title.getBoundingClientRect().height/parseFloat(getComputedStyle(title).lineHeight))
    readout.textContent = `${preview.clientWidth} px shown · ${lines} title ${lines===1?'line':'lines'}`
  }
  measure()
  const observer = new ResizeObserver(measure)
  observer.observe(preview)
  observer.observe(title)
  function refresh(selector) {
    if (dialog.open) dialog.close()
    draw()
    const target = scene.querySelector(selector)
    target.focus({preventScroll:true})
    if (target.getBoundingClientRect().top<86||target.getBoundingClientRect().bottom>innerHeight)
      target.scrollIntoView({block:'center'})
  }
  root.oninput = event=>{
    event.stopPropagation()
    if (event.target===input&&input.value.trim()) {
      input.removeAttribute('aria-invalid')
      dialog.querySelector('[role=alert]').textContent = ''
    }
  }
  root.onchange = event=>{
    event.stopPropagation()
    if (event.target.hasAttribute('data-fail')) f.fail = event.target.checked
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if ('trial' in d) {
      f.compare = false
      f.failed = !state.step&&!!f.fail
      f.fail = false
      if (!f.failed) state.step = 1-state.step
      return refresh('[data-trial]')
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('compare' in d) {
      f.compare = !f.compare
      return refresh('[data-compare]')
    }
    if ('product' in d) {
      f.details = !f.details
      return refresh('[data-product]')
    }
    if ('edit' in d) {
      button.focus({preventScroll:true})
      input.value = f.title
      input.removeAttribute('aria-invalid')
      dialog.querySelector('[role=alert]').textContent = ''
      return dialog.showModal()
    }
    if ('close' in d) return dialog.close()
    if ('save' in d) {
      if (!input.value.trim()) {
        input.setAttribute('aria-invalid','true')
        dialog.querySelector('[role=alert]').textContent = 'Enter a product title to save the draft.'
        return input.focus()
      }
      f.title = input.value.trim()
      f.saved = true
      f.compare = false
      refresh('[data-edit]')
    }
  }
  return ()=>observer.disconnect()
}
