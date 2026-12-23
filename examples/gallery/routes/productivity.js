route('arc', {
  format: 'letter',
  goal: 'A subscriber reading a closure notice needs to find a deadline and leave with a usable export plan.',
  exercise: '跳到六月生效日，展开导出步骤，回到四月重读通知。',
  steps: [['Jump to June'], ['Show export steps', 'Open Settings'], ['Close steps'], ['Back to April']],
  first: true,
  render: () => trail('April notice', 'June 30', 'Migration', 1),
})

route('basecamp', {
  format: 'letter',
  goal: 'A teammate answering an overdue check-in needs to keep this week’s response private.',
  exercise: '先写本期草稿，再补答五月一日，撤销旧回复，核对五月八日草稿。',
  steps: [['Draft May 8 reply'], ['Reply to May 1', 'May 8 draft'], ['Undo reply', 'May 8 draft']],
  render: () => choice('Check-in history', 'May 1', 'Response recorded', 'May 8', 'Awaiting a reply'),
})

route('cal', {
  format: 'focus',
  goal: 'A coordinator in London scheduling with Tokyo needs to communicate the correct date across midnight.',
  exercise: '切换东京，核对两个日期，再回伦敦确认预约时刻没有改变。',
  steps: [['Tokyo'], ['Check both dates', 'Next day'], ['London']],
  first: true,
  render: () => trail('May 05 UTC', '+9 hours', 'May 06 JST', 2),
})

route('gamma', {
  format: 'spread',
  goal: 'A presenter moving a section needs its Timeline slide to remain second inside that section.',
  exercise: '先定位时间线，再上移整章并还原，观察章序改变而页序不变。',
  steps: [
    ['Locate Timeline'],
    ['Move section up', '01 / Launch / 02'],
    ['Move section down', '02 / Launch / 02'],
  ],
  render: () => trail('Launch', 'Overview', 'Timeline', 2),
})

route('gitbook', {
  format: 'letter',
  goal: 'A maintainer reading older documentation needs a valid ancestor when the selected topic is missing.',
  exercise: '切到旧版，打开导入概览，回到主题并恢复新版，核对原路径。',
  steps: [['Version 1'], ['Open Imports overview', 'overview · v1'], ['Return to topic'], ['Return to v2']],
  first: true,
  render: (state) => (state.alternate ? '' : trail('Guide', 'Imports', 'Topic missing in v1', 1)),
})

route('intercom', {
  format: 'spread',
  goal: 'A support agent reconsidering a handoff must keep the private summary separate from the customer reply.',
  exercise: '取消转交，预览客户会看到的内容，再回到转交界面核对草稿。',
  steps: [
    ['Cancel transfer'],
    ['Preview customer message', 'Unsent'],
    ['Back to handoff'],
    ['Review transfer'],
  ],
  first: true,
  render: (state) => (state.alternate ? '' : facts('Handoff', 'Canceled', 'Customer reply', 'Unsent')),
})

route('loom', {
  format: 'stage',
  goal: 'A teammate writing a comment wants to inspect a later frame without moving the original annotation.',
  exercise: '固定十六秒评论，跳到一分十秒，再回到评论时刻。',
  steps: [['Pin comment time'], ['Seek to 01:10', 'Pinned · 00:16'], ['Return to comment']],
  after: '.art',
  render: () => rangeReview('Inspect a second near the comment', 12, 20, 's · annotation fixed at 16 s'),
})

route('mintlify', {
  format: 'manual',
  goal: 'An integrator porting a request to Python needs the same result limit in both snippets.',
  exercise: '限制为十条，切到 Python，回 JavaScript，核对参数后恢复默认。',
  steps: [['Limit to 10'], ['Python', '10 documents'], ['JavaScript'], ['Restore 25']],
  first: true,
  render: () => facts('Client', 'Python', 'Method', 'GET', 'Path', '/documents'),
})

route('monday', {
  format: 'desk',
  goal: 'A project lead needs to distinguish a locally chosen status from a confirmed update.',
  exercise: '标记就绪，模拟保存失败，重回编辑，检查另一行状态未变化。',
  steps: [['Mark ready'], ['Simulate save failure', 'Save failed'], ['Retry editing', 'Ready']],
  render: (state) =>
    hint(
      state.alternate
        ? 'Anya · Retry the Preview change only.'
        : 'Preview belongs to Anya. Copy remains with Sam.',
    ),
})

route('notion', {
  format: 'letter',
  goal: 'A document owner nesting a launch plan needs to move its children as one subtree.',
  exercise: '先预览层级，缩进发布计划，再撤销，核对子项顺序。',
  steps: [['Preview hierarchy'], ['Indent launch', 'Applied'], ['Undo indent']],
  first: true,
  render: () => trail('Planning', 'Launch', '2 child blocks', 1),
})

route('resend', {
  format: 'desk',
  goal: 'A sender must retry a failed address without sending a duplicate to the successful recipient.',
  exercise: '先预览重试名单，再重试失败地址，重放后核对成功地址的次数。',
  steps: [['Preview retry list'], ['Retry failed recipient', 'Attempt 2 queued'], ['Replay delivery']],
  after: '[role=table]',
  render: () => facts('Delivered', '1 recipient', 'Queued', '1 recipient', 'Message', '#88'),
})

route('sap', {
  format: 'desk',
  goal: 'A delegated approver needs to determine the authority gap before routing a purchase.',
  exercise: '进入申请，计算超出额度的部分，返回队列前说明由谁处理。',
  steps: [['Review request'], ['Check approval gap', '$1,620'], ['Close calculation'], ['Return to queue']],
  first: true,
  render: () => trail('PO-48', 'Limit exceeded', 'Finance review', 1),
})

route('slack', {
  format: 'focus',
  goal: 'A contributor drafting two replies must know whether a message will reach the thread or the entire channel.',
  exercise: '预览第一条的频道分享，换到冲刺讨论，核对收件人，再回到发布计划。',
  steps: [
    ['Preview channel share'],
    ['Sprint notes', 'Thread 2'],
    ['Launch plan'],
    ['Preview channel share', 'Evan'],
  ],
  first: true,
  render: () => facts('Thread', 'Sprint notes', 'Author', 'Mina', 'Channel', '#product'),
})

route('todoist', {
  format: 'focus',
  goal: 'A writer uses Friday in the title of a recurring report without intending to set a due date.',
  exercise: '去掉自动日期，预览任务，恢复建议后核对标题中的 Friday 没有丢。',
  steps: [['Remove date'], ['Preview task', 'No due date'], ['Edit task'], ['Restore suggestion']],
  render: () => hint('Friday remains in the title. No reminder will be scheduled.'),
})

route('zapier', {
  format: 'desk',
  goal: 'An automation owner changes an input field and needs to know which downstream checks are stale.',
  exercise: '显示依赖，替换来源字段，找出暂停步骤，恢复测试过的映射。',
  steps: [['Trace dependencies'], ['Change source field', 'stale'], ['Restore tested mapping', 'Email → Map']],
  first: true,
  render: () => trail('Work email', 'Map needs retest', 'Notify paused', 1),
})
