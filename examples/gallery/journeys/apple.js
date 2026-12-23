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
    else f.storage = Number(key)
    return key
  },
  key(f, ux, event) {
    if (event.key === 'Escape' && f.review) return this.act(f, ux, event, 'back')
  },
  render(f, ux, extra, info) {
    const size = f.storage || 256
    const choice = size + ' GB selected'
    const summary = size + ' GB · Silver'
    return `<div class="store">
      <div class="imprint"><strong>Store</strong><span>Studio　 /　 Gallery</span>${info}</div>
      <div class="local-bar"><strong>Studio</strong>
        ${ux ? '<span aria-live="polite">' + summary + '</span>' : ''}
        ${f.review ? intent('back', 'Return to gallery') : intent('review', 'Review configuration')}
      </div>
      <div class="showroom">
        <div class="caption">STUDIO　 /　 SILVER</div>
        <h2>Choose storage</h2>
        <p>One display. Two capacities.</p>
        ${studioDevice(f.reverse)}
        ${intent('angle', f.reverse ? 'View display' : 'View silver finish', 'angle')}
      </div>
      <div class="configuration">
      ${
        f.review
          ? `<h3 tabindex="-1" data-intent="summary">Your Studio</h3><p>${choice} · Silver aluminum · Standard display</p>
        <small>Configuration review only. No order placed.</small>`
          : `<div class="capacities">${[256, 512].map((n) => intent(String(n), n + ' GB', '', 'aria-pressed="' + (size === n) + '"')).join('')}</div>
        <p role="status">${choice} · Silver</p>
        ${ux ? extra : '<small>Silver aluminum and the same display in both configurations.</small>'}
        ${ux && state.alternate ? '<div class="differences"><span>256 GB · Base</span><span>512 GB · Twice the space</span></div><small>Same display and silver finish</small>' : ''}`
      }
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
