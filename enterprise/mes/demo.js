demos.set('mes', {
  theme: 'clay station',
  checkpoint: '[data-toggle="review"]',
  initial: { ok: 46, bad: 2 },
  live: true,
  view({ s, ux, field, button, box, row, metric, finish }) {
    const valid = [s.ok, s.bad].every((v) => v !== '' && +v >= 0 && Number.isInteger(+v))
    const total = valid ? +s.ok + +s.bad : null
    return (
      row(
        metric('工作站|Station', 'S-07'),
        metric('工单|Work order', 'WO-602'),
        metric('报工人|Operator', 'Billy')
      ) +
      box(
        '装配 · OP-30|Assembly · OP-30',
        row(field('ok', '合格|Qualified', 'number'), field('bad', '不合格|Rejected', 'number')) +
          button('review', '核对数量|Review counts') +
          (s.review
            ? (ux
                ? row(
                    metric('合计|Total', total),
                    metric('计划|Planned', 50),
                    metric('未报|Remaining', valid ? 50 - total : null)
                  )
                : metric('合计|Total', total)) +
              finish(
                '提交审核|Submit for review',
                '已提交，等待班长审核。|Submitted for shift review.',
                !valid
                  ? '两项都需要非负整数。|Both counts need non-negative integers.'
                  : total > 50 || total === 0
                    ? '合计应为 1 至 50。|Total must be 1 to 50.'
                    : ''
              )
            : '')
      )
    )
  },
})
