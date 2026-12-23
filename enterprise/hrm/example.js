apps.set('hrm', {
  title: 'Plan time off', area: 'People · My leave', role: 'Employee · Mira Lin',
  zh: '员工请假', task: '选三个工作日，核对余额后改成两天，确认提交与扣减的区别。',
  initial: () => ({days: [9], screen: 'dates'}),
  view(s, ux) {
    const count = s.days.length
    const summary = `<div class="panel stack"><b>Annual leave · March 2026</b>
      <div class="value">${count} / 2 days</div>${ux ? meter(Math.min(2,count),2,count > 2 ? 'Over by ' + (count-2) + ' day(s)' : (2-count) + ' left if approved') : 'Requested / available'}
      <span>Approver　·　Evan Park</span></div>`
    if (s.screen === 'pending') return `<div class="receipt"><h2>LV-72 · Awaiting Evan Park</h2>March ${[...s.days].sort((a,b) => a-b).join(', ')} · ${count} day(s) requested. Balance still 2 days. Deduction follows approval.</div>`
    if (s.screen === 'review') return `<div class="split"><div class="stack"><h2>Review your request</h2>
      <p>March ${[...s.days].sort((a,b) => a-b).join(', ')} · Full days</p>${ux ? note('Only the selected dates go to Evan. Submission does not deduct leave.') : ''}
      <div class="actions">${action('back','Change dates')}${action('send','Request leave','primary')}</div></div>${summary}</div>`
    return `<div class="split"><div class="stack"><h2>March 2026</h2><p>Select full workdays · Week 11</p>
      <div class="days">${['Mon','Tue','Wed','Thu','Fri'].map((name,i) =>
        `<button type="button" data-keep="yes" data-act="${9+i}" aria-pressed="${s.days.includes(9+i)}">${name}<b>${9+i}</b>${s.days.includes(9+i) ? '✓' : '＋'}</button>`).join('')}</div>
      ${s.block || (ux && (count > 2 || !count)) ? '<p role="alert" class="warn">Choose one or two days. Change the selection to continue.</p>' : ''}
      ${ux && count ? action('undo','Remove last selection') : ''}
      <div class="actions">${action('review','Review dates','primary')}</div></div>${summary}</div>`
  },
  act(s,id) {
    s.block = false
    if (id === 'undo') s.days.pop()
    if (/^\d+$/.test(id)) {
      const day = Number(id)
      s.days = s.days.includes(day) ? s.days.filter(d => d !== day) : [...s.days,day]
    }
    if (id === 'review') {
      if (s.days.length < 1 || s.days.length > 2) s.block = true
      else s.screen = 'review'
    }
    if (id === 'back') s.screen = 'dates'
    if (id === 'send' && s.screen === 'review') s.screen = 'pending'
  }
})
