demos.set('oa', {
  theme: 'indigo',
  checkpoint: '[data-choice="decision"][data-value="1"]',
  initial: { reason: 'PO-314' },
  live: true,
  view({ s, ux, l, field, pick, note, box, row, metric, finish }) {
    return (
      row(
        metric('申请人|Applicant', 'Billy'),
        metric('申请单|Request', 'OA-442'),
        metric('当前节点|Step', l('财务审核|Finance review'))
      ) +
      pick('decision', '通过|Approve', '退回|Return', '拒绝|Reject') +
      (s.decision === 1
        ? box(
            '退回到|Return to',
            pick('target', '申请人|Applicant', '部门经理|Department lead') +
              field('reason', '理由|Reason', 'memo')
          )
        : '') +
      (ux && s.decision
        ? note(
            s.decision === 1
              ? '修订后可继续审批。|Review can resume after revision.'
              : '拒绝将结束本次审批。|Rejection ends this review.',
            s.decision === 2 ? 'warning' : ''
          )
        : '') +
      finish(
        ux && s.decision === 1
          ? s.target
            ? '退回部门经理|Return to lead'
            : '退回申请人|Return to applicant'
          : '确认决定|Confirm decision',
        !s.decision
          ? '已通过。|Approved.'
          : s.decision === 2
            ? '已拒绝。|Rejected.'
            : s.target
              ? '已退回部门经理。|Returned to lead.'
              : '已退回申请人。|Returned to applicant.',
        s.decision === 1 && !s.reason.trim() ? '请填写退回理由。|Enter a reason.' : ''
      )
    )
  },
})
