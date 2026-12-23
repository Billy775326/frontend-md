const delays = {
  May: {East: [4,8,3], West: [2,4], South: [3,6]},
  June: {East: [1,3], West: [5,4,3], South: [4,4]}
}
apps.set('bi', {
  title: 'Trace delivery delays', area: 'Analytics · Fulfilment', role: 'Regional analyst',
  zh: '指标下钻与返回', task: '切到六月，找出累计延迟天数最多的区域，下钻核对每笔贡献后返回。',
  initial: () => ({month:'May',region:''}),
  focus: (s,id) => id === 'back' ? '[data-act="' + s.last + '"]' : null,
  view(s,ux) {
    const groups = delays[s.month]
    const sum = values => values.reduce((a,b)=>a+b,0)
    const scope = `<h2>${s.month} 2026　 /　 Late orders</h2>`
    if (s.region) {
      const orders = groups[s.region]
      return `${scope}<div class="row"><b>${s.region} · ${orders.length} orders</b><div class="value">${sum(orders)} days</div></div>
        ${ledger(['Order','Region','Late days'],orders.map((d,i)=>['SO-'+s.month[0]+s.region[0]+(i+1),s.region,d]))}
        ${ux ? meter(sum(orders),sum(Object.values(groups).flat()),'Share of total late days') : ''}
        ${ux ? note(`${orders.join(' + ')} = ${sum(orders)} days out of ${sum(Object.values(groups).flat())} across all regions in ${s.month}.`) : ''}
        <div class="actions">${action('back','Back to regions','primary')}</div>`
    }
    return `<div class="row">${scope}<div class="actions">${Object.keys(delays).map(m=>`<button type="button" data-act="${m}" aria-pressed="${s.month === m}">${m}</button>`).join('')}</div></div>
      <div class="value">${sum(Object.values(groups).flat())} days</div>
      <p>Total late days · Select a region to inspect orders</p>
      ${Object.entries(groups).map(([name,values])=>`<button type="button" data-act="${name}" class="bar"><b>${name}${ux && s.last === name ? " ✓" : ""}</b>
        <span class="meter"><i style="width:${sum(values)/15*100}%"></i></span><b>${sum(values)} ↗</b></button>`).join('')}
      ${ux ? '<small>Each order contributes its late days once. The scale runs from 0 to 15 in both months.</small>' : ''}`
  },
  act(s,id) {
    if (id === 'back') { s.last = s.region; s.region = '' }
    else if (Object.hasOwn(delays,id)) { s.month = id; s.last = '' }
    else if (Object.hasOwn(delays[s.month],id)) s.region = id
  }
})
