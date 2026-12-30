journey('apple', {
  title: 'Choose storage',
  action: '512 GB',
  outcome: '512 GB selected',
  why: 'Compare storage without repeating shared finishes and screen specifications. Keep the chosen capacity next to its relative size.',
  zh: '仅对比存储容量，屏幕和银色外观合并为共同项，选择变化时更新高亮。',
  extra: 'Compare storage',
  undo: 'Close storage comparison',
  expected: 'Twice the space',
  journey:
    'Choose 512 GB, inspect the finish, open the review and return to the gallery. Verify the storage and finish together.',
  journeyZh: '选择 512 GB，查看银色外观，进入配置复核后返回展台。确认容量、外观仍是原选择。',
  act(f, ux, event, key) {
    if (key === 'review') {
      f.review = true
      return 'summary'
    }
    if (key === 'back') {
      f.review = false
      return 'review'
    }
    if (key === 'angle') f.reverse = !f.reverse
    if (key === '256' || key === '512') {
      if ((f.storage || 256) !== Number(key)) delete f.lookup
      f.storage = Number(key)
    }
    if (key.startsWith('sample-')) f.sample = Number(key.slice(7))
    if (key === 'pickup') {
      // Both the interrupted lookup and the subsequent stock response are local fixtures.
      f.lookup = f.lookup ? 'checked' : 'failed'
      if (f.lookup === 'checked') return 'availability'
    }
    return key
  },
  key(f, ux, event) {
    if (event.key === 'Escape' && f.review) return this.act(f, ux, event, 'back')
  },
  render(f, ux, extra, info) {
    const size = f.storage || 256
    const price = n=>n===256?'$1,299':'$1,499'
    const presets = [['Photos',180],['Video',320],['Archive',560]]
    const sample = f.sample ?? 1
    const [name,files] = presets[sample]
    const used = files+32
    const balance = n=>Math.abs(n-used)+' GB '+(n>=used?'free':'short')
    const choice = size+' GB selected'
    const summary = size+' GB · Silver'
    const compare = ux && state.alternate
    const space = `<p class="studio-budget">${name} · ${files} GB + 32 GB system estimate · <strong>${balance(size)}</strong></p>`
    const review = `<h3 tabindex="-1" data-intent="summary">Your Studio</h3>
      <p>${choice} · Silver aluminum · Standard display</p>
      <p>${price(size)} · Configuration review only. No order placed.</p>
      ${ux?`${space}<div class="studio-pickup">
        <strong>Riverside pickup</strong>
        ${f.lookup==='checked'?`<p role="status" tabindex="-1" data-intent="availability">${size===512?
          '512 GB unavailable today. Keep this configuration for delivery or return to change storage.':
          '256 GB available today at Riverside. No reservation made.'}</p>`:
          `${f.lookup==='failed'?'<p role="alert">Could not check stock. Availability is unknown. Your selection is saved on this page.</p>':''}
           ${intent('pickup',f.lookup?'Retry pickup check':'Check pickup availability')}`}
      </div>`:''}`
    const tiers = [256,512].map(n=>`<div class="studio-tier">
      ${intent(String(n),n+' GB','','aria-pressed="'+(size===n)+'" aria-describedby="studio-cost-'+n+'"')}
      <span id="studio-cost-${n}">${price(n)}</span>
    </div>`).join('')
    const comparison = `<section class="studio-compare" aria-label="Storage comparison">
      <h3>What fits on your Studio?</h3>
      <p>Choose a sample library. Allow 32 GB for system files.</p>
      <div class="studio-presets" role="group" aria-label="Sample library">
        ${presets.map(([title,gb],i)=>intent('sample-'+i,title+' · '+gb+' GB','','aria-pressed="'+(sample===i)+'"')).join('')}
      </div>
      <div class="studio-deltas" role="status">${[256,512].map(n=>`<div class="studio-delta" data-selected="${n===size}">
        <b>${n} GB${n===size?' · Selected':''}</b>
        <span>${n===256?'Base model':'Twice the space · +$200'}</span>
        <div class="studio-track" aria-hidden="true"><i style="width:${Math.min(100,used/n*100)}%"></i></div>
        <strong>${balance(n)}</strong>
      </div>`).join('')}</div>
      <p>${used>512?'Neither tier fits this sample. ':''}Same display and silver finish.</p>
    </section>`
    return `<div class="store studio-shop">
      <div class="imprint"><strong>Store</strong><span>Studio　 /　 Gallery</span>${info}</div>
      <div class="local-bar"><strong>Studio</strong>
        ${ux?`<span aria-live="polite">${summary} · ${price(size)}</span>`:''}
        ${f.review?intent('back','Return to gallery'):intent('review','Review configuration')}
      </div>
      <div class="showroom">
        <div class="caption">STUDIO　 /　 SILVER</div>
        <h2>Choose storage</h2>
        <p>One display. Two capacities.</p>
        ${studioDevice(f.reverse)}
        ${intent('angle',f.reverse?'View display':'View silver finish','angle')}
      </div>
      <div class="configuration">
        ${f.review?review:`<div class="capacities" role="group" aria-label="Storage">${tiers}</div>
          <p role="status">${choice} · Silver</p>
          ${ux?space+extra.replace('data-alternate','data-alternate aria-expanded="'+compare+'"'):'<small>Silver aluminum and the same display in both configurations.</small>'}
          ${compare?comparison:''}`}
      </div>
    </div>`
  },
})

// Original illustration of a fictional desktop display and its aluminum back.
function studioDevice(reverse) {
  return `<svg class="device" viewBox="0 0 760 408" role="img" aria-label="${reverse ? 'Silver rear enclosure' : 'Studio display with violet and orange folds'}">
  <defs>
    <linearGradient id="metal"><stop stop-color="#838488"/><stop offset=".16" stop-color="#ebebec"/><stop offset=".52" stop-color="#bdbec1"/><stop offset=".96" stop-color="#eee"/><stop offset="1" stop-color="#767679"/></linearGradient>
    <linearGradient id="foot" x2="0" y2="1"><stop stop-color="#37383e"/><stop offset=".6" stop-color="#aaa"/><stop offset="1" stop-color="#f4f4f6"/></linearGradient>
    <linearGradient id="silk" x1="0" y1="1" x2="1" y2=".2"><stop stop-color="#060329"/><stop offset=".32" stop-color="#210872"/><stop offset=".58" stop-color="#6746ea"/><stop offset=".76" stop-color="#ffa7cd"/><stop offset=".91" stop-color="#ff661c"/><stop offset="1" stop-color="#390535"/></linearGradient>
    <radialGradient id="glow"><stop stop-color="#ebf0ff" stop-opacity=".33"/><stop offset="1" stop-color="#999" stop-opacity="0"/></radialGradient>
    <clipPath id="panel"><rect x="121" y="23" width="518" height="289" rx="4"/></clipPath>
  </defs>
  <ellipse cx="380" cy="390" rx="322" ry="15" fill="url(#glow)"/>
  <path d="M329 300h102l8 76 43 9v5H278v-5l43-9z" fill="url(#foot)"/>
  <rect x="278" y="385" width="204" height="6" rx="3" fill="url(#metal)"/>
  <rect x="109" y="11" width="542" height="313" rx="14" stroke="url(#metal)" stroke-width="4" fill="${reverse ? 'url(#metal)' : '#101013'}"/>
  ${
    reverse
      ? '<rect x="322" y="178" width="116" height="146" rx="7" fill="url(#foot)"/><path d="M330 303h100l8 73H322z" fill="url(#metal)"/><path d="M522 288h76" stroke="#626367" stroke-width="4" stroke-dasharray="14 6"/>'
      : `<g clip-path="url(#panel)"><rect width="760" height="340" fill="url(#silk)"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => '<path transform="translate(' + i * 57 + ' ' + -i * 16 + ')" d="M-70 335Q210 -67 321 187T706 22V510H-70Z" fill="url(#silk)" stroke="#ffe7df" stroke-opacity=".3"/>').join('')}
  </g>`
  }
  </svg>`
}
