route('bmw', {
  format: 'desk',
  goal: 'A shopper comparing two electric trims wants only differing equipment in a familiar unit.',
  exercise: '切换毫米，筛到差异项，回到全表后核对动力选择。',
  steps: [['Use millimetres'], ['Differences only', '457.2 mm'], ['Show all equipment', '508 mm']],
  first: true,
  render: (state) =>
    facts('Core', state.alternate ? '457.2 mm' : '18 in', 'Sport', state.alternate ? '508 mm' : '20 in'),
})

route('bmw-m', {
  format: 'stage',
  goal: 'A circuit analyst wants the second sector duration without confusing elapsed lap time with split time.',
  exercise: '定位第二段，显示分段计时，切回第一段核对边界。',
  steps: [['Sector 2'], ['Show splits', '28 seconds'], ['Sector 1', '34 seconds']],
  render: () => rangeReview('Sector 2 · lap second', 34, 62, 's'),
})

route('bugatti', {
  format: 'stage',
  goal: 'A collector inspecting an alloy detail wants to return to the same side view and marker.',
  exercise: '显示部件索引，检查前轮花纹，回侧视图核对相机编号。',
  steps: [['Show inspection key'], ['Inspect wheel', 'Front alloy'], ['Return to side profile', 'Camera 2']],
  first: true,
  render: () => trail('Camera 2', 'Front wheel', 'Alloy detail', 2),
})

route('ferrari', {
  format: 'letter',
  goal: 'A racing historian wants to read the correct Monza record with video turned off.',
  exercise: '打开文字档案，查 1984 年蒙扎记录，返回 1983 年再切回影像。',
  steps: [['Text archive'], ['1984 season', 'Monza · 1984'], ['1983 season'], ['Show film still']],
  first: true,
  render: () => facts('Season', '1984', 'Circuit', 'Monza'),
})

route('lamborghini', {
  format: 'stage',
  goal: 'A buyer needs to isolate paint color from lighting or angle changes.',
  exercise: '选冰川蓝，打开同角度对照，返回金色检查光照条件。',
  steps: [['Glacier blue'], ['Compare paints', 'Fixed lighting'], ['Solar gold'], ['Single car']],
  first: true,
  render: () => facts('Paint', 'Glacier blue', 'View', 'Side profile'),
})

route('renault', {
  format: 'spread',
  goal: 'A configurator user needs to understand what the touring package would replace before committing.',
  exercise: '选择旅行套件，比较轮组，取消替换后检查运动轮组仍在。',
  steps: [['Choose touring'], ['Compare wheel sets', 'Sport · Installed'], ['Cancel replacement', 'Sport']],
  first: true,
  render: () => compareValues('Proposed wheel change · awaiting decision', '19 in', '17 in'),
})

route('tesla', {
  format: 'stage',
  goal: 'A shopper revisiting paint wants to retain the compatible cabin and range choices.',
  exercise: '回到外观步骤，查看配置单，选红色，再核对座位和续航版本。',
  steps: [['Edit finish'], ['Review selections', 'Cabin · Five seats'], ['Use red', 'Five seats']],
  first: true,
  render: () => facts('Range', 'Long range', 'Cabin', 'Five seats', 'Editing', 'Finish'),
})
