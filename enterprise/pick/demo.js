demos.set('pick', {
  theme: 'wine station',
  checkpoint: '[data-mark="reserve"]',
  initial: {},
  view({ s, ux, pick, mark, note, box, row, metric, finish }) {
    return (
      row(metric('调拨单|Transfer', 'WH-084'), metric('物料|Item', 'FK-28 × 12')) +
      box(
        'A-08　→　D-02',
        pick('route', '库内|Internal', '出库|Outbound') +
          mark('reserve', '预留库存|Reserve stock') +
          (ux
            ? row(metric('已预留|Reserved', s.reserve ? 12 : 0), metric('已移动|Moved', s.done ? 12 : 0)) +
              note('预留只锁定可用量。确认调拨才移动库存。|Reservation holds stock. Validation moves it.')
            : '') +
          finish(
            '确认调拨|Validate transfer',
            '12 件已移动至 D-02。|12 units moved to D-02.',
            !s.reserve ? '请先预留库存。|Reserve stock first.' : ''
          )
      )
    )
  },
})
