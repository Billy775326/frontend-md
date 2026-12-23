demos.set('make', {
  theme: 'wine',
  checkpoint: '[data-mark="empty"]',
  initial: {},
  view({ s, ux, button, mark, note, row, table, metric, finish }) {
    return (
      row(metric('制造单|Order', 'MO-721'), metric('产量|Output', '20 × AJ-10')) +
      mark('empty', '无待消耗组件|No components to consume') +
      (s.empty
        ? note('当前没有组件，仍继续生产吗？|No components to consume. Continue production?', 'warning') +
          (ux
            ? button('empty', '返回核对组件|Return to components') +
              mark('ack', '确认本次无需耗料|Confirm no materials needed')
            : '')
        : table(
            ['组件|Component', '需求|Required', '预留|Reserved'],
            [
              ['RC-30', '40', '40'],
              ['WX-90', '20', '20'],
            ]
          )) +
      finish(
        '确认生产|Produce',
        '制造单已完工。|Manufacturing order completed.',
        s.empty && ux && !s.ack ? '请复核耗料。|Review material usage.' : ''
      )
    )
  },
})
