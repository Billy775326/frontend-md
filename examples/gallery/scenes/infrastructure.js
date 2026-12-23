demo('algolia', 'Search ranking lab', 'Boost title', 'Moved up 2', (s) =>
  stack(
    note(heading('Query · “trail bag”')),
    flip(s, 'Boost title', 'Use baseline'),
    grid(
      [
        ['Product', 'Baseline', 'Preview'],
        ['Day pack', '01', s ? '02' : '01'],
        ['Soft case', '02', s ? '03' : '02'],
        ['Trail bag', '03', s ? '01 · Moved up 2' : '03'],
      ],
      s ? 3 : -1,
    ),
  ),
)

demo('circleci', 'Test history', 'Run again', 'Attempt 2 passed', (s) =>
  stack(
    row(tag('Commit 20dc'), label('checkout.spec')),
    box(heading('Attempt 1 failed'), code('Timeout · waiting for order summary')),
    s
      ? note(heading('Attempt 2 passed'), 'Same commit · History retained', back('View first attempt'))
      : button('Run again'),
  ),
)

demo('clickhouse', 'Query activity', 'Sort by rows', 'Largest scan first', (s) =>
  stack(
    row(flip(s, 'Sort by rows', 'Sort by time'), label(s ? 'Largest scan first' : 'Longest first')),
    grid(
      [
        ['Query ID', 'Time', 'Rows'],
        ...(s
          ? [
              ['q93', '0.4 s', '98 M'],
              ['q71', '2.1 s', '31 M'],
            ]
          : [
              ['q71', '2.1 s', '31 M'],
              ['q93', '0.4 s', '98 M'],
            ]),
      ],
      s ? 2 : 1,
    ),
    note('Selected q71 · 2.1 s · 31 M rows'),
  ),
)

demo('composio', 'Connect a calendar', 'Cancel authorization', 'Disconnected', (s) =>
  cols(
    box(heading('Calendar'), label('Account · demo@example.org'), tag('Workspace · Studio')),
    s
      ? note(heading('Disconnected'), 'No access granted.', back('Review access'))
      : box(
          heading('Requested access'),
          'Read calendar events and availability.',
          button('Cancel authorization'),
        ),
  ),
)

demo('databricks', 'Dataset lineage', 'Trace upstream', 'orders_raw', (s) =>
  stack(
    row(tag('sales_daily · v8'), '←', tag('clean_orders · v4'), s ? '← orders_raw' : ''),
    note(
      heading(s ? 'orders_raw · v2' : 'clean_orders · v4'),
      label(s ? 'Ingest job 12' : 'Transform job 28'),
      flip(s, 'Trace upstream', 'Back to clean_orders · v4'),
    ),
  ),
)

demo('docker', 'Choose an image', 'ARM64', 'sha256:1f9d', (s) =>
  stack(
    row(tag('sample-api · v4'), tabs(s, 'AMD64', 'ARM64')),
    code(
      'docker pull --platform linux/' +
        (s ? 'arm64' : 'amd64') +
        ' \\\n  example/sample-api@sha256:' +
        (s ? '1f9d' : '7c23') +
        '…',
    ),
    label('Preview only · Digest abbreviated'),
  ),
)

demo('hashicorp', 'Infrastructure plan', 'Removals only', '1 of 3 changes', (s) =>
  stack(
    row(tag('Staging · 3 changes'), flip(s, 'Removals only', 'All changes')),
    code((s ? '' : '+  subnet.preview\n~  route.private\n') + '−  cache.legacy'),
    label(s ? '1 of 3 changes · Removal' : 'Review before applying'),
  ),
)

demo('mixpanel', 'Conversion funnel', 'Returning', '96 / 120', (s) =>
  stack(
    row(tabs(s, 'New visitors', 'Returning'), label('Last 7 days')),
    cols(
      box(stat('Visited', s ? '120' : '600', 100)),
      box(stat('Started', s ? '108' : '360', s ? 90 : 60)),
      note(stat('Completed', s ? '80%' : '30%', s ? 80 : 30)),
    ),
    lead(s ? '96 / 120 visitors completed' : '180 / 600 visitors completed'),
  ),
)

demo('mongodb', 'Document explorer', 'Expand item 1', 'items[1].city', (s) =>
  cols(
    box(
      heading('order_190'),
      code('items  Array[2]\n  [0]  Object\n  [1]  Object'),
      flip(s, 'Expand item 1', 'Collapse'),
    ),
    s
      ? note(label('Selected path'), code('items[1].city'), heading('“Oslo”'), tag('String'))
      : box('Select a nested field to inspect its type.'),
  ),
)

demo('netlify', 'Site previews', 'Finish newer build', 'Build 42 ready', (s) =>
  cols(
    art('Edition 41', 2),
    stack(
      tag('Pinned · Build 41'),
      heading('Field notes'),
      s
        ? note('Build 42 ready · Your preview stays on 41.', back('Replay build'))
        : button('Finish newer build'),
    ),
  ),
)

demo('oracle', 'Purchase reconciliation', 'Inspect mismatch', 'Receipt R-12', (s) =>
  stack(
    grid(
      [
        ['Item', 'Ordered', 'Received', 'Billed'],
        ['Cable', '16', '12', '16'],
        ['Stand', '3', '3', '3'],
      ],
      1,
    ),
    flip(s, 'Inspect mismatch', 'Close receipt'),
    s ? note(heading('Receipt R-12'), '12 cables received · 4 outstanding') : label('One quantity mismatch'),
  ),
)

demo('planetscale', 'Schema comparison', 'Swap branches', 'DROP COLUMN', (s) =>
  stack(
    row(tag(s ? 'feature → main' : 'main → feature'), flip(s, 'Swap branches', 'Reset branches')),
    code('TABLE orders\n' + (s ? '− DROP COLUMN region' : '+ ADD COLUMN region TEXT')),
    s ? note('Removal · Existing values would be lost.') : label('1 addition'),
  ),
)

demo('posthog', 'Session replay', 'Inspect error', '00:42 paused', (s) =>
  stack(
    art('Checkout', s ? 0 : 2, 'checkout'),
    meter(s ? 70 : 10),
    row(flip(s, 'Inspect error', 'Return to start'), tag(s ? '00:42 paused' : '00:06 playing')),
    s ? note('Validation error · Postal code missing') : label('00:42 · One recorded error'),
  ),
)

demo('prisma', 'Model relations', 'Follow manager', 'manager.manager', (s) =>
  stack(
    row(tag('User'), '→', tag('manager'), s ? '→ manager' : ''),
    cols(
      box(heading(s ? 'Morgan' : 'Kai'), label('Model · User'), flip(s, 'Follow manager', 'Back to Kai')),
      code(s ? 'user.manager.manager\nid: 302' : 'user.manager\nid: 117'),
    ),
  ),
)

demo('sanity', 'Editorial preview', 'Receive late preview', 'Older response ignored', (s) =>
  cols(
    box(heading('Draft 18'), lead('A guide to Seoul'), flip(s, 'Receive late preview', 'Replay')),
    stack(
      art('Seoul', 3, 'skyline'),
      tag('Preview 18'),
      label(s ? 'Older response ignored · v17' : 'Waiting for earlier request'),
    ),
  ),
)

demo('sentry', 'Error triage', 'Sort by users', 'Most users first', (s) =>
  stack(
    row(flip(s, 'Sort by users', 'Sort by events'), label(s ? 'Most users first' : 'Most events first')),
    grid(
      [
        ['Group', 'Events', 'Users'],
        ...(s
          ? [
              ['Upload', '53', '42'],
              ['Login', '420', '6'],
            ]
          : [
              ['Login', '420', '6'],
              ['Upload', '53', '42'],
            ]),
      ],
      s ? 2 : 1,
    ),
    code('Selected: Login\n  auth.ts:87  Session expired'),
  ),
)

demo('snowflake', 'Warehouse usage', 'Inspect spike', 'May 03', (s) =>
  stack(
    cols(stat('22:00', '2 units', 20), stat('23:00', '9 units', 90), stat('00:00', '7 units', 70)),
    row(tag('Warehouse 08 · UTC'), flip(s, 'Inspect spike', 'Overview')),
    s ? note('May 02 23:45 — May 03 00:15 UTC', heading('Import job 918 · 6 units')) : label('Hourly usage'),
  ),
)

demo('supabase', 'Row editor', 'Reverse sort', 'Descending', (s) =>
  stack(
    row(flip(s, 'Reverse sort', 'Ascending order'), label(s ? 'Descending by ID' : 'Ascending by ID')),
    grid(
      [
        ['Key', 'City', 'Role'],
        ...(s
          ? [
              [8, 'Tokyo', 'Reader'],
              [7, 'Oslo', 'Author'],
            ]
          : [
              [7, 'Oslo', 'Author'],
              [8, 'Tokyo', 'Reader'],
            ]),
      ],
      s ? 2 : 1,
    ),
    note(row(tag('Editing #7'), label('Stored city · Oslo')), field('City · draft', 'Bergen')),
  ),
)
