demos.set('supply', {
  theme: 'forest ledger',
  checkpoint: '[data-mark="auto"]',
  initial: { qty: 30 },
  live: true,
  view({ s, ux, field, mark, note, box, row, metric, finish }) {
    return (
      row(metric('物料|Item', 'GT-41'), metric('在手|On hand', 8), metric('预测|Forecast', 10)) +
      box(
        '补货规则|Reordering rule',
        mark('auto', '自动补货|Automatic replenishment') +
          row(
            metric('最小|Minimum', 12),
            metric('最大|Maximum', 40),
            s.auto ? metric('订购量|Order quantity', 30) : field('qty', '订购量|Order quantity', 'number')
          ) +
          (ux && s.auto
            ? note(
                '自动数量 = 上限 40 − 预测 10。切回手动可继续编辑原值。|Auto quantity = maximum 40 − forecast 10. Return to manual to reuse your draft.'
              )
            : '') +
          finish(
            '保存规则|Save rule',
            '已保存补货规则。|Rule saved.',
            !s.auto && !(s.qty > 0) ? '请输入正数。|Enter a positive quantity.' : ''
          )
      )
    )
  },
})
