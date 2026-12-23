demos.set('leave', {
  theme: 'wine mobile',
  checkpoint: '[data-choice="stage"][data-value="1"]',
  initial: {},
  view({ s, ux, l, button, pick, note, box, row, metric, finish }) {
    return (
      pick('stage', '批准|Approval', '核准|Validation') +
      box(
        'Billy · AL-807',
        row(metric('休假日期|Date', '2026-07-14'), metric('时段|Period', l('上午|Morning'))) +
          button('file', '查看附件|View attachment') +
          (s.file ? note('交接说明 · Noah 负责值班。|Handover · Noah covers the shift.') : '') +
          (ux
            ? note(
                s.stage
                  ? '主管已批准，核准后登记休假。|Supervisor approval received. Validation records leave.'
                  : '批准后转交人事核准。|Approval sends this to HR.'
              )
            : '') +
          pick('decision', s.stage ? '核准|Validate' : '批准|Approve', '拒绝|Refuse') +
          finish(
            '确认决定|Confirm decision',
            s.decision
              ? '申请已拒绝。|Request refused.'
              : s.stage
                ? '休假已登记。|Leave recorded.'
                : '已转交人事。|Sent to HR.'
          )
      )
    )
  },
})
