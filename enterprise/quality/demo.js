demos.set('quality', {
  theme: 'indigo',
  checkpoint: '[data-choice="type"][data-value="1"]',
  initial: { memo: 'QA-271' },
  live: true,
  live: true,
  view({ s, ux, l, field, pick, note, box, row, metric, finish }) {
    return (
      row(
        metric('评审|Review', 'QR-092'),
        metric('负责人|Owner', 'Billy'),
        metric('状态|Status', l('处理中|Open'))
      ) +
      box(
        '措施类型|Action type',
        pick('type', '纠正|Corrective', '预防|Preventive') +
          (ux
            ? note(
                s.type
                  ? '预防措施用于降低再次发生的风险，保存不会关闭评审。|Prevention limits recurrence. Saving keeps the review open.'
                  : '纠正措施记录当前问题的处理办法。|Correction addresses the current issue.'
              )
            : '') +
          field('memo', s.type ? '风险预防计划|Prevention plan' : '处理办法|Resolution', 'memo') +
          finish(
            '保存措施|Save action',
            '措施已记录，评审仍在处理中。|Action recorded. Review remains open.',
            !s.memo.trim() ? '请填写措施。|Describe the action.' : ''
          )
      )
    )
  },
})
