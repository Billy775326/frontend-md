route('character', {
  format: 'stage',
  goal: 'A curious visitor wants a local tea recommendation before deciding whether the conversation merits an account.',
  exercise: '选吃喝话题，追问后尝试保存，取消登录，换到清晨再回来看追问。',
  steps: [
    ['Local flavors'],
    ['Ask Mika for a tip'],
    ['Keep conversation'],
    ['Keep exploring'],
    ['Morning walks'],
    ['Local flavors', 'Mika suggests'],
  ],
  after: '.conversation',
  render: () => hint('Guest session · Closing this prompt keeps the conversation on this page.'),
})

route('cohere', {
  format: 'desk',
  goal: 'A retrieval lead must decide whether a win on manuals warrants switching the support index.',
  exercise: '比较手册召回率，切到工单，解释为什么没有赢家，再切回核对分差。',
  steps: [
    ['Compare recall'],
    ['Support tickets', 'No paired score'],
    ['Product manuals', '3 percentage points'],
  ],
  after: '[role=table]',
  render: () => measure('Paired runs on support tickets', 1, 2, 'Run B has no evaluation'),
})

route('deepseek', {
  format: 'focus',
  goal: 'A commuter on intermittent Wi-Fi needs to revise a question after losing the connection without sending it twice.',
  exercise: '保存初稿，尝试发送，离线时改写再重试，分清本地排队和已收到回答。',
  steps: [['Save a draft here'], ['Send question'], ['Retry', 'Queued locally']],
  after: '.box',
  render: () => trail('Composed', 'Offline', 'Delivery pending', 1),
})

route('elevenlabs', {
  format: 'focus',
  goal: 'A producer is casting two narrators against the same final phrase and needs the voices aligned in time.',
  exercise: '跳到尾句，交替试听 June 与 Rowan，核对切换前后时间，再回到第八秒。',
  steps: [['Jump to final phrase'], ['June'], ['Rowan', 'Rowan · 00:16'], ['Return to 00:08', '00:08']],
  after: '.wave',
  render: (state) => measure('June · playhead', state.alternate ? 16 : 8, 20, 'seconds'),
})

route('gemini', {
  format: 'focus',
  goal: 'A researcher can proceed with the report alone but needs to distinguish omitting a chart from fixing its upload.',
  exercise: '移除失败图表，检查报告仍在，再恢复附件并只重试图表。',
  steps: [['Remove chart.png'], ['Restore failed attachment'], ['Retry chart.png', 'chart.png · Ready']],
  after: '.box',
  render: () => facts('Included', 'report.pdf', 'Omitted', 'chart.png'),
})

route('huggingface', {
  format: 'manual',
  goal: 'An ML engineer needs a reproducible import for one of two identically named classification models.',
  exercise: '预览导入，切换到 field 所有者，核对修订，再切回原仓库。',
  steps: [['Preview pinned import'], ['field/atlas', 'b22'], ['studio/atlas', 'a19']],
  after: 'pre',
  render: () => facts('Owner', 'field', 'Revision', 'b22', 'License', 'MIT'),
})

route('jobright', {
  format: 'desk',
  goal: 'A candidate screening hybrid roles wants to reconsider a dismissal after checking evidence from a portfolio.',
  exercise: '检查无障碍作品匹配项，忽略职位，再撤销并确认匹配依据仍在。',
  steps: [['Check portfolio fit'], ['Dismiss'], ['Undo dismissal', 'Accessible forms']],
  first: true,
  render: () => hint('Hidden for this visit. Your portfolio and other applications are unchanged.'),
})

route('langchain', {
  format: 'desk',
  goal: 'An agent maintainer needs the slow invocation among three searches with the same display name.',
  exercise: '展开计时，定位第二次搜索，换到第三次再回来，核对调用标识和父级。',
  steps: [['Plot call times'], ['Search 02'], ['Search 03'], ['Search 02', 'span_b2']],
  first: true,
  render: () => trail('planner_9', 'span_b2', '415 ms', 1),
})

route('midjourney', {
  format: 'stage',
  goal: 'An art director must judge a horizon against the same reference crop while switching between two candidates.',
  exercise: '放大成对画面，换到候选 B，再缩回全图，核对参考图与两侧种子。',
  steps: [['Zoom pair'], ['Candidate B', 'Both crops'], ['Fit pair', 'Seed 78']],
  render: () =>
    choice(
      'Proof framing',
      'Square',
      '1:1 · Keep both edges',
      'Wide delivery',
      'Check the horizon again after cropping',
    ),
})

route('minimax', {
  format: 'spread',
  goal: 'A producer needs an uninterrupted twelve-second shot and cannot hide a shortfall with a cut.',
  exercise: '设定十二秒连续镜头，核对两种模型的余量，清除限定后说明谁仍然不够。',
  steps: [['Require 12 seconds'], ['Check 12 s shot', '3 s spare'], ['Hide shot check'], ['Clear duration']],
  first: true,
  render: () => facts('Required', '12 seconds', 'Edit allowance', 'One take only'),
})

route('mistral.ai', {
  format: 'spread',
  goal: 'An infrastructure buyer needs to identify who provisions hardware before choosing a hosting path.',
  exercise: '切换自托管，核对内存和磁盘，再选托管，确认清单改为区域要求。',
  steps: [['Self-managed'], ['Review requirements', '16 GB'], ['Hosted', 'Select region']],
  render: () =>
    checklist('Local readiness', '16 GB RAM available', '8 GB disk available', 'Hardware supported'),
})

route('ollama', {
  format: 'manual',
  goal: 'A new Linux user needs to distinguish obtaining a package from verifying the installed version.',
  exercise: '先看示例输出，切换到 Linux，核对软件包和验证命令，再回到 macOS。',
  steps: [
    ['Check sample output'],
    ['Linux', 'Linux package'],
    ['Check sample output'],
    ['Clear check'],
    ['macOS'],
  ],
  first: true,
  render: () => trail('Linux package', 'Install locally', 'Verify separately', 0),
})

route('openai', {
  format: 'letter',
  goal: 'A returning policy reader wants to open a water report without losing the year and format they used to find it.',
  exercise: '只看报告，阅读水资源文章，回到档案核对年份和条数，再取消筛选。',
  steps: [
    ['Reports only'],
    ['Read Water and cities', 'How small districts'],
    ['Back to archive', '1 report'],
    ['All formats'],
  ],
  first: true,
  render: (state) => (state.alternate ? '' : hint('Archive selection · Research / Reports / 2025')),
})

route('opencode.ai', {
  format: 'manual',
  goal: 'A terminal novice wants to paste an inspection command without its prompt or the sample output.',
  exercise: '查看格式参数，只保留命令一行，恢复记录，核对输出没有混入命令。',
  steps: [['Explain --format'], ['Show command only', '1 line'], ['Show transcript', 'Single JSON object']],
  after: 'pre',
  render: () => facts('Executable', 'sample', 'Subcommand', 'inspect', 'Format', 'json'),
})

route('perplexity', {
  format: 'letter',
  goal: 'A student writing about leaf color needs to distinguish the claim about light from the claim about pigments.',
  exercise: '打开第二条证据，再核对第一条，收起后回到色素引用。',
  steps: [['[2] Leaf pigments'], ['[1] Daylight', 'Source 01'], ['Return to daylight'], ['Return to citation']],
  first: true,
  render: (state) => (state.alternate ? '' : hint('Reading claim 2 of 2 · Pigments in the leaf')),
})

route('replicate', {
  format: 'manual',
  goal: 'A designer tweaking a seed wants to send a colleague the parameters that produced the saved image.',
  exercise: '改变种子，对比快照与草稿，再还原并确认没有差异。',
  steps: [['Change seed to 92'], ['Diff parameters', '+ seed 92'], ['Revert to 41', 'No changes']],
  render: () =>
    choice('Reproduction target', 'Run 17', 'ridge:v3 · seed 41', 'Experiment', 'Unsaved · seed 92'),
})

route('runwayml', {
  format: 'stage',
  goal: 'A film editor must check that a six-second loop ends before the next shot.',
  exercise: '裁到四至十秒，预览循环，退出后恢复完整片段。',
  steps: [['Trim to selection'], ['Preview range', '04–10'], ['Exit range preview'], ['Restore full clip']],
  after: '.art',
  render: () => rangeReview('Scrub selection', 4, 10, 's'),
})

route('together.ai', {
  format: 'spread',
  goal: 'A capacity planner wants to compare two concurrency levels without confusing minute and hour rates.',
  exercise: '加倍并发，切为小时吞吐量，再重置场景并观察基线。',
  steps: [['Double concurrency'], ['Use hourly rates', '9,600'], ['Reset scenario', '4,800']],
  first: true,
  render: (state) =>
    state.alternate
      ? bars('per hour', ['Baseline', 4800], ['Scenario', 9600])
      : bars('per minute', ['Baseline', 80], ['Scenario', 160]),
})

route('v0', {
  format: 'stage',
  goal: 'A product owner needs to recover an earlier working preview without treating a failed build as the current version.',
  exercise: '比较可用版本，恢复 v1，切回 v2，确认失败的 v3 仍有记录。',
  steps: [['Compare with v1'], ['Restore v1', 'v1 restored'], ['Return to v2', 'v2']],
  first: true,
  render: () => trail('v3 failed', 'v1 restored', 'v2 available', 1),
})

route('voltagent', {
  format: 'manual',
  goal: 'An on-call engineer needs to read one timeout while the event stream continues.',
  exercise: '暂停定位超时，只看失败，取消筛选再恢复跟随。',
  steps: [['Pause and inspect'], ['Failures only', '1 timeout'], ['All events'], ['3 newer events · Resume']],
  first: true,
  render: () => facts('Pinned event', '09:12:44', 'Following', 'Paused', 'Waiting', '3 events'),
})

route('x.ai', {
  format: 'manual',
  goal: 'A client maintainer needs to know whether a string parser can survive an API upgrade.',
  exercise: '在旧版试跑字符串客户端，切换新版核对结构化返回，再切回旧版。',
  steps: [['Test string client'], ['v2.1', 'Structured replies'], ['v2.0', 'String accepted']],
  after: 'pre',
  render: () =>
    choice('Read response as', 'Plain string', 'Type mismatch · object returned', 'result.text', 'hello'),
})
