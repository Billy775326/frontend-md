route('1win', {
  format: 'desk',
  goal: 'A spectator following one pitch needs to stay on that fixture when another score changes.',
  exercise: '刷新比分，锁定二号场地，重放开场数据，确认关注对象没有跟随名次移动。',
  steps: [['Refresh scores'], ['Follow pitch 02', 'Pitch 02'], ['Replay scores']],
  first: true,
  render: (state) => (state.alternate ? '' : hint('Score refresh · Match selection follows the pitch number')),
})

route('aljazeera', {
  format: 'letter',
  goal: 'A commuter reading an earlier dispatch wants to see what happened next without losing the update they were reading.',
  exercise: '标记十点半消息，载入三条更新，找回标记并收起新增内容。',
  steps: [['Mark 10:30'], ['Show 3 updates', 'Marked · 10:30'], ['Hide new entries', 'Marked']],
  first: true,
  render: () => trail('10:33', '10:38', '10:45', 2),
})

route('dji', {
  format: 'stage',
  goal: 'A videographer choosing a coastal shot needs the lens details that belong to that frame.',
  exercise: '切到海岸画面，对照两台设备，回到山顶检查镜头和曝光值。',
  steps: [['Coast'], ['Compare shots', 'Coast · Air 2'], ['Summit']],
  first: true,
  render: () => facts('Air 2', 'Coast', 'Lens', '24 mm', 'Exposure', 'f/4 · ISO 100'),
})

route('ghost', {
  format: 'letter',
  goal: 'An editor testing a newsletter needs confirmation that subscribers have yet to receive it.',
  exercise: '发送测试邮件，核对正式受众计数，再重置测试。',
  steps: [['Send test'], ['Audit recipients', '0 of 1,208'], ['Close audit'], ['Reset test']],
  render: () => measure('Subscribers reached', 0, 1208, 'editor test only'),
})

route('hp', {
  format: 'spread',
  goal: 'A technician needs the driver for a visually similar laptop with a different model number.',
  exercise: '核对十三代驱动，改选十四代，确认系统和包编号，切回检查旧值。',
  steps: [['Verify package'], ['Studio 14', '14 → 14B'], ['Studio 13', '13 → 13A']],
  first: true,
  render: () => trail('Studio 14', 'Desktop OS 5', 'Driver 14B', 2),
})

route('nvidia', {
  format: 'stage',
  goal: 'A workstation buyer wants to compare frame rates without rewarding a lower resolution.',
  exercise: '先算差距，切换到不同分辨率，确认排名暂停，再恢复相同条件。',
  steps: [['Calculate FPS gap'], ['Compare 4K', 'Different resolutions'], ['Match resolution', '9 fps']],
  first: true,
  render: () => facts('Studio A', '1080p', 'Studio B', '4K', 'Ranking', 'Paused'),
})

route('oura', {
  format: 'focus',
  goal: 'A wearer reviewing a week wants to tell a missing recording from a measured low point.',
  exercise: '移除周三记录，查覆盖天数，恢复后检查空缺已填。',
  steps: [['Remove Wednesday'], ['Check coverage', '6 of 7'], ['Restore reading', '7 of 7']],
  render: () => measure('Recorded days', 6, 7, 'Wednesday has no sample'),
})

route('pinterest', {
  format: 'stage',
  goal: 'A traveler collecting inspiration needs to verify that Harbor reached the intended board.',
  exercise: '查看旅行画板，返回保存海港图，再次查看，撤销后确认画板内容。',
  steps: [
    ['Preview Travel board'],
    ['Close board'],
    ['Save to Travel'],
    ['Preview Travel board', 'Travel · Harbor'],
    ['Undo save', 'No Harbor'],
  ],
  first: true,
  render: (state) => (state.alternate ? '' : trail('Harbor', 'Travel', 'Saved', 1)),
})

route('playstation', {
  format: 'spread',
  goal: 'A returning player wants to know whether a premium edition includes usable content on an older console.',
  exercise: '只看版本差别，换成旧主机，核对扩展支持情况，再切回。',
  steps: [['Edition differences'], ['Previous console', 'Expansion unavailable'], ['Current console']],
  render: () => choice('Previous console', 'Core', 'Base content', 'Deluxe', 'Expansion unsupported'),
})

route('spacex', {
  format: 'stage',
  goal: 'A viewer following a delayed launch needs to update a local reminder without resuming video.',
  exercise: '显示北京时间，模拟延后半小时，再查看原时间并核对两个时区。',
  steps: [['Add Beijing time'], ['Delay 30 min', '22:30'], ['View original time', '22:00']],
  first: true,
  render: () => trail('14:00 UTC', '+30 min', '14:30 UTC', 2),
})

route('spotify', {
  format: 'stage',
  goal: 'A listener wants Echo next without restarting Orbit.',
  exercise: '缩起播放器，把 Echo 提到下一首，撤销后检查播放位置。',
  steps: [['Compact player'], ['Move Echo to next', '01:12'], ['Undo move', '01:12']],
  render: () => trail('Orbit · 01:12', 'Echo', 'Iris', 0),
})

route('suno', {
  format: 'stage',
  goal: 'A songwriter switching takes needs a valid time inside the shorter recording.',
  exercise: '切到短版本，核对播放头截断位置，从头试听，再恢复进度。',
  steps: [['Take B'], ['Audition from start', '00:00 / 00:24'], ['Restore playhead', 'Clamped']],
  render: (state) => measure('Take B', state.alternate ? 0 : 24, 24, 'seconds'),
})

route('theverge', {
  format: 'letter',
  goal: 'A reader saving a morning story wants to find it after the lead changes.',
  exercise: '收藏九点十八分文章，刷新头条，找回收藏并还原旧版头条。',
  steps: [['Save 09:18 story'], ['Refresh lead', 'Saved · 09:18'], ['Older lead']],
  first: true,
  render: () => hint('Late edition · Only the lead changed. Earlier stories retain their publication times.'),
})

route('threads', {
  format: 'letter',
  goal: 'A participant replying to Robin wants to read older contributions without retargeting the draft.',
  exercise: '起草给 Robin 的回复，展开前文再收起，核对草稿对象。',
  steps: [
    ['Reply to Robin'],
    ['Show earlier replies', 'Draft for Robin'],
    ['Hide earlier replies', 'Draft for Robin'],
  ],
  first: true,
  render: () => trail('Eli', 'Earlier replies', 'Robin selected', 2),
})

route('uber', {
  format: 'focus',
  goal: 'A rider at a station needs a pickup gate identifiable from words as well as the map.',
  exercise: '切到东门，预览接车说明，再切到西门确认路标和地址。',
  steps: [['East entrance'], ['Preview pickup note', 'Taxi lane'], ['West entrance', 'Bus stop']],
  first: true,
  render: () => facts('Station', 'Central', 'Gate', 'E', 'Meeting point', 'Taxi lane'),
})

route('vodafone', {
  format: 'spread',
  goal: 'A subscriber comparing cycles wants to distinguish remaining roaming data from domestic allowance.',
  exercise: '切到五月，查看两期差异，再回四月核对变化方向和单位。',
  steps: [['May cycle'], ['Compare cycles', '+14 GB'], ['April cycle', '−14 GB']],
  render: () => choice('Allowance after switch', 'Domestic data', '18 GB', 'Roaming', '5 GB'),
})

route('wired', {
  format: 'letter',
  goal: 'A reader checking a magazine claim needs to return to the paragraph after consulting raw values.',
  exercise: '打开图三，核对北区增长，再回到引文段落。',
  steps: [['Open exhibit 3'], ['Compare growth', 'North +13'], ['Hide growth'], ['Return to paragraph']],
  first: true,
  render: () => trail('Feature', 'Section 03', 'Exhibit 3', 2),
})
