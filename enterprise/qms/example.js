apps.set('qms', {
  title: 'Check shaft diameter', area: 'Incoming inspection · Lot S-41', role: 'Quality inspector',
  zh: '来料抽检与隔离', task: '分别试测 10.05 和 10.08 毫米。核对超差量，登记结果，判断批次能否放行。',
  initial: () => ({reading:'10.08', step:'measure'}),
  view(s,ux) {
    const value = Number(s.reading)
    const outside = value < 9.95 || value > 10.05
    const result = outside ? 'Hold for review' : 'Sample passed'
    const readings = ledger(['Sample','Diameter · mm','Result'],[['01','10.01','In range'],['02','9.97','In range'],
      ...(s.step === 'measure' ? [] : [['03',value.toFixed(2),outside ? 'Outside limit' : 'In range']])])
    if (s.step === 'filed') return `<div class="receipt"><h2>QI-09 · ${result}</h2>Lot S-41 · Sample 03 · ${value.toFixed(2)} mm. Release requires a separate disposition.</div>`
    if (s.step === 'measure') return `<h2>Gauge G-02 · Range 9.95–10.05 mm inclusive</h2>${readings}
      ${field('reading','Sample 03 · mm',s.reading,'decimal')}${submit('Check measurement')}`
    const pos = Math.min(100,Math.max(0,(value-9.9)*500))
    return `<div class="row"><h2>${result}</h2><b>9.95–10.05 mm inclusive</b></div>${readings}
      ${ux ? `<div class="panel"><b>${outside ? Math.abs(value - (value < 9.95 ? 9.95 : 10.05)).toFixed(2) + ' mm ' + (value < 9.95 ? 'below minimum' : 'above maximum') : 'All three samples meet the limits'}</b>
        <div class="scale" aria-hidden="true"><i style="left:${pos}%"></i></div><div class="row"><span>≤ 9.90</span><b>10.00 mm</b><span>≥ 10.10</span></div></div>` : ''}
      <div class="actions">${action('edit','Correct reading')}${submit('Record inspection')}</div>`
  },
  act(s,id) {
    if (id === 'edit') s.step = 'measure'
    else if (!/^\d{1,3}(\.\d{1,2})?$/.test(s.reading) || +s.reading <= 0) return fail('reading','Enter a positive diameter below 1,000 mm with up to two decimal places.')
    else s.step = s.step === 'measure' ? 'review' : 'filed'
  }
})
