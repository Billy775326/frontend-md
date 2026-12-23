demos.set('ticket', {
  theme: 'forest',
  checkpoint: '[data-toggle="review"]',
  initial: { one: true, two: true, memo: 'KB-102 → help.example.com' },
  live: true,
  view({ s, ux, field, button, mark, box, row, split, metric, finish }) {
    const ids = [s.one ? 'HD-74' : '', s.two ? 'HD-89' : ''].filter(Boolean)
    return (
      split(
        box('工单选集|Selected tickets', mark('one', 'HD-74 · Billy') + mark('two', 'HD-89 · Ivy')),
        box('批量回复|Bulk reply', field('memo', '正文|Message', 'memo') + mark('attach', 'FAQ.pdf'))
      ) +
      button('review', '核对回复范围|Review scope') +
      (s.review
        ? (ux
            ? row(
                metric('接收工单|Recipients', ids.join(', ')),
                metric('附件|Attachment', s.attach ? 'FAQ.pdf' : '—')
              )
            : '') +
          finish(
            '模拟发送|Simulate send',
            '本地已记录回复，不发送邮件。|Reply recorded locally. No email sent.',
            !ids.length || !s.memo.trim() ? '请选工单并填写正文。|Select tickets and enter a reply.' : ''
          )
        : '')
    )
  },
})
