demos.set('days', {
  theme: 'clay',
  checkpoint: '[data-mark="second"]',
  initial: { first: true },
  onMark(s) {
    s.decision = 0
  },
  onToggle(s, key) {
    if (key === 'second') s.decision = 0
  },
  view({ s, ux, l, button, pick, mark, note, row, table, metric, finish }) {
    const mixed = s.first && s.second
    return (
      row(
        metric('已选|Selected', Number(!!s.first) + Number(!!s.second)),
        metric('审核人|Reviewer', 'Billy')
      ) +
      table(
        ['申请人|Employee', '日期|Date', '状态|Status'],
        [
          [mark('first', 'Noah'), '07/14', l('待审批|Pending')],
          [mark('second', 'Ivy'), '07/15', l('已排期|Scheduled')],
        ]
      ) +
      (ux && mixed
        ? note(
            '已排期的申请只能取消。取消勾选 Ivy 后可批准其余申请。|Scheduled leave can only be cancelled. Deselect Ivy to approve pending leave.',
            'warning'
          )
        : '') +
      (mixed && ux ? button('second', '仅保留待审批|Keep pending only') : '') +
      pick(
        'decision',
        ...(s.second ? ['取消休假|Cancel leave'] : ['批准|Approve', '拒绝|Reject', '取消休假|Cancel leave'])
      ) +
      finish(
        '处理所选申请|Apply to selection',
        s.second || s.decision === 2
          ? '所选休假已取消。|Selected leave cancelled.'
          : s.decision
            ? '已拒绝申请。|Rejected.'
            : '已批准申请。|Approved.',
        !s.first && !s.second ? '请选择申请。|Select a request.' : ''
      )
    )
  },
})
