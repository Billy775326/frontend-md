demos.set('bi', {
  theme: 'indigo',
  checkpoint: '[data-choice="size"][data-value="1"]',
  initial: { page: 1 },
  onChoice(s, key) {
    if (key === 'size' || key === 'region') s.page = 0
  },
  view({ s, ux, pick, note, box, row, table, metric }) {
    const records = [
      ['IN-01', 'East', '42'],
      ['IN-02', 'West', '30'],
      ['IN-03', 'East', '31'],
      ['IN-04', 'West', '16'],
      ['IN-05', 'East', '37'],
      ['IN-06', 'East', '20'],
    ]
    const rows = records.filter((r) => !s.region || r[1] === 'East')
    const size = s.size ? 4 : 2
    const page = Math.min(s.page || 0, Math.ceil(rows.length / size) - 1)
    const start = page * size
    return (
      row(
        metric(
          '本周收入 · USD|Weekly revenue · USD',
          rows.reduce((n, r) => n + Number(r[2]), 0)
        ),
        metric('记录数|Records', rows.length)
      ) +
      box(
        '发票明细|Invoice details',
        pick('region', '全部区域|All regions', 'East') +
          pick('size', '2 / 页|2 per page', '4 / 页|4 per page') +
          (ux && s.size && !s.page
            ? note('已返回第一页，保留当前区域筛选。|Back to page one. Region retained.')
            : '') +
          table(
            ['发票|Invoice', '区域|Region', 'USD'],
            rows.slice(start, start + size).map((r) => [...r])
          ) +
          row(
            pick('page', ...Array.from({ length: Math.ceil(rows.length / size) }, (_, i) => String(i + 1))),
            metric('页码|Page', page + 1)
          )
      )
    )
  },
})
