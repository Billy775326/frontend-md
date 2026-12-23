adapt(
  '1win',
  'Follow one fixture by pitch ID through a score update. Let the reader isolate City and Park without losing the surrounding schedule.',
  '按场次锁定 02 号球场，比分刷新后保留关注对象，退出后恢复全场赛程。',
  'Follow pitch 02',
  'All fixtures',
  'Pitch 02 · 63′',
  (step, active, control, base) =>
    active
      ? stack(
          row(control, tag('Pitch 02 · 63′')),
          lead('City 2 – Park ' + (step ? '2' : '1')),
          flip(step, 'Refresh scores', 'Replay scores'),
        )
      : stack(control, base),
)

adapt(
  'aljazeera',
  'Let a reader mark the current bulletin before loading updates. Keep the earlier headline directly reachable as newer entries arrive.',
  '先记住 10:30 的报道，再加载积压消息，仍可在原文旁找到阅读标记。',
  'Mark 10:30',
  'Remove marker',
  'Marked · 10:30',
  (step, active, control, base) =>
    inset(control, active ? base.replace('Reading · 10:30', 'Marked · 10:30') : base),
)

adapt(
  'apple',
  'Compare storage without repeating shared finishes and screen specifications. Keep the chosen capacity next to its relative size.',
  '仅对比存储容量，屏幕和银色外观合并为共同项，选择变化时更新高亮。',
  'Compare storage',
  'Close storage comparison',
  'Twice the space',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        grid(
          [
            ['Storage', 'Relative capacity'],
            ['256 GB', 'Base'],
            ['512 GB', 'Twice the space'],
          ],
          step + 1,
        ),
    ),
)

adapt(
  'dji',
  'Keep the frame and its capture settings together. Use a contact sheet to compare focal lengths without losing which camera took each shot.',
  '对照样片时把机身和镜头参数固定在各自照片下，当前场景单独标记。',
  'Compare shots',
  'Single frame',
  'Coast · Air 2',
  (step, active, control, base) =>
    active
      ? stack(
          row(control, tabs(step, 'Summit', 'Coast')),
          cols(
            stack(art('Summit · Studio 3', 0), '70 mm · f/2.8 · ISO 400'),
            stack(art('Coast · Air 2', 2), '24 mm · f/4 · ISO 100'),
          ),
          tag(step ? 'Current · Coast' : 'Current · Summit'),
        )
      : stack(base, control),
)

adapt(
  'ghost',
  'Separate test delivery from the subscriber count. Keep the full audience visibly pending after the editor receives the test.',
  '核对测试与正式收件范围，试发后订阅者投递数仍为零。',
  'Audit recipients',
  'Close audit',
  '0 of 1,208',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        grid([
          ['Audience', 'Delivered'],
          ['Editor', step ? '1 of 1' : '0 of 1'],
          ['Subscribers', '0 of 1,208'],
        ]),
    ),
)

adapt(
  'hp',
  'Tie the package check to model and OS together. Update the package identifier when the model changes so old downloads cannot carry over.',
  '型号与系统共同决定驱动包，换机后复核包名，防止沿用旧下载。',
  'Verify package',
  'Close package check',
  '13 → 13A',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active && tag(step ? '14 → 14B' : '13 → 13A')),
      active && label('Desktop OS 5 · Matching package'),
    ),
)

adapt(
  'ibm',
  'Keep task names as the row entry and compare planned versus remaining work by model. Leave editing out of running rows.',
  '用任务名进入详情，在表格原位切换剩余题数。运行中不放编辑和删除入口。',
  'Show remaining questions',
  'Show progress',
  '8 left',
  (step, active, control, base) =>
    stack(
      row(control, label('Mobile sampling · UTC')),
      active
        ? base
            .replace('Latest batch', 'Remaining')
            .replace('4 / 12 · Running', '8 left · Running')
            .replace('8 / 8 · Complete', '0 left · Complete')
        : base,
    ),
)

adapt(
  'nvidia',
  'Calculate a frame-rate gap only at matched resolution. Suspend the result while showing why a mixed-resolution ranking would mislead.',
  '同分辨率才显示帧率差，切到 4K 后立即撤下旧差值并说明条件不一致。',
  'Calculate FPS gap',
  'Hide gap',
  '9 fps',
  (step, active, control, base) =>
    stack(base, row(control, active && tag(step ? 'Match resolutions first' : 'Studio A leads by 9 fps'))),
)

adapt(
  'oura',
  'Pair the visual week with a count of recorded days. Retain the missing day in the sequence and exclude it from coverage.',
  '用覆盖天数解释缺测，周三仍占原位置，缺失值不会按零计算。',
  'Check coverage',
  'Close coverage',
  '7 of 7 days',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        stat(
          'Coverage · Recorded days',
          step ? '6 of 7 days · Wednesday excluded' : '7 of 7 days',
          step ? 86 : 100,
        ),
    ),
)

adapt(
  'pinterest',
  'Inspect the Travel board without unmounting the gallery. Update membership immediately as the Harbor image is saved or removed.',
  '在瀑布流原位预览旅行收藏夹，保存和移除港口图时同步更新。',
  'Preview Travel board',
  'Close board',
  'No Harbor pin',
  (step, active, control, base) =>
    stack(row(control, active && tag(step ? 'Travel · Harbor' : 'No Harbor pin')), base),
)

adapt(
  'playstation',
  'Let a buyer focus on edition differences. Preserve hardware selection and explain when the extra content cannot run.',
  '比较版本时隐藏相同内容，切换旧主机后不能把不兼容扩展算成增值内容。',
  'Edition differences',
  'Full contents',
  'Expansion only',
  (step, active, control, base) =>
    stack(
      row(control, active && tag('Expansion only')),
      active ? base.replace(/<div role="row"[^>]*><span role="cell">Base title.*?<\/div>/, '') : base,
    ),
)

adapt(
  'spacex',
  'Attach a time conversion to the mission clock independently of video. Propagate schedule changes to both zones together.',
  '在暂停视频时也能查看北京时间，延期后两地时钟同步更新。',
  'Add Beijing time',
  'UTC only',
  '22:00',
  (step, active, control, base) =>
    stack(base, row(control, active && tag('June 14 · ' + (step ? '22:30' : '22:00') + ' Beijing · UTC+08'))),
)

adapt(
  'spotify',
  'Use a compact now-playing view while rearranging the queue. Preserve the playhead and cover identity throughout an undo.',
  '折叠封面后仍保留当前曲目与进度，重排或撤销只更新接下来播放的歌曲。',
  'Compact player',
  'Expand cover',
  'Now playing · Orbit',
  (step, active, control, base) =>
    active
      ? inset(
          row(control, tag('Now playing · Orbit · 01:12')),
          heading(step ? 'Next · Echo' : 'Next · Iris'),
          label(step ? '03 · Iris' : '03 · Echo'),
          flip(step, 'Move Echo to next', 'Undo move'),
        )
      : stack(base, control),
)

adapt(
  'suno',
  'Offer a common zero point for auditioning takes of unequal length. Restore the original listening position only within the current duration.',
  '从同一起点比对两段试听，返回原进度时限制在当前版本时长内。',
  'Audition from start',
  'Restore playhead',
  '00:00 / 01:00',
  (step, active, control, base) =>
    stack(
      control,
      active
        ? stack(
            tabs(step, 'Take A', 'Take B'),
            heading('Night train · Instrumental'),
            wave(step + 3, 0),
            label(step ? '00:00 / 00:24' : '00:00 / 01:00'),
          )
        : base,
    ),
)

adapt(
  'theverge',
  'Pin a story by its publication time in the reading list. Keep it reachable even as the large cover headline changes.',
  '把时间流中正在看的文章加入稍后阅读，头条更新时保留原标题与时间。',
  'Save 09:18 story',
  'Remove saved story',
  'Saved · 09:18',
  (step, active, control, base) =>
    stack(active ? base.replace('Reading · 09:18', 'Saved · 09:18') : base, control),
)

adapt(
  'threads',
  'Attach the composer to Robin’s reply. Keep the author and the in-progress text together when older replies expand above it.',
  '把回复框绑定 Robin，展开上方旧回复后保留收件人和草稿。',
  'Reply to Robin',
  'Hide reply',
  'Draft for Robin',
  (step, active, control, base) => stack(base, control, active && field('Draft for Robin', '')),
)

adapt(
  'uber',
  'Offer a textual pickup card keyed to the active gate. Recompute the landmark and direction on entrance change before sharing.',
  '按当前入口生成可读上车说明，切换后同步更新方向、站点和地标。',
  'Preview pickup note',
  'Return to map',
  'West · Bus stop',
  (step, active, control, base) =>
    active
      ? inset(
          control,
          heading('Central Station · 44 Market Street'),
          tabs(step, 'West entrance', 'East entrance'),
          lead(step ? 'Gate E · East · Taxi lane' : 'Gate A · West · Bus stop'),
        )
      : stack(base, control),
)

adapt(
  'vodafone',
  'Compare cycles as signed changes in each allowance’s own unit. Reverse the signs when the selected period changes.',
  '按各自单位计算与另一周期的差值，切换月份后同步翻转差值方向。',
  'Compare cycles',
  'Single cycle',
  '−14 GB',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        row(
          tag(step ? 'May minus April' : 'April minus May'),
          ...['14 GB data', '48 min calls', '4 GB roaming'].map((v) => tag((step ? '+' : '−') + v)),
        ),
    ),
)

adapt(
  'wired',
  'Bring the weekly increase into the paragraph. Keep the exhibit reachable for readers who want to verify the subtraction for each corridor.',
  '在原段落核对每周班次增量，展开图表后可对照两条线路的原始年份数据。',
  'Compare growth',
  'Hide growth',
  'North +13',
  (step, active, control, base) =>
    inset(base, row(control, active && tag('North +13 · West +4 weekly services'))),
)
