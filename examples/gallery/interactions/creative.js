adapt(
  'airtable',
  'Edit the stage on record 31 itself. Both the row and the illustrated card must show that edit, even after switching views.',
  '直接改第 31 条的阶段，表格与画廊共享同一记录，切换后能撤回。',
  'Approve Orbit',
  'Undo approval',
  'Approved',
  (step, active, control, base) =>
    stack(row(tag('#31 · Orbit'), control), active ? base.replace('In review', 'Approved') : base),
)

adapt(
  'clay',
  'Separate missing values from conflicts before applying supplier data. Focus on the conflicting city without discarding the new headcount.',
  '用冲突筛选只看两个不同的城市，保留原城市后仍可核对补齐的人数。',
  'Conflicts only',
  'All fields',
  '1 conflict',
  (step, active, control, base) =>
    stack(
      row(control, active && tag(step ? 'All resolved' : '1 conflict')),
      active ? base.replace(/<div role="row"[^>]*><span role="cell">Team size.*?<\/div>/, '') : base,
    ),
)

adapt(
  'dribbble',
  'Let the artist credit open from the work without losing the shortlist. Keep the saved count in view during the detour.',
  '从作品署名进入作者视图，返回时保留搜索和收藏数量。',
  'View Arun',
  'Back to results',
  'Arun · Identity portfolio',
  (step, active, control, base) =>
    active
      ? stack(
          row(control, tag(step ? '2 saved' : '1 saved')),
          cols(art('Afterglow', 1, 'poster'), heading('Arun · Identity portfolio')),
        )
      : stack(base, control),
)

adapt(
  'figma',
  'Bind resolution to pin 03 on the heading layer. Carry the state into close-up and allow reopening the discussion from the same pin.',
  '把解决状态绑定到标题图层的 03 号批注，缩放后仍可重开该条讨论。',
  'Resolve pin 03',
  'Reopen pin 03',
  '03 ✓',
  (step, active, control, base) =>
    stack(
      active ? base.replace('03 ●', '03 ✓').replace('03 · Heading layer', '03 · Resolved on heading') : base,
      row(control, label('Heading layer')),
    ),
)

adapt(
  'framer',
  'Measure the actual specimen against its requested width. Keep the ruler outside the artboard so it does not change the measurement.',
  '把标尺放在画板外，对照 800 像素设计宽度，切到非预设值时更新差额。',
  'Compare to desktop',
  'Hide ruler',
  '100% of desktop',
  (step, active, control, base) =>
    stack(
      row(control, label('Desktop reference · 800 px')),
      active &&
        stat('Requested width', step ? '78% of desktop · −176 px' : '100% of desktop', step ? 78 : 100),
      base,
    ),
)

adapt(
  'miro',
  'Tie each ballot to the idea ID. Moving B changes only its slot, while undoing the vote returns exactly one credit.',
  '投票绑定想法 B，移动位置不丢票，撤票时返还一次额度。',
  'Vote for B',
  'Withdraw vote',
  'B · 5 votes',
  (step, active, control, base) =>
    stack(
      row(control, label('Better search · Idea B')),
      active ? base.replace('2 votes left', '1 vote left').replaceAll('B · 4 votes', 'B · 5 votes') : base,
    ),
)

adapt(
  'sketch',
  'Offer independent resets for text and spacing with a live override count. The instance icon must survive either order of reset.',
  '文字与间距可以分别还原，联动剩余覆盖数，两项都还原后仍保留星形图标。',
  'Reset padding',
  'Restore padding',
  '2 overrides',
  (step, active, control, base) =>
    stack(
      active
        ? base
            .replace('Padding · 18', 'Padding · 12')
            .replace('3 overrides', '2 overrides')
            .replace('Icon and padding kept', 'Icon kept · 1 override')
        : base,
      control,
    ),
)

adapt(
  'webflow',
  'Let the caption blocker open its exact field in context. Retain the caption draft when fixing the independent title issue.',
  '从缺失说明定位到图片文本框，修复页面标题时不丢还未提交的说明。',
  'Inspect image 01',
  'Close image field',
  'Caption for image 01',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active && note(field('Caption for image 01', ''), label('Draft · Caption still pending')),
    ),
)
