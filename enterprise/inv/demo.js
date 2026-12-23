demos.set('inv', {
  theme: 'forest ledger',
  checkpoint: '[data-mark="diff"]',
  initial: {},
  view({ s, ux, mark, box, split, table, finish }) {
    const line = (v, side) =>
      box(
        side,
        table(
          ['位号|Ref', '零件|Part', '用量|Qty'],
          [...(s.diff ? [] : [['R-1', 'XT-4', '1']]), ['R-2', 'XT-4', v]]
        )
      )
    return (
      mark('diff', '只看差异|Differences only') +
      (ux
        ? table(
            ['位号|Ref', '零件|Part', 'BOM-A', 'BOM-B', '变化|Change'],
            [...(s.diff ? [] : [['R-1', 'XT-4', '1', '1', '—']]), ['R-2', 'XT-4', '2', '4', '+2']]
          )
        : split(line('2', 'BOM-A'), line('4', 'BOM-B'))) +
      finish('记录对照|Record comparison', '差异已记录。|Comparison recorded.')
    )
  },
})
