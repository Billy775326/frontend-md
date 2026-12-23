demos.set('crm', {
  theme: 'wine',
  checkpoint: '[data-choice="owner"][data-value="1"]',
  initial: { one: true, two: true },
  view({ s, ux, pick, mark, note, box, split, table, finish }) {
    const mismatch = (s.owner || 0) !== (s.team || 0)
    return (
      table(
        ['商机|Opportunity', '联系人|Contact', '负责人|Owner'],
        [
          ...(s.done
            ? [['Leaf Labs · UK', 'Rae', s.owner ? 'Noah' : 'Billy']]
            : [
                [mark('one', 'Leaf Labs'), 'Rae', 'Billy'],
                [mark('two', 'Leaf / UK'), 'Rae', 'Noah'],
              ]),
        ]
      ) +
      split(
        box('归属|Owner', pick('owner', 'Billy', 'Noah')),
        box('销售团队|Sales team', pick('team', 'East', 'West'))
      ) +
      (ux
        ? note(
            s.owner
              ? 'Noah 属于 West，合并前请核对目标团队。|Noah belongs to West. Check the destination team.'
              : 'Billy 属于 East。|Billy belongs to East.'
          )
        : '') +
      finish(
        '合并所选商机|Merge selected',
        '已合并为一条商机。|Merged into one opportunity.',
        !s.one || !s.two
          ? '需选择两项。|Select both.'
          : mismatch
            ? '团队与负责人不匹配。|Owner and team do not match.'
            : ''
      )
    )
  },
})
