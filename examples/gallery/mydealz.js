function marketOffer(state,labels) {
  const {flow:f,ux,alternate,step} = state
  if (ux) f.offerLabels = labels
  const expired = Boolean(step)
  const votes = 482+Math.abs(f.vote||0)
  const score = 356+(f.vote||0)
  const stock = f.sold?'Sold out':'In stock'
  const status = expired?'Offer ended':f.sold?'Temporarily sold out':'Active offer'
  const reasons = expired?'Code unavailable. This price is historical.':f.sold?'The code is still active. Check back for stock.':'Members only · While supplies last'
  const vote = (dir,label,arrow)=>`<button data-vote="${dir}" aria-pressed="${f.vote===dir}" aria-label="Vote ${label}" ${expired?'disabled':''}>${arrow}</button>`
  return `<section class="work mz-feed">
    <header class="brandbar"><strong>mydealz</strong><span>Deals / Technology</span><button data-view="info">Offer terms</button></header>
    <div class="mz-page">
      <main>
        <article class="mz-box">
          <div class="mz-flex mz-top">
            <div class="mz-heat" role="group" aria-label="Community temperature">
              ${vote(-1,'cold','↓')}<strong>${score}°</strong>${vote(1,'hot','↑')}
            </div>
            <span>${votes} votes</span>
            <span class="mz-time">Posted at 09:10</span>
          </div>
          <div class="mz-deal">
            <div class="mz-monitor" role="img" aria-label="Studio Mini portable monitor with a folding stand"><div></div></div>
            <div>
              <p>Pixel Market · Shared by Billy</p>
              <h2>Studio Mini 15.6″ portable screen</h2>
              <div class="mz-price ${expired?'mz-past':''}"><strong>$80</strong><s>$100</s><span>−20%</span>${expired?'Past price':''}</div>
              <p>Full HD · USB-C · Folding stand included</p>
            </div>
          </div>
          <div class="mz-availability ${expired||f.sold?'mz-unavailable':''}" tabindex="-1" role="status">
            <strong>${status}</strong><p>${reasons}</p>
          </div>
          ${ux?`<div class="decision-note">
            ${expired?`<strong>Voting closed at ${score}°</strong><p>${votes} votes reflect the old price. Comments and terms remain available.</p>`:''}
            <button data-alternate aria-expanded="${alternate}">${alternate?labels.undo:labels.action}</button>
            ${alternate?`<dl>
              <div><dt>Pixel Market</dt><dd>Membership required</dd></div>
              <div><dt>Inventory</dt><dd>${stock}</dd></div>
              <div><dt>Member code</dt><dd>${expired?'Expired':'Active'}</dd></div>
            </dl>`:''}
          </div>`:''}
          <div class="mz-flex mz-foot">
            <button data-save aria-pressed="${!!f.saved}">${f.saved?'Saved':'Save deal'}</button>
            <button data-discuss aria-expanded="${!!f.discuss}">${f.discuss?'Hide replies':'2 replies'}</button>
            ${expired||f.sold?'':'<button class="mz-primary" data-code aria-haspopup="dialog">Get code</button>'}
          </div>
        </article>
        <section class="mz-box mz-thread">
          <h3>Community discussion</h3>
          <div class="mz-post"><span>B</span><div><strong>Billy · 09:12</strong><p>The member price includes the stand. Check your laptop’s display output before ordering.</p></div></div>
          ${f.discuss?`<div class="mz-post"><span>J</span><div><strong>Jo · 09:19</strong><p>I had to sign in to see the discount.</p></div></div>
          <div class="mz-post"><span>K</span><div><strong>Kai · 09:32</strong><p>The stand folds flat for travel.</p></div></div>`:''}
        </section>
      </main>
      <aside>
        <section class="mz-box">
          <h3>Offer details</h3>
          <dl>
            <div><dt>Merchant</dt><dd>Pixel Market</dd></div>
            <div><dt>Members</dt><dd>One per account</dd></div>
            <div><dt>Stock</dt><dd>${stock}</dd></div>
            <div><dt>Code</dt><dd>${expired?'Expired':'Active'}</dd></div>
          </dl>
        </section>
        <section class="mz-box mz-sim">
          <h3>Simulate an update</h3>
          <p>Local example · No store connection</p>
          <button data-expire>${expired?'View active offer':'Expire offer'}</button>
          <button data-stock>${f.sold?'Restock item':'Sell out item'}</button>
        </section>
      </aside>
    </div>
    <dialog aria-labelledby="mz-title">
    </dialog>
  </section>`
}

function bindMarketOffer(scene,state,draw) {
  const f = state.flow
  const root = scene.querySelector('.mz-feed')
  const dialog = root.querySelector('dialog')
  // Keep a live region mounted while an offer changes under the reader.
  const live = root.querySelector('.mz-availability')
  dialog.onclose = ()=>{ if (!dialog.open) dialog.replaceChildren() }
  function refresh(selector,announce=false) {
    if (dialog.open) dialog.close()
    if (announce) {
      const next = document.createElement('template')
      next.innerHTML = marketOffer(state,f.offerLabels)
      const status = next.content.querySelector('.mz-availability')
      live.className = status.className
      live.innerHTML = status.innerHTML
      for (const part of ['.mz-top','.mz-deal','.decision-note','.mz-foot','aside']) {
        root.querySelector(part)?.replaceWith(next.content.querySelector(part))
      }
    } else draw()
    const target = scene.querySelector(announce&&state.ux?'.mz-availability':selector)
    target.focus({preventScroll:true})
    const area = target.closest('.decision-note')||target
    if (area.getBoundingClientRect().top<80||area.getBoundingClientRect().bottom>innerHeight)
      area.scrollIntoView({block:'center'})
  }
  root.oninput = event=>event.stopPropagation()
  root.onchange = event=>{
    event.stopPropagation()
    if (event.target.hasAttribute('data-member')&&event.target.checked)
      dialog.querySelector('[role=alert]').textContent = ''
  }
  root.onkeydown = e=>{
    if (e.key==='Escape'&&!dialog.open&&state.ux&&state.alternate) {
      e.preventDefault()
      root.querySelector('[data-alternate]').click()
    }
  }
  root.onclick = event=>{
    const button = event.target.closest('button')
    if (!button||button.hasAttribute('data-view')) return
    event.stopPropagation()
    const d = button.dataset
    if (d.vote&&!state.step) {
      const vote = Number(d.vote)
      f.vote = f.vote===vote?0:vote
      return refresh(`[data-vote="${vote}"]`)
    }
    if ('alternate' in d) {
      state.alternate = !state.alternate
      return refresh('[data-alternate]')
    }
    if ('save' in d||'discuss' in d) {
      const save = 'save' in d
      if (save) f.saved = !f.saved
      else f.discuss = !f.discuss
      return refresh(save?'[data-save]':'[data-discuss]')
    }
    if ('expire' in d) {
      state.step = 1-state.step
      return refresh('[data-expire]',true)
    }
    if ('stock' in d) {
      f.sold = !f.sold
      return refresh('[data-stock]',true)
    }
    if ('code' in d&&!state.step&&!f.sold) {
      button.focus({preventScroll:true})
      dialog.innerHTML = `
      <h3 id="mz-title">Studio Mini · $80</h3>
      <p>Pixel Market · Member code</p>
      <label><input type="checkbox" data-member> Signed in as a member</label>
      <label><input type="checkbox" data-late> Simulate expiry at confirmation</label>
      <p role="alert"></p>
      <div class="mz-flex"><button data-close>Cancel</button><button class="mz-primary" data-confirm>Reveal code</button></div>
      `
      dialog.showModal()
    }
    if ('close' in d) return dialog.close()
    if ('confirm' in d) {
      const member = dialog.querySelector('[data-member]')
      if (!member.checked) {
        dialog.querySelector('[role=alert]').textContent = 'Sign in as a member to continue.'
        return member.focus()
      }
      if (dialog.querySelector('[data-late]').checked) state.step = 1
      if (state.step||f.sold) return refresh('.mz-availability',true)
      dialog.innerHTML = `<h3 id="mz-title">Pixel Market · Member code</h3><strong>MINI20</strong>
        <p>Sample only · No purchase made</p><button data-close>Done</button>`
      dialog.querySelector('button').focus()
    }
  }
}
