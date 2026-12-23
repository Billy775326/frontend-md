route('airtable', {
  format: 'desk',
  goal: 'An editor moves between a grid and gallery while approving a single asset.',
  exercise: '批准 Orbit，切为画廊，撤回批准，再回表格核对记录编号。',
  steps: [['Approve Orbit'], ['Gallery', '#31 · Approved'], ['Undo approval'], ['Grid']],
  first: true,
  render: () => facts('Selection', 'Orbit #31', 'View', 'Gallery', 'Record count', '2'),
})

route('clay', {
  format: 'desk',
  goal: 'A data steward wants to retain a trusted city while accepting new company information.',
  exercise: '只看冲突，保留原城市，再次审阅，核对团队规模没有被丢弃。',
  steps: [['Conflicts only'], ['Keep original city', 'All resolved'], ['Review again', '1 conflict']],
  after: '[role=table]',
  render: () => compareValues('Rejected suggestion → retained city', 'Lisbon', 'Porto'),
})

route('dribbble', {
  format: 'stage',
  goal: 'A curator building a shortlist wants to check the author without losing a second saved design.',
  exercise: '收藏 Orbit，查看 Arun 的作品集，再返回并取消这次收藏。',
  steps: [['Save Orbit'], ['View Arun', '2 saved'], ['Back to results'], ['Remove Orbit']],
  first: true,
  render: () => measure('Saved designs', 2, 2, 'including Orbit'),
})

route('figma', {
  format: 'stage',
  goal: 'A collaborator needs to resolve one comment on a heading at high zoom and find it again.',
  exercise: '放大到第三条批注，解决后缩回画板，再打开同一条。',
  steps: [['Zoom to pin 3'], ['Resolve pin 03', '03 ✓'], ['Fit artboard'], ['Reopen pin 03']],
  first: true,
  render: () => facts('Anchor', 'Heading', 'Pin', '03', 'Magnification', '200%'),
})

function widthRuler(width) {
  const delta = width - 800
  const percent = width / 8
  const change = delta ? ' · ' + (delta < 0 ? '−' : '+') + Math.abs(delta) + ' px' : ''
  return stat('Requested width', percent + '% of desktop' + change, Math.min(percent, 100))
}

route('framer', {
  format: 'stage',
  goal: 'A designer investigating an intermediate layout needs a reference width and the difference in pixels.',
  exercise: '打开桌面对照，选 624 像素，再恢复 800，核对比例。',
  steps: [['Compare to desktop'], ['Set 624 px', '78%'], ['Use 800 px', '100%']],
  first: true,
  render: (state) =>
    '<form class="frame-size"><label>Width in pixels <input type="number" required min="240" max="1600" value="' +
    (state.flow.width ?? 624) +
    '"></label> <button>Apply width</button></form>',
  mount(surface, state) {
    surface.querySelector('form').onsubmit = (event) => {
      event.preventDefault()
      state.flow.width = event.target.querySelector('input').valueAsNumber
      draw()
      scene.querySelector('.frame-size input').focus()
    }
  },
})

route('miro', {
  format: 'stage',
  goal: 'A workshop host needs a vote to follow an idea even after cards trade places.',
  exercise: '投给 B，移到第一格，撤回一票再还原布局，核对票没有留在位置上。',
  steps: [['Vote for B'], ['Move idea B', 'B · 5 votes'], ['Withdraw vote', 'B · 4 votes'], ['Undo move']],
  first: true,
  render: (state) => bars('votes', ['B', state.alternate ? 5 : 4], ['A', 1]),
})

route('sketch', {
  format: 'spread',
  goal: 'A component designer needs to reset copy while preserving an intentional icon override.',
  exercise: '恢复标签，再单独重置间距，恢复间距后确认图标与标签。',
  steps: [
    ['Reset label'],
    ['Reset padding', 'Icon kept'],
    ['Restore padding', 'Label restored'],
    ['Restore label override'],
  ],
  render: (state) => facts('Label', 'Master', 'Icon', 'Local', 'Padding', state.alternate ? 'Master' : 'Local'),
})

route('webflow', {
  format: 'spread',
  goal: 'A publisher needs to fix the title while keeping separate caption and footer problems visible.',
  exercise: '先定位图注问题，修复标题，确认仍有两个阻塞项，再关掉图注编辑。',
  steps: [['Inspect image 01'], ['Fix missing title', '2 blockers left'], ['Close image field']],
  first: true,
  render: () => measure('Checks resolved', 1, 3, 'two blockers remain'),
})
