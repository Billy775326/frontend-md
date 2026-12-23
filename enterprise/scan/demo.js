demos.set('scan', {
  theme: 'steel station',
  checkpoint: '[data-mark="manual"]',
  initial: { code: 'AX-40', qty: 1 },
  live: true,
  view({ s, ux, field, mark, note, box, row, metric, table, finish }) {
    const known = s.code === 'AX-40'
    return (
      row(
        metric('任务|Task', 'PK-411'),
        metric('当前库位|Current bin', 'H-04'),
        metric('计划物料|Planned item', 'AX-40')
      ) +
      table(
        ['物料|Item', '已拣|Picked'],
        [
          ['AX-40', s.done && known ? String(+s.qty) : '0'],
          ...(s.done && !known ? [['BX-70', String(+s.qty)]] : []),
        ]
      ) +
      mark('manual', '手动拣货|Manual picking') +
      box(
        '扫描区|Scan station',
        row(field('code', '条码|Barcode'), field('qty', '数量|Quantity', 'number')) +
          (ux
            ? note(
                s.manual
                  ? '允许新增行。试扫 BX-70 可添加计划外物料。|New rows allowed. Try BX-70 to add an extra item.'
                  : '仅更新计划内的 AX-40。|Only planned AX-40 can be updated.'
              )
            : '') +
          finish(
            '处理扫描|Process scan',
            known
              ? '已更新 AX-40 的拣货数量。|AX-40 picked quantity updated.'
              : '已新增 BX-70 行。|Added a BX-70 line.',
            !known && (!s.manual || s.code !== 'BX-70')
              ? '不在可拣货范围内。|Outside the picking scope.'
              : !(s.qty > 0 && Number.isInteger(+s.qty))
                ? '请输入正整数。|Enter whole units.'
                : ''
          )
      )
    )
  },
})
