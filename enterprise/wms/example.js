apps.set('wms', {
  title: 'Pick order 084', area: 'Outbound · Wave 06', role: 'Picker · Lane A',
  zh: '库位扫描与短拣', task: '先试错库位，再输入 A-12。实际只有 6 件，登记缺口后确认下一位拣货员还要拣多少。',
  initial: () => ({step:'scan', bin:'', qty:''}),
  focus: s => s.step === 'count' ? '[name=qty]' : null,
  project(s) {
    return whole(s.qty) && +s.qty < 8 ? note(`${8-s.qty} EA to reallocate. Only ${+s.qty} EA will count as picked at A-12.`) : ''
  },
  view(s, ux) {
    const ticket = '<div class="row"><b>KT-31　 /　 Seal kit</b><b>8 EA</b></div>'
    if (s.step === 'done') return ticket + `<div class="receipt"><h2>${s.qty} picked · ${8-s.qty} outstanding</h2>
      ${+s.qty < 8 ? 'Short pick SP-18 · Bin depleted · Reallocation requested. Do not mark shipment complete.' : 'Pick confirmed at A-12. Packing pending.'}</div>`
    if (s.step === 'scan') return ticket + `<div class="panel"><small>Go to bin</small><div class="bin">A-12</div></div>
      ${field('bin','Scan or type bin code',s.bin,'text')}
      ${ux ? note('Verify the shelf label first. A scan checks location only. Quantity follows.') : ''}
      ${submit('Verify location')}`
    const qty = +s.qty
    const review = s.step === 'short'
    return ticket + `<div class="panel"><b>✓ A-12　 /　 Location verified</b></div>
      ${review ? `<h2>Short pick · Bin depleted</h2><p>${qty} picked of 8 requested.</p>` : field('qty','Units picked · EA',s.qty)}
      ${ux ? `<output>${this.project(s)}</output>` : ''}
      ${ux && !review ? `<div class="actions">${action('none','Empty bin')}${action('all','All 8 found')}</div>` : ''}
      <div class="actions">${action('back',review ? 'Recount' : 'Rescan')}${submit(review ? 'Confirm short pick' : 'Check count')}</div>`
  },
  act(s,id) {
    if (id === 'none' || id === 'all') { s.qty = id === 'none' ? '0' : '8'; return }
    if (id === 'back') {
      if (s.step === 'short') s.step = 'count'
      else { s.step = 'scan'; s.bin = ''; s.qty = '' }
    } else if (s.step === 'scan') {
      if (s.bin.trim().toUpperCase() !== 'A-12') return fail('bin','Wrong location. Scan A-12. No units recorded.')
      s.step = 'count'
    } else if (s.step === 'count') {
      if (!whole(s.qty) || +s.qty > 8) return fail('qty','Enter 0 to 8 whole units. Location A-12 is still verified.')
      s.qty = String(+s.qty)
      s.step = +s.qty < 8 ? 'short' : 'done'
    } else if (s.step === 'short') s.step = 'done'
  }
})
