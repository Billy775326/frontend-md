adapt(
  'algolia',
  'Keep the original ranks fixed and expose directional changes for all hits. A boost should reveal displaced products as well as the winner.',
  '按原排名对齐每项变化，调权后同时看出提升项和被挤下去的结果。',
  'Show movement',
  'Hide movement',
  'No rank changes',
  (step, active, control, base) =>
    stack(
      row(control, label('Preview versus baseline')),
      base,
      active &&
        (step ? row(tag('Day pack ↓1'), tag('Soft case ↓1'), tag('Trail bag ↑2')) : 'No rank changes'),
    ),
)

adapt(
  'circleci',
  'Pin the failed test output to the commit. Keep the timeout available after a passing rerun for comparison.',
  '把首轮失败输出钉在提交号下，重跑成功后仍能核对超时原因。',
  'Pin first log',
  'Unpin log',
  '20dc · Attempt 1',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active && code('20dc · Attempt 1\ncheckout.spec · Timeout waiting for order summary'),
    ),
)

adapt(
  'clickhouse',
  'Compare the largest scan with the longest duration by query ID. A pinned query must remain the reference when the sort changes.',
  '固定 q71，排序变化时按 ID 比较扫描量与耗时，避免把新首行当成原查询。',
  'Compare with q93',
  'Close query comparison',
  '67 M more rows',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active && tag('q93 · 67 M more rows')),
      active && cols(stat('q71 · 2.1 s', '31 M', 31), stat('q93 · 0.4 s', '98 M', 98)),
    ),
)

adapt(
  'composio',
  'Translate requested access into a read and write summary beside the target account. After cancellation show that neither permission was granted.',
  '按读写分解本次授权，取消后显示未授予任何权限，防止把申请当成已连接。',
  'Review permission scope',
  'Hide scope',
  'Read requested',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        grid([
          ['Calendar', 'Access'],
          ['Read', step ? 'None' : 'Read requested'],
          ['Write', 'None'],
        ]),
    ),
)

adapt(
  'databricks',
  'Turn the lineage path into a versioned job trace. Preserve the original dataset revision as earlier ancestors come into view.',
  '沿血缘逐层查任务，固定目标数据版本，返回上一层时收起更早的链路。',
  'Show job path',
  'Hide job path',
  '28 → sales_daily',
  (step, active, control, base) =>
    stack(
      control,
      active &&
        code(
          (step ? 'orders_raw@v2 → 12 → clean_orders@v4\n' : '') + 'clean_orders@v4 → 28 → sales_daily@v8',
        ),
      base,
    ),
)

adapt(
  'docker',
  'Inspect the architecture and digest as one pull target. Flag abbreviated digests as previews so the sample cannot be mistaken for a runnable command.',
  '架构和摘要成对核对，切换平台后更新两者，截断摘要只用于预览。',
  'Inspect target',
  'Close target',
  'amd64 · 7c23',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active && tag(step ? 'arm64 · 1f9d…' : 'amd64 · 7c23…')),
      active && label('Full digest required before use.'),
    ),
)

adapt(
  'hashicorp',
  'Keep the destructive resource name in a dedicated review line. Summarize the whole plan separately from the active filter.',
  '单独核对将删除的资源，筛选仅删除项时依然可见整体增改删数量。',
  'Review removal',
  'Close removal review',
  '1 add · 1 edit · 1 delete',
  (step, active, control, base) =>
    stack(
      row(control, active && tag('1 add · 1 edit · 1 delete')),
      active && quote(heading('Delete · cache.legacy'), 'Staging only · Plan unchanged'),
      base,
    ),
)

adapt(
  'mixpanel',
  'Show loss at each transition alongside overall conversion. Recalculate drop-offs from the selected cohort within the same seven days.',
  '按漏斗相邻步骤计算流失人数，切换访客群后分母和流失值一起变化。',
  'Show drop-offs',
  'Hide drop-offs',
  '240 before start',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        row(
          tag(step ? '12 before start' : '240 before start'),
          tag(step ? '12 before completion' : '180 before completion'),
        ),
    ),
)

adapt(
  'mongodb',
  'Switch the field path between dot syntax and JSON Pointer. Preserve the selected array position when descending into city.',
  '在点路径与 JSON Pointer 间切换，展开数组对象后保留下标与字段名。',
  'Use JSON Pointer',
  'Use dot path',
  '/items/1',
  (step, active, control, base) =>
    stack(
      row(control, tag(active ? '/items/1' + (step ? '/city' : '') : 'items[1]' + (step ? '.city' : ''))),
      base,
    ),
)

adapt(
  'netlify',
  'Record review notes against build 41. A newer build may announce readiness but must never inherit a draft for the older preview.',
  '验收意见绑定固定的构建 41，新构建就绪时不迁移草稿。',
  'Annotate build 41',
  'Hide review note',
  'Review for #41',
  (step, active, control, base) =>
    stack(base, control, active && note(field('Review for #41', ''), label('Local draft · Edition 41'))),
)

adapt(
  'oracle',
  'Restrict reconciliation to rows with unequal quantities. Show the outstanding unit count beside each exception before inspecting its receipt.',
  '只列出数量不一致的货品，带上差额再核对收货单，退出后恢复原清单。',
  'Only exceptions',
  'All items',
  '4 cables outstanding',
  (step, active, control, base) =>
    stack(
      row(control, active && tag('4 cables outstanding')),
      active ? base.replace(/<div role="row"[^>]*><span role="cell">Stand.*?<\/div>/, '') : base,
    ),
)

adapt(
  'planetscale',
  'Keep an explicit before and after schema beside the diff. Reversing branches must also reverse which side would lose values.',
  '在差异下核对源和目标字段，交换分支时列的存在状态和数据风险同时翻转。',
  'Compare schemas',
  'Hide schemas',
  'region absent',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        grid([
          ['Branch', 'orders'],
          ...(step
            ? [
                ['feature', 'region TEXT'],
                ['main', 'region absent'],
              ]
            : [
                ['main', 'region absent'],
                ['feature', 'region TEXT'],
              ]),
        ]),
    ),
)

adapt(
  'posthog',
  'Bookmark playback before seeking to the error. Offer a return to the captured time without forcing replay from the beginning.',
  '查错前记下当前时间，定位错误后仍可回到刚才的播放点。',
  'Bookmark 00:06',
  'Clear bookmark',
  'Saved · 00:06',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active && tag('Saved · 00:06'), active && step ? back('Resume at bookmark') : ''),
    ),
)

adapt(
  'prisma',
  'Label every hop by record ID and depth. A self-reference should extend the breadcrumb by one level, with a direct return to Kai.',
  '自引用关系按深度和记录编号逐级展开，可直接回到上一级用户。',
  'Trace record IDs',
  'Hide ID path',
  'Depth 1 · Kai',
  (step, active, control, base) =>
    stack(
      row(
        control,
        active && (step ? back('Depth 1 · Kai #117') : tag('Depth 1 · Kai #117')),
        active && step ? tag('Depth 2 · Morgan #302') : '',
      ),
      base,
    ),
)

adapt(
  'sanity',
  'Expose request order alongside the preview revision. When a stale response arrives, record the discard and retain the newer article.',
  '用请求记录核对返回顺序，迟到的旧预览标记为已丢弃，正文仍绑定新修订。',
  'Trace requests',
  'Close trace',
  'v18 → displayed',
  (step, active, control, base) =>
    stack(base, control, active && code('v18 → displayed\nv17 → ' + (step ? 'discarded' : 'pending'))),
)

adapt(
  'sentry',
  'Compare frequency against reach on separate scales. Keep the active stack tied to Login even if Upload moves to the first row.',
  '分别标出高频故障和受影响人数最多的故障，改排序时保留登录异常堆栈。',
  'Compare impact',
  'Close impact',
  'Widest reach',
  (step, active, control, base) =>
    stack(
      row(control, label('Peak by metric')),
      active &&
        cols(
          note('Most frequent', heading('Login · 420 events')),
          box('Widest reach', heading('Upload · 42 users')),
        ),
      base,
    ),
)

adapt(
  'snowflake',
  'Translate the whole cross-midnight interval to a single explicit offset. Keep the job ID and usage fixed while labels roll to the next date.',
  '对整段跨日数据统一换算时区，日期随偏移更新，任务号和用量不变。',
  'Use UTC+08',
  'Return to UTC',
  '06:00',
  (step, active, control, base) =>
    stack(
      control,
      active
        ? base
            .replace('22:00', '06:00')
            .replace('23:00', '07:00')
            .replace('00:00', '08:00')
            .replace('May 02 23:45 — May 03 00:15', 'May 03 07:45 — May 03 08:15')
            .replaceAll('UTC', 'UTC+08')
        : base,
    ),
)

adapt(
  'supabase',
  'Review the draft against the row primary key before saving. Keep the pending value tied to #7 even when Tokyo becomes the first record.',
  '保存前按主键核对修改，倒序后草稿仍指向 7 号记录，返回可继续编辑。',
  'Review row #7',
  'Edit draft',
  'Pending · #7',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        '<div data-preview>' +
          quote(heading('Pending · #7'), 'Oslo → ' + plain(drafts.get('City · draft') ?? 'Bergen')) +
          '</div>',
    ),
)
