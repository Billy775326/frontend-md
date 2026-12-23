demos.set('org', {
  theme: 'clay',
  checkpoint: '[data-mark="sync"]',
  initial: {},
  view({ s, ux, button, pick, mark, note, box, row, metric, finish }) {
    return (
      row(metric('组织|Organization', 'Orchid'), metric('成员|Member', 'Billy')) +
      mark('sync', '由身份源同步|Sync from identity provider') +
      box(
        'Billy · billy@example.com',
        s.sync ? metric('角色|Role', 'Editor') : pick('role', 'Editor', 'Viewer', 'Admin')
      ) +
      (s.sync && ux
        ? note(
            '角色由身份源管理，请在身份源修改。组织移除是另一项操作。|Role managed by identity provider. Edit it there. Organization removal is separate.'
          )
        : '') +
      (s.sync || s.remove ? '' : finish('保存角色|Save role', '角色已保存。|Role saved.')) +
      button('remove', s.remove ? '取消移除|Cancel removal' : '移出组织|Remove from organization') +
      (s.remove
        ? note('准备将 Billy 移出 Orchid。|Remove Billy from Orchid?', 'warning') +
          finish('确认移除|Confirm removal', '已从组织中移除 Billy。|Billy removed from organization.')
        : '')
    )
  },
})
