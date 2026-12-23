apps.set('crm', {
  title: 'Resolve similar leads', area: 'Sales · Lead hygiene', role: 'Sales coordinator',
  zh: '重复线索甄别', task: '同域名的两条线索中，哪条属于同一人？预览合并，确认保留的负责人和跟进记录。',
  initial: () => ({candidate:'L-43', step:'choose'}),
  view(s,ux) {
    const match = s.candidate === 'L-42'
    if (s.step === 'merged') return '<div class="receipt"><h2>L-17 · Ari Chen</h2>Owner Jo · 2 activities · Demo request and follow-up call retained. L-43 remains separate.</div>'
    const original = '<div class="panel stack"><b>Original · L-17</b><h2>Ari Chen</h2><p>ari@nova.example<br>Jo · 07 May · Demo request</p></div>'
    const compare = match ? 'Same address. Keep L-17 with Jo and add the follow-up call from L-42.' : 'Only the domain matches. These people have different names and addresses.'
    if (s.step === 'review') return `${original}<h2>Merge L-42 into L-17?</h2><p>Jo keeps both activities. The separate lead L-42 will be removed. This cannot be undone.</p>
      <div class="actions">${action('back','Cancel merge')}${action('merge','Merge two leads','primary')}</div>`
    return `<div class="split"><div class="stack"><h2>Nova · Two candidates</h2>
      ${[['L-42','Ari Chen','ari','Sam · 09 May · Follow-up call'],['L-43','Eli Park','eli','Sam · 10 May · Pricing request']].map(([key,name,mail,activity]) =>
        `<button type="button" class="contact" data-act="${key}" aria-pressed="${key === s.candidate}">${key}　 ${name}<span>${mail}@nova.example · ${activity}</span></button>`).join('')}</div>${original}</div>
      ${ux ? ledger(['Field','Original',s.candidate],[
        ['Mailbox','ari',match ? 'ari' : 'eli'],['Owner','Jo','Sam'],['Domain','nova.example','nova.example']]) : ''}
      ${ux || s.block ? note(compare) : ''}
      <div class="actions">${action('preview','Review merge','primary')}</div>`
  },
  act(s,id) {
    s.block = false
    if (id.startsWith('L-')) s.candidate = id
    if (id === 'preview') {
      if (s.candidate === 'L-42') s.step = 'review'
      else s.block = true
    }
    if (id === 'back') s.step = 'choose'
    if (id === 'merge' && s.candidate === 'L-42' && s.step === 'review') s.step = 'merged'
  }
})
