demo('arc', 'A letter to our readers', 'Jump to June', 'June 30', (s) =>
  inset(
    lead('Our old reading room is closing. Your saved pages can travel with you.'),
    row(tag('April · Notice'), flip(s, 'Jump to June', 'Back to April')),
    s
      ? quote(
          heading('June 30 · Migration deadline'),
          'Export your list from Settings → Library before the archive closes.',
        )
      : label('April 8 · Service announcement'),
  ),
)

demo('basecamp', 'Weekly check-ins', 'Reply to May 1', 'May 1 · Answered', (s) =>
  stack(
    note(row(tag('May 8 · Unanswered'), heading('What needs attention?'))),
    box(
      label(s ? 'May 1 · Answered' : 'May 1 · Previous question'),
      lead('Which milestone did we finish?'),
      s
        ? quote('The onboarding walkthrough.', back('Undo reply'))
        : row('The onboarding walkthrough.', button('Reply to May 1')),
    ),
  ),
)

demo('cal', 'Design review · 30 min', 'Tokyo', 'May 06', (s) =>
  inset(
    tabs(s, 'London', 'Tokyo'),
    box(
      label('Local start time'),
      heading(s ? 'May 06 · 07:30 JST' : 'May 05 · 23:30 BST'),
      tag('May 05 · 22:30 UTC'),
    ),
    label('The reservation instant stays fixed.'),
  ),
)

demo('gamma', 'Product story', 'Move section up', '02 · Market', (s) =>
  cols(
    box(
      s ? heading('01 · Launch') : label('01 · Market'),
      s ? label('02 · Market') : heading('02 · Launch'),
      quote('Overview', tag('Timeline · selected'), 'Team'),
      flip(s, 'Move section up', 'Move section down'),
    ),
    art('Timeline', s ? 3 : 1, 'poster'),
  ),
)

demo('gitbook', 'Developer guide', 'Version 1', 'Unavailable in v1', (s) =>
  stack(
    tabs(s, 'Version 2', 'Version 1'),
    label('Guide / Imports / Scheduled runs'),
    s
      ? note(heading('Unavailable in v1'), 'This topic was added in v2.', back('Return to v2'))
      : stack(
          heading('Scheduled runs'),
          'Choose how often to check for new files.',
          code('schedule = daily'),
        ),
  ),
)

demo('intercom', 'Case #418 · Delivery', 'Cancel transfer', 'Transfer canceled', (s) =>
  cols(
    box(
      label('Customer · 11:28'),
      lead('Has my parcel left yet?'),
      field('Unsent reply', 'I will check with dispatch.'),
    ),
    note(
      heading('Dispatch team'),
      field('Internal summary', 'Check tracking scan #114'),
      s ? stack('Transfer canceled · Drafts retained', back('Review transfer')) : button('Cancel transfer'),
    ),
  ),
)

demo('linear.app', 'Monitoring tasks', 'Mobile support answers', '#3 · Complete', (s) =>
  cols(
    stack(tabs(s, 'Mobile search visibility', 'Mobile support answers'), label('2 results · Mobile')),
    box(
      heading(s ? '#3 · Complete' : '#2 · Running'),
      lead(s ? 'North / Atlas' : 'Cedar / Orion'),
      meter(s ? 100 : 33),
      s ? '8 / 8 · 09:21 UTC' : '4 / 12 · 09:36 UTC',
    ),
  ),
)

demo('loom', 'Walkthrough feedback', 'Seek to 01:10', 'Player · 01:10', (s) =>
  cols(
    stack(
      art('Walkthrough 01', 1, 'rings'),
      meter(s ? 78 : 18),
      label(s ? 'Player · 01:10' : 'Player · 00:16'),
    ),
    box(
      tag('Comment anchored to 00:16'),
      field('Draft', 'Please slow down here.'),
      flip(s, 'Seek to 01:10', 'Return to comment'),
    ),
  ),
)

demo('mintlify', 'List documents', 'Python', 'client.list', (s) =>
  stack(
    row(tag('GET /documents'), tabs(s, 'JavaScript', 'Python')),
    cols(
      box(heading('Parameters'), label('limit · integer'), lead('25 documents')),
      code(s ? 'client.list(limit=25)' : 'await api.list({ limit: 25 })'),
    ),
    label('Example request · No network connection'),
  ),
)

demo('monday', 'Release board', 'Mark ready', 'Preview · Ready', (s) =>
  stack(
    grid(
      [
        ['Task', 'Owner', 'Status'],
        ['Preview', 'Anya', s ? tag('Ready ✓') : button('Mark ready')],
        ['Copy', 'Sam', tag('In review')],
      ],
      1,
    ),
    s ? note(row('Preview · Ready', back('Undo update'))) : label('Changes apply to the selected row only.'),
  ),
)

demo('notion', 'Project handbook', 'Indent launch', 'Nested under planning', (s) =>
  inset(
    heading('01   Planning'),
    s
      ? quote(heading('↳ Launch'), quote('Checklist', 'Rollout dates'))
      : stack(heading('02   Launch'), quote('Checklist', 'Rollout dates')),
    row(
      flip(s, 'Indent launch', 'Undo indent'),
      label(s ? 'Nested under planning' : 'Two top-level sections'),
    ),
  ),
)

demo('resend', 'Delivery events', 'Retry failed recipient', 'Attempt 2 queued', (s) =>
  stack(
    row(tag('Message #88'), label('2 recipients')),
    grid(
      [
        ['Recipient', 'Status', 'Attempts'],
        ['a@example.org', 'Delivered', 1],
        ['b@example.org', s ? 'Queued' : 'Bounced', s ? 2 : 1],
      ],
      2,
    ),
    s
      ? note('Attempt 2 queued · b@example.org only', back('Replay delivery'))
      : button('Retry failed recipient'),
  ),
)

demo('sap', 'Purchase approval', 'Review request', 'Outside your limit', (s, ux) =>
  stack(
    ux ? note('Delegated limit · $2,000', label('Finance approval needed above this amount.')) : '',
    grid(
      [
        ['Reference', 'Requester', 'Total'],
        ['PO-48', 'Studio team', '$3,620'],
      ],
      1,
    ),
    s
      ? note(
          heading('Outside your limit'),
          'Your approval limit is $2,000. Finance review required.',
          back('Return to queue'),
        )
      : button('Review request'),
  ),
)

demo('slack', 'Design conversations', 'Sprint notes', 'Thread 2', (s, ux) =>
  (ux ? cols : stack)(
    box(heading('# product'), tabs(s, 'Launch plan', 'Sprint notes'), label('Two open threads')),
    note(
      label(s ? 'Thread 2 · Mina' : 'Thread 1 · Evan'),
      heading(s ? 'What changed?' : 'Ready to launch?'),
      field(s ? 'Reply to Mina' : 'Reply to Evan', s ? 'Prototype reviewed' : 'Waiting for QA'),
      ux ? label('Thread only · Channel sharing off') : label('Reply in thread'),
    ),
  ),
)

demo('todoist', 'Quick capture', 'Remove date', 'No due date', (s) =>
  inset(
    box(
      field('Task title', 'Write the Friday update'),
      row(tag('Studio'), tag(s ? 'No due date' : 'Friday · Suggested')),
      flip(s, 'Remove date', 'Restore suggestion'),
    ),
  ),
)

demo('zapier', 'New lead automation', 'Change source field', 'Retest required', (s) =>
  stack(
    cols(
      box(label('01 · Source'), heading(s ? 'Work email' : 'Email'), tag('Customer form')),
      note(
        label('02 · Map contact'),
        heading(s ? 'Retest required' : 'Test passed'),
        s ? 'Preview out of date' : 'Valid sample',
      ),
      box(label('03 · Notify'), heading(s ? 'Paused' : 'Ready')),
    ),
    flip(s, 'Change source field', 'Restore tested mapping'),
  ),
)
