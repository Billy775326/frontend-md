demos.set('erp', {
  theme: 'ledger',
  checkpoint: '[data-choice="source"][data-value="1"]',
  initial: { day: '2026-06-18', first: true },
  view({ s, ux, field, pick, mark, note, row, table, metric, finish }) {
    const receipt = s.source === 1
    const date = field(
      receipt ? 'posted' : 'day',
      receipt && ux ? '收货过账日|Receipt posting date' : ux ? '交货日|Delivery date' : '日期|Date',
      'date'
    )
    return (
      row(
        metric('供应商|Supplier', 'Elm Works'),
        metric('公司|Company', 'Orchid'),
        metric('经办人|Owner', 'Billy')
      ) +
      pick('source', '采购订单|Orders', '采购收货|Receipts') +
      date +
      (ux && receipt
        ? note('仅列出符合条件的收货行，退货已排除。|Eligible receipts only. Returns excluded.')
        : '') +
      table(
        ['单据|Document', '物料|Item', '数量|Qty', 'USD'],
        [
          [mark('first', receipt ? 'PR-81' : 'PO-43'), 'GX-40', '16', '640.00'],
          [mark('second', receipt ? 'PR-89' : 'PO-46'), 'MX-10', '8', '160.00'],
        ]
      ) +
      finish(
        '加入发票|Add to invoice',
        '已将所选行加入发票草稿。|Lines added to the draft invoice.',
        !s.first && !s.second ? '请选择单据|Select a document' : ''
      )
    )
  },
})
