demos.set('stock', {
  theme: 'forest',
  checkpoint: '[data-choice="phase"][data-value="1"]',
  initial: {},
  view({ s, ux, l, pick, note, row, table, metric, finish }) {
    return (
      (s.done
        ? metric('状态|Status', l('已完成|Completed'))
        : pick('phase', '待签发|Pending', '已签发|Issued', '已完成|Completed')) +
      row(metric('调拨单|Transfer', 'TO-018'), metric('调拨方向|Route', 'B-1 → S-7')) +
      pick(
        'tab',
        '订单明细|Order lines',
        s.phase === 2 || s.done ? '已调拨|Transferred' : '已分配|Allocated'
      ) +
      table(
        ['SKU', s.tab ? '批次|Lot' : '品类|Category', '数量|Qty'],
        [['XR-1', s.tab ? 'LOT-04' : l('线缆|Cable'), '12']]
      ) +
      (ux && !s.done
        ? note(
            s.phase === 1
              ? '已签发，可复核分配后完结。|Issued. Check allocations before completing.'
              : s.phase === 2
                ? '已完结，只读。|Completed. Read only.'
                : '签发后才能完结。|Issue the order before completion.'
          )
        : '') +
      (s.phase !== 2
        ? finish(
            '完结调拨|Complete transfer',
            '已完结，分配页签已更新。|Completed. Allocation tab updated.',
            s.phase !== 1 ? '需要已签发状态。|Issued status required.' : ''
          )
        : '')
    )
  },
})
