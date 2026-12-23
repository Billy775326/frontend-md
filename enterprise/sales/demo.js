demos.set('sales', {
  theme: 'steel',
  checkpoint: '[data-toggle="inspect"]',
  initial: {},
  view({ s, ux, l, field, button, pick, note, title, box, row, table, metric, finish }) {
    return (
      row(metric('线索来源|Source', 'Web / EU'), metric('同步负责人|Operator', 'Billy')) +
      table(
        ['日志|Log', '状态|Status', '操作|Action'],
        [
          [
            'SYNC-715',
            l(s.done ? '已同步|Synced' : '失败|Failed'),
            button('inspect', '检查重试条件|Inspect retry'),
          ],
          ['SYNC-710', l('已同步|Synced'), '—'],
        ]
      ) +
      (s.inspect
        ? box(
            'SYNC-715',
            note('来源字段格式不符。|Source field format mismatch.', 'warning') +
              (ux ? button('tech', '技术详情|Technical details') : '') +
              (!ux || s.tech ? title('source.region · invalid format') : '') +
              pick('format', 'eu_1', 'EU') +
              finish(
                '重试同步|Retry sync',
                '同步完成。|Sync complete.',
                !s.format ? '请选择有效区域 EU。|Select valid region EU.' : ''
              )
          )
        : '')
    )
  },
})
