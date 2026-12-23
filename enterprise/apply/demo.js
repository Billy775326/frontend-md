demos.set('apply', {
  theme: 'indigo',
  checkpoint: '[data-mark="revise"]',
  initial: { start: '2026-07-09', end: '2026-07-11', reason: 'AL-041' },
  live: true,
  view({ s, ux, l, field, pick, mark, note, box, row, finish }) {
    const diff = [
      s.start !== '2026-07-09' ? '开始日|Start' : '',
      s.end !== '2026-07-10' ? '结束日|End' : '',
      s.reason !== 'AL-041' ? '理由|Reason' : '',
    ].filter(Boolean)
    return (
      mark('revise', '修订已有申请 AL-041|Revise AL-041') +
      box(
        'Billy · 年假|Billy · Annual leave',
        row(field('start', '开始|From', 'date'), field('end', '结束|To', 'date')) +
          field('reason', '说明|Note') +
          (!s.revise
            ? pick('lead', 'Noah', 'Ivy')
            : ux
              ? note(
                  '原时段 07/09 — 07/10 · 改动项 ' +
                    diff.map(l).join('、') +
                    '|Original 07/09 — 07/10 · Changed ' +
                    diff.map(l).join(', ')
                )
              : '') +
          finish(
            s.revise ? '保存修订|Save revision' : '发起审批|Request approval',
            s.revise ? '仅更新改动字段。|Updated changed fields only.' : '已发起审批。|Review started.',
            !s.start || !s.end || s.start > s.end
              ? '检查日期范围。|Check dates.'
              : s.revise && !diff.length
                ? '暂无改动。|No changes.'
                : ''
          )
      )
    )
  },
})
