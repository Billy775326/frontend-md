apps.set('plm', {
  title: 'Inspect revision C', area: 'Engineering · ECO-32', role: 'Design engineer',
  zh: '物料清单版本评审', task: '找出支架紧固件的变化并送审。车间现在该按哪个版本生产？',
  initial: () => ({diff:false, step:'compare'}),
  view(s,ux) {
    const parts = [['10','Base plate','1','1'],['20','Bracket','1','1'],['20.1','↳ M6 bolt','4','6'],['20.2','↳ Washer','4','6'],['30','Guard','1','1']]
    const changes = parts.filter(r => !s.diff || r[2] !== r[3])
    if (s.step === 'pending') return '<div class="receipt"><h2>ECO-32 · Waiting for approval</h2>Revision B remains in production. Only Release Engineering can apply an approved revision.</div>'
    if (s.step === 'review') return `<h2>Send revision C for approval?</h2><p>Bracket · 2 more bolts and 2 more washers per unit. No production changes yet.</p>
      <div class="actions">${action('back','Compare again')}${action('send','Request approval','primary')}</div>`
    return `<div class="row"><h2>BR-240　 /　 Mount assembly</h2>${action('diff',s.diff ? 'Full assembly' : 'Changed parts')}</div>
      ${ledger(['Path','Component','B · Live','C · Draft'],changes.map(([id,name,a,b])=>[id,name,
        ux && a!==b ? `<del>${a}</del>` : a,ux && a!==b ? `<ins>${b} (+${b-a})</ins>` : b]))}
      ${ux ? note('Parent 20 · Bracket. Production uses B until revision C is approved and applied.') : ''}
      <div class="actions">${action('review','Review change','primary')}</div>`
  },
  act(s,id) {
    if (id === 'diff') s.diff = !s.diff
    if (id === 'review') s.step = 'review'
    if (id === 'back') s.step = 'compare'
    if (id === 'send' && s.step === 'review') s.step = 'pending'
  }
})
