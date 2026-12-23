demos.set('buy', {
  theme: 'wine ledger',
  checkpoint: '[data-choice="stage"][data-value="1"]',
  initial: {},
  view({ s, ux, pick, note, box, row, split, table, metric, finish }) {
    return (
      pick('stage', '询价|RFQ', '待批准|Pending approval', '已订购|Ordered') +
      row(
        metric('采购单|Order', 'PO-708'),
        metric('供应商|Supplier', 'Pine & Co'),
        metric('USD', '2,880.00')
      ) +
      table(
        ['产品|Product', '订购|Ordered', '收货|Received', '开票|Billed'],
        [['PX-100', '24', s.stage === 2 ? '12' : '—', s.stage === 2 ? '6' : '—']]
      ) +
      (s.stage === 1
        ? (ux
            ? split(
                box('当前经办|Buyer', metric('提交人|Submitted by', 'Billy')),
                box(
                  '下一步|Next',
                  note('采购主管复核金额后批准。|Purchasing lead reviews the total before approval.')
                )
              )
            : '') + finish('批准订单|Approve order', '订单已批准，待收货。|Approved. Awaiting receipt.')
        : s.stage === 2
          ? note('已开票的明细锁定单价。|Billed lines have locked prices.')
          : finish('发送询价单|Send RFQ', '询价单已标为发送。|RFQ marked sent.'))
    )
  },
})
