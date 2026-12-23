apps.set('mes', {
  title: 'Report machining output', area: 'Cell 07 · Milling', role: 'Operator · Shift B',
  zh: '工序报工', task: '本批已加工 48 件。再报 20 件合格、2 件不合格，选原因，核对剩余加工数与累计合格数。',
  initial: () => ({step:'edit', good:'20', rejects:'2', reason:''}),
  project(s) {
    const total = Number(s.good) + Number(s.rejects)
    if (!whole(s.good) || !whole(s.rejects) || total > 32 || !total) return ''
    return note(`${48+total} processed · ${47+Number(s.good)} good · ${1+Number(s.rejects)} rejected · ${32-total} left to process`)
  },
  view(s, ux) {
    const total = Number(s.good) + Number(s.rejects)
    const done = s.step === 'posted'
    const count = 48 + (done ? total : 0)
    const editing = s.step === 'edit'
    const result = this.project(s)
    return `<div class="row"><h2>WO-701　 /　 Housing</h2><b>${count === 80 ? 'Batch processed' : 'In progress'}</b></div>
      <div class="panel"><div class="value">${count} / 80</div>${meter(count,80,done ? 'Processed · Report RP-71 recorded' : 'Processed before report · 47 good · 1 rejected')}</div>
      ${editing ? `<div class="split">${field('good','Good units',s.good)}${field('rejects','Rejected units',s.rejects)}</div>
        <label>Defect for rejected units<select name="reason">${['','Burr','Scratch'].map(r=>`<option value="${r}" ${s.reason === r ? 'selected' : ''}>${r || 'Choose defect'}</option>`).join('')}</select></label>
        ${ux ? `<div>After this report<output>${result}</output></div>` : ''}${submit('Review output')}` :
        `<h2>${done ? 'Recorded' : 'Check this entry'} · +${s.good} good · +${s.rejects} rejected ${+s.rejects ? ' / '+s.reason : ''}</h2>
        ${ux || done ? result : ''}${done ? '' : `<div class="actions">${action('back','Correct counts')}${submit('Record once')}</div>`}`}`
  },
  act(s,id) {
    if (id === 'back') { s.step = 'edit'; return }
    if (s.step === 'review') { s.step = 'posted'; return }
    for (const key of ['good','rejects']) if (!whole(s[key])) return fail(key,'Enter whole units, including zero.')
    const sum = +s.good + Number(s.rejects)
    if (!sum || sum > 32) return fail('good','Report 1–32 units total. Include rejects in that count.')
    if (+s.rejects && !s.reason) return fail('reason','Choose the reason for these rejected units.')
    s.step = 'review'
  }
})
