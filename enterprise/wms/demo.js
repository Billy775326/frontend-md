demos.set('wms', {
  theme: 'forest station',
  checkpoint: '[data-toggle="edit"]',
  initial: { qty: 4 },
  live: true,
  view({ s, ux, field, button, pick, box, row, table, metric, finish }) {
    const lot = s.lot ? 'B-08' : 'A-04'
    const available = s.lot ? 3 : 6
    return (
      row(
        metric('拣货单|Pick list', 'PK-103'),
        metric('需求 · 件|Required · pcs', 6),
        metric('物料|Item', 'GT-24')
      ) +
      table(
        ['批次|Lot', '库位|Bin', '效期|Expiry', '可用|Available'],
        [
          ['A-04', 'F01', '2027-03-10', '6'],
          ['B-08', 'F08', '2027-04-02', '3'],
        ]
      ) +
      button('edit', s.edit ? '收起分配|Close allocation' : '修改分配|Edit allocation') +
      (s.edit
        ? box(
            '批次分配|Allocation',
            pick('lot', 'A-04', 'B-08') +
              (ux
                ? row(
                    metric('效期|Expiry', s.lot ? '2027-04-02' : '2027-03-10'),
                    metric('可用|Available', available),
                    metric('待补|Remaining', Math.max(0, 6 - Number(s.qty)))
                  )
                : '') +
              field('qty', '已拣件数|Picked units', 'number') +
              finish(
                '保存分配|Save allocation',
                lot + ' · ' + s.qty + ' 件已分配|' + lot + ' · ' + s.qty + ' units allocated',
                !(s.qty > 0 && s.qty <= available && Number.isInteger(+s.qty))
                  ? '件数应在可用库存内。|Enter whole units within available stock.'
                  : ''
              )
          )
        : '')
    )
  },
})
