route('algolia', {
  format: 'desk',
  goal: 'A merchandiser needs to know who loses visibility when a title boost promotes one product.',
  exercise: '显示位次变化，调高标题权重，找出上升两位的结果，再恢复原排序。',
  steps: [['Show movement'], ['Boost title', 'Moved up 2'], ['Use baseline', 'No rank changes']],
  first: true,
  render: () => compareValues('Trail bag · position', '03', '01'),
})

route('circleci', {
  format: 'desk',
  goal: 'A CI maintainer needs to decide whether a passing retry erased evidence of a flaky checkout test.',
  exercise: '固定首轮日志，重跑同一提交，确认两次结果共存，回到第一次。',
  steps: [['Pin first log'], ['Run again', 'Attempt 2 passed'], ['View first attempt', 'Attempt 1']],
  first: true,
  render: () => trail('20dc', 'Timeout', 'Retry passed', 2),
})

route('clickhouse', {
  format: 'desk',
  goal: 'A query analyst needs to separate elapsed time from scan volume without switching the query under inspection.',
  exercise: '按扫描量重排，对比 q93 与 q71，再按耗时还原，核对选中项。',
  steps: [['Sort by rows'], ['Compare with q93', '67 M more'], ['Sort by time', 'Selected q71']],
  first: true,
  render: () => bars('M rows', ['q71', 31], ['q93', 98]),
})

route('composio', {
  format: 'focus',
  goal: 'A workspace owner wants to back out of a calendar authorization without granting even partial access.',
  exercise: '检查读取范围，取消授权，重新查看账号，核对实际授权状态。',
  steps: [['Review permission scope'], ['Cancel authorization', 'Disconnected'], ['Review access']],
  render: () => facts('Requested', 'Calendar read', 'Granted', 'None'),
})

route('databricks', {
  format: 'manual',
  goal: 'A steward investigating a sales discrepancy needs the exact raw ancestor of a cleaned table.',
  exercise: '追到原始订单，查看两段作业，再回到清洗表第四版核对路径。',
  steps: [
    ['Trace upstream'],
    ['Show job path', 'orders_raw@v2'],
    ['Back to clean_orders · v4', 'clean_orders'],
  ],
  first: true,
  render: () => trail('orders_raw · v2', 'Job 12', 'clean_orders · v4', 0),
})

route('docker', {
  format: 'manual',
  goal: 'A developer pulling a sample image for an ARM laptop needs its matching immutable digest.',
  exercise: '先核对目标架构，切到 ARM64，再回 AMD64，检查摘要和命令始终对应。',
  steps: [['Inspect target'], ['ARM64', '1f9d'], ['AMD64', '7c23']],
  first: true,
  render: () => facts('Platform', 'linux/arm64', 'Tag', 'v4', 'Digest prefix', '1f9d'),
})

route('hashicorp', {
  format: 'desk',
  goal: 'An operator needs to isolate destructive plan entries while retaining the total scope of a staging change.',
  exercise: '只看删除项，确认资源所属环境，再回到完整计划清点三类变更。',
  steps: [['Removals only'], ['Review removal', 'cache.legacy'], ['All changes', '1 add']],
  first: true,
  render: () => measure('Destructive changes', 1, 3, 'staging plan'),
})

route('mixpanel', {
  format: 'desk',
  goal: 'A growth analyst needs to compare abandonment across cohorts of unequal sizes.',
  exercise: '看流失人数，切换到回访用户，核对七天窗口和分母，再切回。',
  steps: [['Show drop-offs'], ['Returning', '96 / 120'], ['New visitors', '240 before start']],
  render: () => bars('visitors', ['Visited', 120], ['Started', 108], ['Completed', 96]),
})

route('mongodb', {
  format: 'manual',
  goal: 'A developer needs to identify the second shipping item without accidentally addressing the first object.',
  exercise: '展开第二项，切为 JSON Pointer，收起再展开，核对数组下标和城市。',
  steps: [
    ['Expand item 1'],
    ['Use JSON Pointer', 'items/1/city'],
    ['Use dot path'],
    ['Collapse'],
    ['Expand item 1', 'Oslo'],
  ],
  first: true,
  render: () => trail('order_190', 'items[1]', 'city', 2),
})

route('netlify', {
  format: 'spread',
  goal: 'A reviewer writing feedback must keep the preview attached to the build originally inspected.',
  exercise: '先在 41 上写批注，再让 42 完成，确认原预览和批注归属后重放。',
  steps: [['Annotate build 41'], ['Finish newer build', 'Review for #41'], ['Replay build']],
  first: true,
  render: () => facts('Review target', '#41', 'Latest available', '#42'),
})

route('oracle', {
  format: 'desk',
  goal: 'An accounts clerk wants to reconcile a cable invoice with the quantity actually received.',
  exercise: '只看例外，查看收货凭证，再关闭凭证核对缺口是否仍有四件。',
  steps: [['Only exceptions'], ['Inspect mismatch', 'Receipt R-12'], ['Close receipt', '4 cables']],
  after: '[role=table]',
  render: () => measure('Cables received', 12, 16, 'ordered and billed'),
})

route('planetscale', {
  format: 'desk',
  goal: 'A schema reviewer needs to catch a change that becomes destructive when branch direction reverses.',
  exercise: '查看两侧字段，交换源与目标，解释删除风险，再恢复方向。',
  steps: [['Compare schemas'], ['Swap branches', 'DROP COLUMN'], ['Reset branches', 'region absent']],
  first: true,
  render: () => trail('feature', 'Remove region', 'main', 1),
})

route('posthog', {
  format: 'spread',
  goal: 'A researcher needs to inspect a checkout error without moving an earlier bookmark.',
  exercise: '标记六秒处，定位四十二秒的错误，返回后核对标记仍属原时刻。',
  steps: [['Bookmark 00:06'], ['Inspect error', '00:42 paused'], ['Return to start', 'Saved · 00:06']],
  after: '.art',
  render: () => facts('Inspection', '00:42', 'Field', 'Postal code', 'Playback', 'Paused'),
})

route('prisma', {
  format: 'manual',
  goal: 'A developer following a self-referencing manager relation needs to return by record identity.',
  exercise: '展示记录编号，向上跟随一次，再回到 Kai，确认重复模型没有混淆层级。',
  steps: [['Trace record IDs'], ['Follow manager', 'Morgan #302'], ['Back to Kai', 'Kai #117']],
  first: true,
  render: () => trail('User', 'Kai #117', 'Morgan #302', 2),
})

route('sanity', {
  format: 'spread',
  goal: 'An editor waiting for two previews needs to know which revision is safe to review.',
  exercise: '模拟旧预览迟到，查看请求记录，重放并确认新版标题不回退。',
  steps: [['Receive late preview'], ['Trace requests', 'v18 → displayed'], ['Replay']],
  first: true,
  render: () => facts('Visible', 'v18', 'Discarded', 'v17', 'Reason', 'Older revision'),
})

route('sentry', {
  format: 'desk',
  goal: 'An incident lead needs to distinguish the noisiest exception from the one affecting the most people.',
  exercise: '比较影响范围，按用户重排，再按事件恢复，分别找出两个第一名。',
  steps: [['Compare impact'], ['Sort by users', '42 users'], ['Sort by events', '420 events']],
  first: true,
  render: () => bars('users', ['Upload', 42], ['Login', 6]),
})

route('snowflake', {
  format: 'desk',
  goal: 'A warehouse analyst reconciling overnight usage needs to place a spike on the right local day.',
  exercise: '展开跨日峰值，切到东八区再切回，核对时间变动和用量不变。',
  steps: [['Inspect spike'], ['Use UTC+08', '07:45'], ['Return to UTC', 'May 03']],
  render: (state) =>
    bars(
      'units',
      ...(state.alternate
        ? [
            ['06:00', 2],
            ['07:00', 9],
            ['08:00', 7],
          ]
        : [
            ['22:00', 2],
            ['23:00', 9],
            ['00:00', 7],
          ]),
    ),
})

route('supabase', {
  format: 'desk',
  goal: 'An administrator editing a city must keep the draft on its original row after the grid reverses.',
  exercise: '检查第七行草稿，倒序排列再恢复，核对待保存的城市与主键。',
  steps: [['Review row #7'], ['Reverse sort', 'Pending · #7'], ['Ascending order', 'Oslo']],
  after: '[role=table]',
  render: () =>
    compareValues(
      'City draft · #7',
      'Oslo',
      drafts.has('City · draft') ? drafts.get('City · draft') || 'Empty city' : 'Bergen',
    ),
})
