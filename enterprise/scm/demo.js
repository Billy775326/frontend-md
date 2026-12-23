demos.set('scm', {
  theme: 'ledger',
  checkpoint: '[data-choice="phase"][data-value="2"]',
  initial: {},
  view({ s, ux, l, pick, note, box, row, metric, finish }) {
    const closed = s.phase === 3
    return (
      row(
        metric('采购单|Purchase order', 'PO-284'),
        metric('物料|Item', 'BX-06 × 45'),
        metric('计划员|Planner', 'Billy')
      ) +
      box(
        '供应进度|Order timeline',
        pick('phase', '提议|Proposed', '已确认|Confirmed', '已执行|Completed', '已关闭|Closed') +
          (ux
            ? row(
                metric(
                  '供应商交付|Delivery',
                  l(closed ? '已交付|Delivered' : s.phase === 2 ? '已执行|Executed' : '未执行|Pending')
                ),
                metric('新增库存|Stock added', closed ? 45 : 0)
              )
            : '') +
          note(
            s.phase === 2 && ux
              ? '已执行仍未增加库存。核对到货后再确认入库。|Execution alone does not increase stock. Check delivery.'
              : '发出 06/03 → 接收 06/08|Order 06/03 → Receipt 06/08'
          ) +
          finish('记录状态复核|Record review', '复核已记录。|Review recorded.')
      )
    )
  },
})
