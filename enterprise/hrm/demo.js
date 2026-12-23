demos.set('hrm', {
  theme: 'forest mobile',
  checkpoint: '[data-mark="half"]',
  initial: { from: '2026-07-14', to: '2026-07-16' },
  live: true,
  view({ s, ux, field, pick, mark, box, row, metric, finish }) {
    const single = s.from === s.to
    const invalid = !s.from || !s.to || s.to < s.from
    const date = single ? s.from : s.date
    return box(
      'Billy · 年假|Billy · Annual leave',
      row(field('from', '开始|From', 'date'), field('to', '结束|To', 'date')) +
        mark('half', '包含半天|Include half day') +
        (s.half
          ? (single
              ? metric('半天日期|Half day', date)
              : field('date', '半天日期|Half-day date', 'date').replace(
                  '<input',
                  ux ? '<input min="' + escapeText(s.from) + '" max="' + escapeText(s.to) + '"' : '<input'
                )) + pick('period', '上午|Morning', '下午|Afternoon')
          : '') +
        finish(
          '提交申请|Submit request',
          '申请已进入主管待办。|Request queued for review.',
          invalid
            ? '请检查起止日期|Check the date range'
            : s.half && (!date || date < s.from || date > s.to)
              ? '请选择区间内的半天日期。|Choose a half day in the selected interval.'
              : ''
        )
    )
  },
})
