route('bitbucket', {
  format: 'desk',
  goal: 'A reviewer needs to know whether an approval still covers a changed timeout.',
  exercise: '载入新修订，对照已批的 45，再回到修订七确认批准边界。',
  steps: [['Load new revision'], ['Compare approved value', 'Approved baseline'], ['Compare revision 7']],
  first: true,
  render: () => compareValues('Timeout since approval', 45, 90),
})

route('cursor', {
  format: 'manual',
  goal: 'A developer accepts a numeric cleanup but must keep relative units in a stylesheet.',
  exercise: '拒绝单位修改，采纳数字修改，撤销数字后核对单位仍为 em。',
  steps: [
    ['Reject unit change'],
    ['Accept first change', 'All reviewed'],
    ['Undo first change', 'Unit retained'],
  ],
  first: true,
  render: (state) => code(state.alternate ? 'size: 12em' : 'size: 12em  /* unit change pending */'),
})

route('expo', {
  format: 'spread',
  goal: 'A tester preparing a device handoff needs the link to match the selected platform and internal channel.',
  exercise: '先准备 iOS 测试信息，切到 Android，核对构建号和链接，再切回。',
  steps: [['Prepare tester note'], ['Android', 'Internal · Android'], ['iOS', 'Internal · iOS']],
  first: true,
  render: () => checklist('Tester handoff', 'Android device', 'Internal channel', 'A-28 link verified'),
})

route('github', {
  format: 'spread',
  goal: 'A maintainer arriving through a link needs to understand what Jo verified in a resolved thread.',
  exercise: '展开回复，跳至 Jo，返回讨论并折叠，确认父问题仍在。',
  steps: [
    ['Reveal 2 replies'],
    ['Jump to Jo', 'Linked reply'],
    ['Return to thread'],
    ['Collapse resolved thread'],
  ],
  first: true,
  render: () => trail('Mira · question', 'Eli · change', 'Jo · verification', 2),
})

route('gitlab', {
  format: 'desk',
  goal: 'A release engineer wants to retry one broken test without rerunning a successful build.',
  exercise: '跟踪阻塞依赖，预览重跑范围，再取消并核对失败状态。',
  steps: [['Trace blockers'], ['Preview retry', '3 jobs'], ['Cancel retry', 'Tests → Docs']],
  render: () => facts('Reused', 'Build', 'Retry', 'Tests', 'Dependents', 'Docs and Package'),
})

route('jenkins', {
  format: 'desk',
  goal: 'A build owner wants a stable failure line while a log continues to grow.',
  exercise: '定位第 82 行并固定，返回最新日志，再用阶段入口核对文件名。',
  steps: [['Jump to error'], ['Pin failure'], ['Back to latest', '082 · missing'], ['Jump to error']],
  first: true,
  render: () => trail('Prepare', 'Unit tests · 082', 'Report pending', 1),
})

route('lovable', {
  format: 'focus',
  goal: 'A first-time builder needs an example of a good brief without sacrificing a half-written idea.',
  exercise: '试用园艺样例并查看提纲，回到自己的需求，核对提纲随之恢复。',
  steps: [
    ['Try a sample'],
    ['Review outline', 'Planting dates'],
    ['Return to editing'],
    ['Back to my brief'],
    ['Review outline', 'Reading list'],
  ],
  first: true,
  render: () => hint('Sample project · Your original brief is on hold'),
})

route('nuxt', {
  format: 'manual',
  goal: 'A maintainer upgrading a site must omit incompatible modules from the install command.',
  exercise: '整理可安装模块，换到第四版，核对旧图表为何缺席，再退回。',
  steps: [['Prepare compatible install'], ['Nuxt 4', 'Needs version 3'], ['Nuxt 3', 'legacy-charts']],
  first: true,
  render: () => measure('Compatible modules', 1, 2, 'Nuxt 4'),
})

route('raycast', {
  format: 'focus',
  goal: 'A keyboard user searching for cal wants to disambiguate a utility from a calendar before launch.',
  exercise: '预览计算器，返回候选，打开日历，再回到原搜索。',
  steps: [
    ['Preview calculator'],
    ['Back to matches'],
    ['Open calendar', 'Calendar opened'],
    ['Return to commands'],
  ],
  render: (state) => (state.alternate ? '' : hint('Return to commands to reuse the cal query.')),
})

route('replit', {
  format: 'manual',
  goal: 'A student needs to retry a busy port without creating a second development workspace.',
  exercise: '重试首次启动，检查两次端口记录，重现失败后核对环境编号。',
  steps: [['Retry first run'], ['Show launch history', 'Attempt 2'], ['Replay failure', 'Attempt 1']],
  first: true,
  render: () => trail('Workspace #8', 'Port 3001 busy', 'Port 3000 live', 2),
})

route('retool', {
  format: 'desk',
  goal: 'An operations builder wants to preview the scope of replacing a home address mapping with a billing field.',
  exercise: '切到开票城市，比较两行映射，再切回家庭城市核对原值。',
  steps: [['Billing city'], ['Compare city fields', 'Paris → Lyon'], ['Home city']],
  after: '[role=table]',
  render: () => facts('Source', 'Billing city', 'Rows affected', '2', 'Writes', '0'),
})

route('storybook', {
  format: 'spread',
  goal: 'A designer reporting an upload bug must share the failing state at the correct preview width.',
  exercise: '扩大画布，选错误变体，缩回窄屏，核对链接中仍然是错误状态。',
  steps: [['Use 640 px canvas'], ['Error variant', 'state=error&w=640'], ['Use 360 px canvas', 'w=360']],
  first: true,
  render: (state) =>
    facts('Story', 'Upload', 'Variant', 'Error', 'Canvas', state.alternate ? '640 px' : '360 px'),
})

route('superhuman', {
  format: 'letter',
  goal: 'A bookkeeper archives the last invoice and needs to know where it went before undoing.',
  exercise: '归档最后一封账单，在全部邮件确认位置，撤销并检查发件人。',
  steps: [['Archive'], ['Check All mail', 'Archived'], ['Undo archive', 'North Studio']],
  render: () => hint('Inbox empty · North Studio is still in All mail'),
})

route('svelte', {
  format: 'spread',
  goal: 'A learner wants to reset the counter example without resetting a separate greeting experiment.',
  exercise: '恢复计数器初值，预览问候语默认值，再找回自己的问候语和计数。',
  steps: [
    ['Reset counter'],
    ['Preview default greeting', 'Starter · Good morning'],
    ['Recover my greeting'],
    ['Restore local edits'],
  ],
  first: true,
  render: () => facts('Reset scope', 'Counter', 'Greeting', 'Independent draft'),
})

route('tailwindcss', {
  format: 'manual',
  goal: 'A layout author wants to predict exactly when one column becomes three.',
  exercise: '查看小屏离断点还有多远，转到宽屏，核对类名和断点差再缩回。',
  steps: [['Measure breakpoint'], ['Wide · 840 px', '72 px above'], ['Small · 360 px', '408 px below']],
  first: true,
  render: () => measure('Preview width', 840, 1024, 'px · md starts at 768'),
})

route('vercel', {
  format: 'manual',
  goal: 'A deployer needs to inspect a prior preview without changing the live commit.',
  exercise: '打开之前的构建并核对环境差异，退出预览后确认线上提交未变。',
  steps: [
    ['Inspect previous'],
    ['Compare environments', 'Live · a15d'],
    ['Close environment diff'],
    ['Close preview'],
  ],
  first: true,
  render: () => facts('Production', 'a15d', 'Reviewing', '71cb', 'Promotion', 'None'),
})

route('vite', {
  format: 'desk',
  goal: 'A performance engineer must identify the dominant plugin by share and verify its absolute cost.',
  exercise: '切换耗时占比，查看转换插件，再换回毫秒核对真实耗时。',
  steps: [['Show time shares'], ['Inspect transform', '420 ms'], ['Use durations', '420 ms']],
  render: () => bars('ms', ['Resolve', 82], ['Transform', 420], ['Emit', 48]),
})

route('warp', {
  format: 'manual',
  goal: 'A terminal user needs to verify the current working directory before reusing a test command.',
  exercise: '找回命令，比对目录，清空提示行，确认没有新执行记录。',
  steps: [['Recall command'], ['Compare folders', 'Directory changed'], ['Hide folder diff'], ['Clear prompt']],
  first: true,
  render: () => trail('History · atlas', 'Review · shore', 'Not executed', 1),
})
