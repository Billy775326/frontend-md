demos.set('serv', {
  theme: 'clay',
  checkpoint: '[data-choice="impact"][data-value="1"]',
  initial: {},
  view({ s, ux, l, pick, box, row, split, table, metric, finish }) {
    const result = ['P3', 'P2', 'P2', 'P1'][Number(!!s.urgent) * 2 + Number(!!s.impact)]
    return (
      row(metric('工单|Ticket', 'SR-83'), metric('申请人|Requester', 'Billy')) +
      split(
        box('紧急度|Urgency', pick('urgent', '一般|Normal', '紧急|Urgent')),
        box('影响范围|Impact', pick('impact', '个人|Individual', '团队|Team'))
      ) +
      (ux
        ? table(
            ['影响范围|Impact', '一般|Normal', '紧急|Urgent'],
            [
              [l('个人|Person'), 'P3', 'P2'],
              [l('团队|Team'), 'P2', 'P1'],
            ]
          )
        : '') +
      metric('演示优先级|Example priority', result) +
      finish('登记优先级|Set priority', '已记录 ' + result + '|Recorded ' + result)
    )
  },
})
