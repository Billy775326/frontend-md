apps.set('scm', {
  title: 'Model a supply delay', area: 'Planning · Exceptions', role: 'Supply planner · Plant 02',
  zh: '缺料交期推演', task: '比较正常运输和加急，哪笔交付仍会逾期？把方案送审，检查客户承诺日期。',
  initial: () => ({fast:false, step:'plan'}),
  view(s,ux) {
    const ready = s.fast ? 16 : 19
    const orders = [['SO-18',15],['SO-21',18]]
    const delta = day => ready > day ? ready-day+' d late' : 'On time'
    const forecast = ledger(['Customer order','Promise','Earliest ready',...(ux ? ['Impact'] : [])],
      orders.map(([id,day])=>[id,'Jun '+day,'Jun '+ready,...(ux ? [delta(day)] : [])]))
    if (s.step === 'sent') return `<div class="receipt"><h2>Scenario submitted · SC-14</h2>${s.fast ? 'Express' : 'Standard'} forecast · Jun ${ready}. Customer promises remain Jun 15 and Jun 18.</div>`
    if (s.step === 'review') return `<h2>${s.fast ? 'Express' : 'Standard'} freight · Planning review</h2>${forecast}
      <p>This sends a proposal only. Transport and delivery commitments stay unchanged.</p>
      <div class="actions">${action('back','Edit scenario')}${action('send','Submit proposal','primary')}</div>`
    return `<div class="row"><h2>Rotor R-88 · June 2026</h2><div class="actions">
      <button type="button" aria-pressed="${!s.fast}" data-act="standard">Standard</button>
      <button type="button" aria-pressed="${s.fast}" data-act="express">Express</button></div></div>
      <div class="rail"><div>Component arrives<b>Jun ${ready-2}</b></div><div>Assembly<b>2 calendar days</b></div><div>Ready<b>Jun ${ready}</b></div></div>
      ${forecast}${ux ? note(s.fast ? 'SO-21 recovers. SO-18 still needs a decision on one late day.' : 'Both orders miss their dates. Compare express freight before submitting.') : ''}
      <div class="actions">${action('review','Review scenario','primary')}</div>`
  },
  act(s,id) {
    if (['express','standard'].includes(id)) s.fast = id === 'express'
    if (id === 'review') s.step = 'review'
    if (id === 'back') s.step = 'plan'
    if (id === 'send' && s.step === 'review') s.step = 'sent'
  }
})
