adapt(
  'bitbucket',
  'Compare the active timeout against the approved revision, with the target branch above the diff. Invalidate approval if the inspected value changes.',
  '把当前超时值跟已批修订对齐，加载新提交后显示净变化和失效的审批。',
  'Compare approved value',
  'Close comparison',
  'Approved baseline · 45',
  () => {
    const labels = interactions.get('bitbucket')
    // Both editions read the same head and approval record.
    // Only the enhanced view changes the comparison base.
    return atlasReview(state, labels)
  },
)

adapt(
  'cursor',
  'Make the unit edit independently rejectable. Recompute pending edits per hunk so accepting a size change cannot silently change the unit.',
  '逐块处理建议，拒绝单位修改后仍能采纳尺寸修改，计数跟随两项决定。',
  'Reject unit change',
  'Reopen unit suggestion',
  'Unit retained',
  () => {
    const { action, undo } = interactions.get('cursor')

    // Keep the unit decision independent of the working size.
    // The file and its preview both read the accepted values.
    return patchReview(state, {
      action,
      undo,
    })
  },
)

adapt(
  'expo',
  'Derive a tester handoff from the active build. Always include platform and channel with the link to prevent cross-device mixups.',
  '按平台生成测试交接信息，切换系统时同时更新构建号和下载地址。',
  'Prepare tester note',
  'Discard note',
  'Internal · iOS',
  () => {
    const { action, undo } = interactions.get('expo')

    // The note and scan target share the selected build record.
    // Switching a device must also update the access instructions.
    return deviceHandoff(state, {
      // Both labels come from the catalog walkthrough.
      action,
      undo,
    })
  },
)

adapt(
  'github',
  'Keep the parent question in the timeline when jumping to the last reply. Unfold only this thread and mark the destination.',
  '从讨论串直达最后一条回复，自动展开父级并标记落点，返回后恢复原展开状态。',
  'Jump to Jo',
  'Return to thread',
  'Linked reply',
  (step, active, control, base) =>
    inset(
      control,
      active
        ? demos
            .get('github')
            .render(1)
            .replace('Comment 18', 'Linked reply · Comment 18')
            .replace(back('Collapse resolved thread'), '')
        : base,
    ),
)

adapt(
  'gitlab',
  'Trace the two blocked jobs back to Tests before retry. Explicitly exclude the successful build from the proposed run.',
  '沿流水线查看阻塞依赖，重试预览列出下游任务并明确已成功的构建不重跑。',
  'Trace blockers',
  'Hide dependencies',
  'Tests → Docs',
  (step, active, control, base) =>
    stack(base, control, active && code('Tests → Docs\nTests → Package\nBuild · Reused')),
)

adapt(
  'jenkins',
  'Bookmark the failed line independently of the latest output. Preserve line numbers when switching between the error and the tail.',
  '把失败行固定为书签，切回实时日志后仍保留原行号和错误上下文。',
  'Pin failure',
  'Remove bookmark',
  '082 · missing sample.csv',
  (step, active, control, base) => stack(row(control, active && tag('082 · missing sample.csv')), base),
)

adapt(
  'lovable',
  'Let the author inspect the plan in a quiet reading view before generating. Keep the sample separate from the editable personal brief.',
  '生成前单独检查提纲，示例和自己的方案使用不同清单，关闭后继续编辑原草稿。',
  'Review outline',
  'Return to editing',
  '1 · Reading list',
  (step, active, control, base) =>
    active
      ? inset(
          control,
          heading(step ? 'Sample outline' : 'Your outline'),
          ...(step
            ? ['1 · Beds', '2 · Planting dates', '3 · Reminders']
            : ['1 · Reading list', '2 · Notes', '3 · Next meeting']
          ).map(heading),
        )
      : inset(base, control),
)

adapt(
  'nuxt',
  'Build a single install list from compatible modules. Switching to version 4 must remove the legacy chart from the command and explain why.',
  '按当前框架版本组合可执行命令，切到 4 时移除旧图表模块并保留原因。',
  'Prepare compatible install',
  'Close install list',
  'image-tools legacy-charts',
  (step, active, control, base) =>
    stack(base, control, active && code('module add image-tools' + (step ? '' : ' legacy-charts'))),
)

adapt(
  'raycast',
  'Resolve the ambiguous query before running a command. Let the calculator preview replace the calendar result without opening either application.',
  '搜索结果可直接切换到计算器预览，回到日历后再执行，避免误开应用。',
  'Preview calculator',
  'Back to matches',
  'Calculator · Local',
  (step, active, control, base) =>
    active
      ? inset(
          box(
            label('Workspace / Personal · cal'),
            heading('Calculator · Local'),
            code('12 + 24 = 36'),
            control,
          ),
        )
      : inset(base, control),
)

adapt(
  'replit',
  'Keep the workspace identity next to a first-run log. On retry append the recovered port so a failed launch cannot look like a lost workspace.',
  '按工作区查看首次运行记录，重试后追加新端口，区分环境就绪和应用启动。',
  'Show launch history',
  'Hide history',
  'Attempt 1',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        code('workspace_8\nAttempt 1 · Port 3001 busy' + (step ? '\nAttempt 2 · Listening on 3000' : '')),
    ),
)

adapt(
  'retool',
  'Inspect the proposed city mapping by record. Line up both address values and keep the name column stable for verification.',
  '逐行对照居住和账单城市，切换字段后突出映射结果，姓名列不参与修改。',
  'Compare city fields',
  'Show mapped table',
  'Paris → Lyon',
  (step, active, control, base) =>
    stack(
      row(control, tag(step ? 'Billing city' : 'Home city')),
      active
        ? stack(
            tabs(step, 'Home city', 'Billing city'),
            grid([
              ['Name', 'Home → Billing', 'Mapped'],
              ['Lina', 'Paris → Lyon', step ? 'Lyon' : 'Paris'],
              ['Arun', 'Milan → Rome', step ? 'Rome' : 'Milan'],
            ]),
          )
        : base,
    ),
)

adapt(
  'storybook',
  'Change the canvas width independently of upload state. Encode both in the share query, including when reproducing the error.',
  '画布宽度独立于上传状态，切换变体后分享链接同时携带状态和宽度。',
  'Use 640 px canvas',
  'Use 360 px canvas',
  'w=640',
  (step, active, control, base) =>
    stack(
      control,
      '<div style="max-width:' +
        (active ? 640 : 360) +
        'px">' +
        (active ? base.replaceAll('360', '640') : base) +
        '</div>',
    ),
)

adapt(
  'superhuman',
  'Expose the archived message in All mail even when the current invoice list is empty. Undo must restore its unread place.',
  '归档后可在全部邮件中找回原信，列表清空时也保留撤销入口。',
  'Check All mail',
  'Back to invoices',
  'All mail · North Studio',
  (step, active, control, base) =>
    stack(
      row(control, active && tag('All mail · North Studio')),
      active && quote('March invoice · 09:45', step ? 'Archived' : 'Unread'),
      base,
    ),
)

adapt(
  'svelte',
  'Allow the greeting exercise to load its own starting value without touching the counter. Reverse that action to recover the learner’s text.',
  '问候语单独预览初始值，再切回自己的内容，重置计数器不影响该练习。',
  'Preview default greeting',
  'Recover my greeting',
  'Starter · Good morning',
  (step, active, control, base) =>
    stack(active ? base.replace(/<label>.*?<\/label>/, 'Starter · Good morning') : base, control),
)

adapt(
  'tailwindcss',
  'Show a breakpoint ruler with the active utility. Moving the specimen across md must change both the rule and column count.',
  '在网格上方标出断点和当前宽度，跨过 md 时核对生效类名和列数。',
  'Measure breakpoint',
  'Hide measurements',
  '408 px below md',
  (step, active, control, base) =>
    stack(
      row(control, label('md · 768 px')),
      active && stat('Preview width', step ? '72 px above md' : '408 px below md', step ? 100 : 43),
      base,
    ),
)

adapt(
  'vercel',
  'Compare preview and production identifiers before requesting promotion. Keep the live target explicit even while inspecting a previous build.',
  '对照环境和提交号，检查历史预览时保留生产目标，查看不会触发上线。',
  'Compare environments',
  'Close environment diff',
  'Live · a15d',
  (step, active, control, base) =>
    stack(
      row(control, active && tag('Live · a15d')),
      active && code('main / a15d ← fix/nav / 71cb\nReview only'),
      base,
    ),
)

adapt(
  'vite',
  'Normalize each build stage against total build time. Let developers inspect the longest stage without losing the relative cost.',
  '以总构建耗时为分母换算各段占比，打开插件明细时保留比例。',
  'Show time shares',
  'Use durations',
  '76.4%',
  (step, active, control, base) =>
    stack(
      control,
      active
        ? stack(
            cols(
              ...[82, 420, 48].map((ms, i) =>
                stat(['Resolve', 'Transform', 'Emit'][i], (ms / 5.5).toFixed(1) + '%', ms / 5.5),
              ),
            ),
            step ? code('plugin: styles · 420 ms') : button('Inspect transform'),
          )
        : base,
    ),
)

adapt(
  'warp',
  'Show a working-directory diff beside the recalled command. Keep the current path visible while the user edits, with execution separate.',
  '把历史路径和当前路径并列核对，调回命令后只进入编辑，不执行。',
  'Compare folders',
  'Hide folder diff',
  'Directory changed',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active && tag('Directory changed')),
      active && code('History   ~/projects/atlas\nCurrent   ~/projects/shore'),
    ),
)
