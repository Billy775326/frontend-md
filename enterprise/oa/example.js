apps.set('oa', {
  title: 'Review a venue request', area: 'Office · Approvals', role: 'Team lead · Step 1 of 2',
  zh: '串行审批与退回', task: '申请缺少议程。写明需要补充的资料，核对接收人，再退回。财务会收到待办吗？',
  initial: () => ({step:'read', comment:''}),
  view(s, ux) {
    const final = s.step === 'returned'
    const route = `<ol><li>Lin · Applicant</li><li><b>Team lead · ${final ? 'Returned' : 'Reviewing'}</b></li><li>Finance · Not started</li></ol>`
    const letter = '<div class="letter">OA-116　 /　 Planning workshop<br>Reserve the west hall for 24 people on 19 March 2026.<br><b>USD 860</b> · Quote attached · Agenda missing</div>'
    if (final) return route + `<div class="receipt"><h2>OA-116 returned to Lin</h2><p>${escapeText(s.comment)}</p>Finance received no task.</div>`
    if (s.step === 'review') return route + `<h2>Return OA-116 to Lin?</h2><blockquote>${escapeText(s.comment)}</blockquote>
      ${ux ? note('Lin can revise and resubmit. The finance step will not start.') : ''}
      <div class="actions">${action('back','Edit note')}${submit('Return to Lin')}</div>`
    return route + letter + `<label>Revision note<textarea rows="3" name="comment">${escapeText(s.comment)}</textarea></label>
      ${ux ? `<div class="actions">${action('agenda','Add agenda request')}</div>` : ''}
      ${ux ? note('The agenda is required before Finance can review. Return the request to Lin for a revision.') : ''}
      <div class="actions">${submit('Preview return')}</div>`
  },
  act(s,id) {
    if (id === 'agenda') {
      const request = 'Please attach the workshop agenda.'
      if (!s.comment.includes(request)) s.comment = [s.comment,request].filter(Boolean).join(' ')
    } else if (id === 'back') s.step = 'read'
    else if (!s.comment.trim()) return fail('comment','Tell Lin what to add before resubmitting.')
    else s.step = s.step === 'read' ? 'review' : 'returned'
  }
})
