demos.set('admin', {
  theme: 'steel',
  checkpoint: '[data-mark="show"]',
  initial: { direct: true },
  view({ s, ux, l, mark, note, row, table, metric, finish }) {
    return (
      row(metric('成员|Member', 'Billy'), metric('领域|Realm', 'Orchid')) +
      mark('show', '显示继承角色|Show inherited roles') +
      table(
        ['角色|Role', '来源|Source', '范围|Scope'],
        [
          ...(s.done ? [] : [[mark('direct', 'Report viewer'), l('直接分配|Direct'), 'Reports']]),
          ...(s.show
            ? [
                [
                  mark('inherited', 'Report viewer', true),
                  l('继承|Inherited'),
                  ux ? 'Finance → Reports' : 'Reports',
                ],
              ]
            : []),
        ]
      ) +
      (ux && !s.done
        ? note(
            '继承自 Finance 的角色不可直接选择。移除直接分配后，Billy 仍可查看报表。|Finance grants inherited access. Removing the direct assignment leaves report access intact.'
          )
        : '') +
      finish(
        '移除直接分配|Remove direct assignment',
        '直接分配已移除，继承权限仍有效。|Direct assignment removed. Inherited access remains.',
        !s.direct ? '请选择直接角色。|Select the direct role.' : ''
      )
    )
  },
})
