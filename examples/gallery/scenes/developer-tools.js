demo('bitbucket', 'Review change #48', 'Load new revision', 'Approval required', (s) =>
  stack(
    row(tag('Target · main'), tag(s ? 'Revision 8' : 'Revision 7')),
    code('@@ settings.ts\n- const timeout = 30\n+ const timeout = ' + (s ? 90 : 45)),
    s
      ? note('Approval required · Review the new timeout.', back('Compare revision 7'))
      : row(tag('Approved · Revision 7'), button('Load new revision')),
  ),
)

demo('cursor', 'Review suggested edits', 'Accept first change', '1 remaining', (s) =>
  stack(
    row(tag('format.ts'), label(s ? '1 remaining' : '2 suggestions')),
    box(
      code(s ? '✓ const size = 12' : '− const size = 10\n+ const size = 12'),
      flip(s, 'Accept first change', 'Undo first change'),
    ),
    box(code('− const unit = "em"\n+ const unit = "px"'), label('Second change · Pending')),
  ),
)

demo('expo', 'Share a test build', 'Android', 'Build A-28', (s) =>
  cols(
    art('Beta 3.4', s ? 2 : 1, 'device'),
    stack(
      tabs(s, 'iOS', 'Android'),
      heading(s ? 'Build A-28' : 'Build I-12'),
      code(s ? 'preview.example/android/a28' : 'preview.example/ios/i12'),
      label('Internal channel · Sample link'),
    ),
  ),
)

demo('github', 'Issue #62 · Keyboard support', 'Reveal 2 replies', 'Comment 18', (s) =>
  stack(
    quote(heading('Mira · Maintainer'), 'Can we keep the focus on the same row?'),
    flip(s, 'Reveal 2 replies', 'Collapse resolved thread'),
    s
      ? note(
          label('Comment 17 · Eli'),
          'Restored focus by record ID.',
          heading('Comment 18 · Jo'),
          'Verified in the filtered list.',
        )
      : label('Resolved thread'),
    quote('Next topic · Narrow layouts'),
  ),
)

demo('gitlab', 'Pipeline #240', 'Preview retry', '3 jobs in scope', (s) =>
  stack(
    row(tag('Build ✓'), '→', tag('Tests ×'), '→', tag('Docs · Blocked'), tag('Package · Blocked')),
    code('test:forms     failed\nExpected input value to survive a retry'),
    flip(s, 'Preview retry', 'Cancel retry'),
    s
      ? note(heading('3 jobs in scope'), 'Tests, Docs and Package · Build will be reused.')
      : label('No retry scheduled'),
  ),
)

demo('jenkins', 'Build 419 / Console', 'Jump to error', 'Line 082', (s) =>
  cols(
    box(heading('Stages'), label('01 · Prepare ✓'), button('Jump to error'), label('03 · Report pending')),
    stack(
      label(s ? 'Line 082 · Unit tests' : 'Latest output'),
      code(
        s
          ? '081 loading fixture\n082 missing sample.csv\n083 tests stopped'
          : '091 collecting logs\n092 writing report\n093 build failed',
      ),
      s ? back('Back to latest') : tag('93 lines'),
    ),
  ),
)

demo('lovable', 'What shall we build?', 'Try a sample', 'Sample outline', (s) =>
  inset(
    field('Your brief', 'A reading journal for my book club'),
    s
      ? note(
          heading('Sample outline'),
          'Garden planner · Beds, planting dates and reminders',
          back('Back to my brief'),
        )
      : box(heading('Your outline'), 'Reading list · Notes · Next meeting', button('Try a sample')),
  ),
)

demo('nuxt', 'Module library', 'Nuxt 4', 'Needs version 3', (s) =>
  stack(
    tabs(s, 'Nuxt 3', 'Nuxt 4'),
    cols(
      box(heading('Image tools'), tag('Compatible'), code('module add image-tools')),
      box(
        heading('Legacy charts'),
        s ? note('Needs version 3 · Installation unavailable') : code('module add legacy-charts'),
      ),
    ),
  ),
)

demo('raycast', 'Quick actions', 'Open calendar', 'Calendar opened', (s) =>
  inset(
    box(
      label('Workspace / Personal'),
      s
        ? stack(heading('Calendar opened'), tag('Friday · 09:30 Stand-up'), back('Return to commands'))
        : stack(heading('Search · cal'), button('Open calendar'), label('Other match · Calculator')),
    ),
  ),
)

demo('replit', 'Create a workspace', 'Retry first run', 'Running on port 3000', (s) =>
  cols(
    box(heading('Notebook API'), tag('Workspace #8 · Ready'), label('Template · Node server')),
    stack(
      code(s ? 'workspace_8\nRunning on port 3000' : 'workspace_8\nPort 3001 unavailable'),
      flip(s, 'Retry first run', 'Replay failure'),
    ),
  ),
)

demo('retool', 'Bind customer fields', 'Billing city', 'Lyon', (s) =>
  cols(
    box(heading('City column'), tabs(s, 'Home city', 'Billing city'), label('Sample source · accounts')),
    stack(
      heading('Live preview'),
      grid(
        [
          ['Name', 'City'],
          ['Lina', s ? 'Lyon' : 'Paris'],
          ['Arun', s ? 'Rome' : 'Milan'],
        ],
        1,
      ),
    ),
  ),
)

demo('storybook', 'Button stories', 'Error variant', 'Retry upload', (s) =>
  cols(
    box(
      label('Components / Upload'),
      tabs(s, 'Default', 'Error variant'),
      code(s ? '?state=error&w=360' : '?state=idle&w=360'),
    ),
    note(
      label('Canvas · 360 px'),
      heading(s ? 'Retry upload' : 'Choose file'),
      s ? 'Upload interrupted. Your file is retained.' : 'Ready for a PDF.',
    ),
  ),
)

demo('superhuman', 'Inbox · Invoices', 'Archive', 'No invoices left', (s) =>
  inset(
    s
      ? note(heading('No invoices left'), label('1 message archived'), back('Undo archive'))
      : box(
          row(tag('Unread'), label('09:45')),
          heading('March invoice'),
          label('North Studio · Accounts'),
          lead('Your statement is ready for review.'),
          button('Archive'),
        ),
  ),
)

demo('svelte', 'A lesson in state', 'Reset counter', 'Count · 0', (s) =>
  stack(
    lead('Each example has its own starting point.'),
    cols(
      box(
        heading(s ? 'Count · 0' : 'Count · 7'),
        code(s ? 'let count = 0' : 'let count = 7'),
        flip(s, 'Reset counter', 'Restore local edits'),
      ),
      box(heading('Greeting'), field('Your second exercise', 'Good morning'), label('Independent draft')),
    ),
  ),
)

demo('tailwindcss', 'Responsive grid', 'Wide · 840 px', 'Three columns', (s) =>
  stack(
    tabs(s, 'Small · 360 px', 'Wide · 840 px'),
    code(s ? 'md:grid-cols-3   /* active */' : 'grid-cols-1   /* active */'),
    s ? cols(note('01'), note('02'), note('03')) : inset(note('01'), note('02'), note('03')),
    label(s ? 'Three columns · md' : 'One column · base'),
  ),
)

demo('vercel', 'Preview deployments', 'Inspect previous', 'Commit 71cb', (s) =>
  stack(
    grid(
      [
        ['Source', 'Build', 'Environment'],
        ['main', 'a15d', 'Production'],
        ['fix/nav', '71cb', 'Preview'],
      ],
      s ? 2 : 1,
    ),
    flip(s, 'Inspect previous', 'Close preview'),
    s
      ? note(heading('Commit 71cb'), 'Preview → Production · Review required before promotion')
      : label('Production is unchanged'),
  ),
)

demo('vite', 'Build breakdown', 'Inspect transform', 'plugin: styles', (s) =>
  stack(
    cols(stat('Resolve', '82 ms', 15), stat('Transform', '420 ms', 76), stat('Emit', '48 ms', 9)),
    flip(s, 'Inspect transform', 'Hide plugin'),
    s ? code('plugin: styles\nstage: transform\nelapsed: 420 ms') : label('Total · 550 ms'),
  ),
)

demo('warp', 'Command history', 'Recall command', 'Awaiting review', (s) =>
  stack(
    code('~/projects/atlas   $ npm test\n24 passed'),
    row(tag('Current · ~/projects/shore'), flip(s, 'Recall command', 'Clear prompt')),
    s
      ? box(field('Editable prompt', 'npm test'), label('Awaiting review · Nothing executed'))
      : label('Select a past command to edit it here.'),
  ),
)
