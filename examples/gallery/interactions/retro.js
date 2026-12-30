adapt(
  'dell-1996',
  'Make the notebook code a direct keyboard destination from the colored directory. Retain text identification when imagery is unavailable.',
  '在彩色目录里可用键盘直接定位笔记本型号，关闭图片仍可核对分类。',
  'Find notebook',
  'Back to directory',
  'Notebook matched',
  () => {
    // Retain the catalogue format on return from a lookup.
    const labels = interactions.get('dell-1996')
    return computerDirectory(state, labels)
  },
)

adapt(
  'nintendo-2001',
  'Use a quiet text mode for the console menu. Preserve the selected media, its item code and duration or page count when artwork is hidden.',
  '切到纯文字菜单，保留当前媒体编号、时长或页数，不依赖动效辨认选中态。',
  'Text menu',
  'Show artwork',
  'Selected · Clips',
  (step, active, control, base) =>
    stack(
      control,
      active
        ? inset(
            tabs(step, 'Clips', 'Manuals'),
            tag(step ? 'Selected · Manuals' : 'Selected · Clips'),
            heading(step ? 'Guide 07 · Controller setup' : 'Clip 04 · Studio tour'),
            label(step ? '8 pages' : '3 min'),
          )
        : base,
    ),
)
