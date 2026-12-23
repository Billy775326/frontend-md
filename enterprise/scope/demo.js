demos.set('scope', {
  theme: 'indigo',
  checkpoint: '[data-choice="scope"][data-value="1"]',
  initial: { open: true, east: true },
  view({ s, ux, button, pick, mark, note, box, row, metric, finish }) {
    const selected = Number(!!s.east) + Number(!!s.west)
    return (
      row(metric('角色|Role', 'Ops lead'), metric('标识|Code', 'OPS-MGR')) +
      pick('scope', '本部门|Own department', '自定义部门|Custom departments') +
      (s.scope
        ? box(
            '组织结构|Organization',
            row(
              button('open', s.open ? '收起分支|Collapse branch' : '展开分支|Expand branch'),
              ux ? metric('已选部门|Selected', selected) : ''
            ) +
              (s.open ? mark('east', '↳ East · E01') + mark('west', '↳ West · W01') : '') +
              (ux
                ? note(
                    '折叠不改变选择。切回本部门将不提交自定义部门。|Collapsing preserves selection. Own department submits no custom IDs.'
                  )
                : '')
          )
        : '') +
      finish(
        '保存范围|Save scope',
        '权限范围已更新。|Access scope updated.',
        s.scope && !selected ? '请勾选部门。|Select a department.' : ''
      )
    )
  },
})
