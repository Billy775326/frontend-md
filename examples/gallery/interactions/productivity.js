adapt(
  'arc',
  'Turn the migration paragraph into a small export checklist. Keep its progress visible while moving between notice and deadline.',
  '把迁移步骤放在信件时间线里，切到截止日期时保留导出路径。',
  'Show export steps',
  'Close steps',
  '1 · Open Settings',
  (step, active, control, base) =>
    inset(
      base,
      control,
      active && quote(...['1 · Open Settings', '2 · Choose Library', '3 · Export saved pages'].map(label)),
    ),
)

adapt(
  'basecamp',
  'Keep one reply draft per check-in date. Answering the previous question must leave this week’s question and unfinished response intact.',
  '按日期隔离每周问答，补答上期后本周仍是未答，草稿可以接着写。',
  'Draft May 8 reply',
  'Hide May 8 draft',
  'May 8 draft',
  (step, active, control, base) =>
    stack(row(control, tag('Current check-in')), active && field('May 8 draft', ''), base),
)

adapt(
  'cal',
  'Review the same appointment in both cities together. Mark the date rollover explicitly so changing display zones cannot reschedule the meeting.',
  '把两地日期并排复核，标明东京已是次日，切换时区不改预约时刻。',
  'Check both dates',
  'Single timezone',
  'Next day · 07:30',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        grid(
          [
            ['City', 'Local start'],
            ['London', 'May 05 · 23:30'],
            ['Tokyo', 'Next day · 07:30'],
          ],
          step + 1,
        ),
    ),
)

adapt(
  'gamma',
  'Show the selected page’s outline address outside the gradient preview. Recompute the parent section number after a move and keep the page order.',
  '在预览上方标明选中页路径，章节移动后只更新父级编号，子页次序保持。',
  'Locate Timeline',
  'Hide location',
  '02 / Launch / 02',
  (step, active, control, base) =>
    stack(row(control, active && tag((step ? '01' : '02') + ' / Launch / 02 · Timeline')), base),
)

adapt(
  'gitbook',
  'Open the nearest shared parent when a version lacks the topic. Keep the requested path so returning to v2 can recover the example.',
  '旧版缺页时查看最近的共有父级，返回新版仍定位到原章节。',
  'Open Imports overview',
  'Return to topic',
  'Imports overview · v2',
  (step, active, control, base) =>
    active
      ? inset(
          tabs(step, 'Version 2', 'Version 1'),
          heading('Imports overview · v' + (step ? 1 : 2)),
          label(step ? 'Guide / Imports' : 'Guide / Imports / Scheduled runs'),
          control,
        )
      : inset(base, control),
)

adapt(
  'intercom',
  'Isolate the customer view from the internal handoff. Render only the current unsent customer reply and restore both drafts on return.',
  '切到客户可见预览时只显示对外回复，内部联系摘要留在原处，返回后分别恢复。',
  'Preview customer message',
  'Back to handoff',
  'Customer preview',
  (step, active, control, base) =>
    active
      ? inset(
          control,
          heading('Customer preview'),
          quote(plain(drafts.get('Unsent reply') ?? 'I will check with dispatch.')),
          label('Unsent'),
        )
      : stack(base, control),
)

adapt(
  'linear.app',
  'Move between the two selected plans without leaving the split view. Recalculate remaining questions from the active result and retain the mobile scope.',
  '在常驻详情中核对剩余问题，切换任务时更新对应计划和题数，保留移动端范围。',
  'Inspect question plan',
  'Hide plan',
  'Orion · 8 pending',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active && tag(step ? 'Atlas · 0 pending' : 'Orion · 8 pending')),
      active && meter(step ? 100 : 33),
    ),
)

adapt(
  'loom',
  'Let reviewers return from a seek to the original comment time. Leave the editable comment pinned to its creation instant.',
  '时间戳可直接定位评论起点，拖动播放器后返回原时间继续输入。',
  'Pin comment time',
  'Unpin time',
  'Pinned · 00:16',
  (step, active, control, base) =>
    stack(base, row(control, active && tag('Pinned · 00:16'), active && step ? back('Jump to comment') : '')),
)

adapt(
  'mintlify',
  'Keep the request limit outside the language switch. Update the displayed parameter and active language snippet from the same value.',
  '文档参数与代码示例共用同一数值，切换编程语言时保留已选条数。',
  'Limit to 10',
  'Restore 25',
  '10 documents',
  (step, active, control, base) =>
    stack(row(control, label('limit · GET /documents')), active ? base.replaceAll('25', '10') : base),
)

adapt(
  'monday',
  'Rehearse a failed status save only on Preview. Restore that cell and keep the other owner and status untouched, then allow retry.',
  '模拟单行保存失败，恢复原状态并保留重试，另一行无需回滚。',
  'Simulate save failure',
  'Retry editing',
  'Preview unchanged',
  (step, active, control, base) =>
    stack(
      control,
      active
        ? stack(
            grid(
              [
                ['Task', 'Owner', 'Status'],
                ['Preview', 'Anya', step ? 'Ready' : 'Pending'],
                ['Copy', 'Sam', 'In review'],
              ],
              1,
            ),
            note('Save failed · Preview unchanged'),
          )
        : base,
    ),
)

adapt(
  'notion',
  'Preview the entire subtree before changing indentation. Show the resulting path and keep both child blocks in their original order on undo.',
  '缩进前预览整棵子树，改变层级时保留两个子块，撤销后回原位置。',
  'Preview hierarchy',
  'Close hierarchy',
  'Planning / Launch',
  (step, active, control, base) =>
    stack(
      row(control, active && tag(step ? 'Applied' : 'Proposed')),
      active && code('Planning / Launch\n  01 Checklist\n  02 Rollout dates'),
      base,
    ),
)

adapt(
  'resend',
  'Preview the retry envelope using the message ID. Remove delivered addresses and distinguish a queued attempt from a confirmed delivery.',
  '按邮件编号预览实际重发名单，剔除已成功收件人，排队后仍待确认。',
  'Preview retry list',
  'Close list',
  '1 eligible · b@example.org',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        quote(
          'Message #88',
          step ? 'Queued · b@example.org · No further retry' : '1 eligible · b@example.org',
        ),
    ),
)

adapt(
  'sap',
  'Show the approval gap on the request before opening review. Route the exception to finance and keep requester and amount together.',
  '打开审批前先算出超额部分，列明申请方和财务转交路径，超限不允许直接批准。',
  'Check approval gap',
  'Close calculation',
  '$1,620 over limit',
  (step, active, control, base) =>
    stack(
      row(control, active && tag('$1,620 over limit')),
      active && quote('Studio team · PO-48', '$3,620 − $2,000 · Route to Finance'),
      base,
    ),
)

adapt(
  'slack',
  'Preview channel sharing for one thread only. Keep each recipient and draft separate, and require a fresh decision after a thread switch.',
  '只预览当前讨论串转到频道的内容，切换时关闭预览，分别保留给 Evan 和 Mina 的草稿。',
  'Preview channel share',
  'Cancel preview',
  'Evan → #product',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        '<div data-preview>' +
          note(
            heading((step ? 'Mina' : 'Evan') + ' → #product'),
            plain(
              drafts.get(step ? 'Reply to Mina' : 'Reply to Evan') ??
                (step ? 'Prototype reviewed' : 'Waiting for QA'),
            ),
            label('Preview only · Nothing posted'),
          ) +
          '</div>',
    ),
)

adapt(
  'todoist',
  'Review the exact typed title and inferred date as separate values. Removing the suggestion should leave the word Friday in the original text.',
  '把识别到的日期与标题分开复核，移除提醒不会删掉标题里的星期五。',
  'Preview task',
  'Edit task',
  'Due · Friday',
  (step, active, control, base) =>
    active
      ? inset(
          control,
          heading(plain(drafts.get('Task title') ?? 'Write the Friday update')),
          row(tag('Studio'), tag(step ? 'No due date' : 'Due · Friday')),
          flip(step, 'Remove date', 'Restore suggestion'),
        )
      : inset(base, control),
)

adapt(
  'zapier',
  'Follow the source field through the mapping before notifying. Mark stale downstream steps and suspend notification until the new mapping passes.',
  '沿来源字段查看受影响步骤，改字段后旧测试失效，通知等待重测。',
  'Trace dependencies',
  'Hide dependency path',
  'Email → Map',
  (step, active, control, base) =>
    stack(
      row(control, label('Customer form')),
      active &&
        code(step ? 'Work email → Map [stale] → Notify [paused]' : 'Email → Map [passed] → Notify [ready]'),
      base,
    ),
)
