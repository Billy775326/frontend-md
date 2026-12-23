demos.set('pm', {
  theme: 'wine',
  checkpoint: '[data-toggle="self"]',
  initial: { eligible: true },
  view({ s, ux, button, pick, mark, note, box, row, metric, finish }) {
    return box(
      'ISS-53 · 导出失败|ISS-53 · Export failed',
      pick('priority', '普通|Normal', '高|High') +
        mark('eligible', 'Billy 可以接手|Billy is eligible') +
        button(
          'self',
          s.self ? '取消指派给我|Undo self-assignment' : '指派给我|Assign to me',
          '',
          !s.eligible
        ) +
        (ux
          ? row(
              metric('负责人|Assignee', s.self && s.eligible ? 'Billy' : 'Noah'),
              metric('优先级|Priority', s.priority ? 'P1' : 'P2')
            ) + (!s.eligible ? note('当前账号不在可指派名单。|Current user is not assignable.') : '')
          : '') +
        finish(
          '保存问题|Save issue',
          s.self && s.eligible ? '已指派给 Billy。|Assigned to Billy.' : '已指派给 Noah。|Assigned to Noah.'
        )
    )
  },
})
