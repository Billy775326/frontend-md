demo('1win', 'Live fixtures', 'Refresh scores', 'Orchard 2', (s) =>
  stack(
    row(tag('Live · 3 fixtures'), flip(s, 'Refresh scores', 'Replay opening scores')),
    grid(
      [
        ['Pitch', 'Home', 'Away', 'Time'],
        ['01', s ? 'Orchard 2' : 'Orchard 1', 'West 0', '71′'],
        ['02 · Pinned', 'City 2', s ? 'Park 2' : 'Park 1', '63′'],
        ['03', 'Vale 0', s ? 'Union 1' : 'Union 0', '12′'],
      ],
      2,
    ),
  ),
)

demo('aljazeera', 'New rail line opens', 'Show 3 updates', '10:45', (s) =>
  stack(
    row(tag('LIVE'), flip(s, 'Show 3 updates', 'Hide new entries')),
    s
      ? quote('10:45 · First passengers arrive', '10:38 · Service begins', '10:33 · Doors open')
      : label('3 updates waiting'),
    note(label('Reading · 10:30'), heading('Platform opens to visitors')),
  ),
)

demo('apple', 'Choose storage', '512 GB', '512 GB selected', (s) =>
  cols(
    art('Studio', 4, 'device'),
    stack(
      heading('Storage'),
      tabs(s, '256 GB', '512 GB'),
      note(s ? '512 GB selected · Silver' : '256 GB selected · Silver'),
      label('Same screen and finish'),
    ),
  ),
)

demo('dji', 'Through the lens', 'Coast', '24 mm', (s) =>
  stack(
    tabs(s, 'Summit', 'Coast'),
    art(s ? 'Atlantic coast' : 'Summit trail', s ? 2 : 0),
    row(tag(s ? 'Air 2' : 'Studio 3'), label(s ? '24 mm · f/4 · ISO 100' : '70 mm · f/2.8 · ISO 400')),
  ),
)

demo('ghost', 'Weekend dispatch', 'Send test', 'Preview sent to editor', (s) =>
  cols(
    stack(heading('A new walking route'), lead('The river path is open again, just in time for spring.')),
    box(
      label('Audience · 1,208 subscribers'),
      tag('Full delivery pending'),
      s ? stack('Preview sent to editor · 1 recipient', back('Reset test')) : button('Send test'),
    ),
  ),
)

demo('hp', 'Device support', 'Studio 14', 'Driver 14B', (s) =>
  stack(
    tabs(s, 'Studio 13', 'Studio 14'),
    cols(
      art(s ? '14' : '13', 1, 'device'),
      box(
        label('System · Desktop OS 5'),
        heading(s ? 'Driver 14B' : 'Driver 13A'),
        s ? 'Compatible with Studio 14' : 'Compatible with Studio 13',
      ),
    ),
  ),
)

demo('ibm', 'Monitoring tasks', 'Search visibility', 'Task #2', (s, ux) =>
  stack(
    ux ? row(tag('Mobile'), label('2 tasks · 1 running · 1 complete')) : '',
    grid(
      [
        ['Task', 'Model', 'Latest batch', 'Last run'],
        [back('Search visibility', 1), 'Orion', '4 / 12 · Running', '09:36 UTC'],
        [back('Support answers', 2), 'Atlas', '8 / 8 · Complete', '09:21 UTC'],
      ],
      s || -1,
    ),
    s
      ? note(
          heading(s === 1 ? 'Task #2 · Search visibility' : 'Task #3 · Support answers'),
          ux ? row(tag(s === 1 ? 'Orion' : 'Atlas'), s === 1 ? '4 of 12 · Running' : '8 of 8 · Complete', meter(s === 1 ? 33 : 100)) : '',
          s === 1
            ? '12 questions · Editing available after completion.'
            : '8 questions · Completed successfully.',
          back('Close detail'),
        )
      : ux ? label('Select a task to check its plan and run status.') : label('2 tasks · Mobile'),
  ),
)

demo('nvidia', 'Benchmark lab', 'Compare 4K', 'Different resolutions', (s) =>
  stack(
    cols(
      box(stat('Studio A · 1080p', '95 fps', 95)),
      box(stat(s ? 'Studio B · 4K' : 'Studio B · 1080p', s ? '46 fps' : '86 fps', s ? 46 : 86)),
    ),
    row(flip(s, 'Compare 4K', 'Match resolution'), label('Sample workload · High detail')),
    s ? note('Different resolutions · Ranking paused') : label('Comparable conditions'),
  ),
)

demo('oura', 'Your week', 'Remove Wednesday', 'Wednesday missing', (s) =>
  stack(
    lead(s ? 'Six readings recorded' : 'Seven readings recorded'),
    '<div style="display:flex;align-items:end;gap:4%;height:150px">' +
      [70, 98, 84, 66, 92, 81, 72]
        .map(
          (n, i) =>
            '<div style="flex:1;text-align:center"><div style="background:var(--accent);height:' +
            (s && i === 2 ? 0 : n) +
            'px;border-radius:9px"></div>' +
            ['M', 'T', 'W', 'T', 'F', 'S', 'S'][i] +
            '</div>',
        )
        .join('') +
      '</div>',
    row(
      flip(s, 'Remove Wednesday', 'Restore reading'),
      label(s ? 'Wednesday missing · No reading' : 'Daily readings'),
    ),
  ),
)

demo('pinterest', 'Weekend inspiration', 'Save to Travel', 'Saved to Travel', (s) =>
  cols(
    stack(
      art('Harbor', 1),
      flip(s, 'Save to Travel', 'Undo save'),
      s ? tag('Saved to Travel') : label('Coastal walks'),
    ),
    stack(art('Posters', 3, 'poster'), label('Type studies')),
    stack(art('Sunset', 0), label('Color ideas')),
  ),
)

demo('playstation', 'Choose an edition', 'Previous console', 'Expansion unavailable', (s) =>
  stack(
    tabs(s, 'Current console', 'Previous console'),
    grid([
      ['Content', 'Core', 'Deluxe'],
      ['Base title', 'Included', 'Included'],
      ['Expansion', '—', s ? 'Unsupported' : 'Included'],
    ]),
    s ? note('Expansion unavailable · Requires current console') : tag('Both editions available'),
  ),
)

demo('spacex', 'Mission 08', 'Delay 30 min', '14:30 UTC', (s) =>
  stack(
    art('Polar orbit', 4, 'rings'),
    row(tag('Video paused'), label('June 14')),
    row(
      heading(s ? '14:30 UTC · Delayed' : '14:00 UTC · Scheduled'),
      flip(s, 'Delay 30 min', 'View original time'),
    ),
  ),
)

demo('spotify', 'Up next', 'Move Echo to next', 'Next · Echo', (s) =>
  cols(
    stack(art('Orbit', 2, 'rings'), heading('Orbit · 01:12'), meter(42)),
    box(
      label('Play queue'),
      heading(s ? 'Next · Echo' : 'Next · Iris'),
      s ? '03   Iris' : '03   Echo',
      flip(s, 'Move Echo to next', 'Undo reorder'),
    ),
  ),
)

demo('suno', 'Alternate takes', 'Take B', 'Clamped to 00:24', (s) =>
  stack(
    row(tabs(s, 'Take A', 'Take B'), label('Night train · Instrumental')),
    box(
      wave(s + 3, s ? 100 : 63),
      heading(s ? 'Clamped to 00:24' : '00:38 / 01:00'),
      s ? 'Take A stopped · Take B ended' : 'Take A playing · Simulated audio',
    ),
  ),
)

demo('theverge', 'The signal', 'Refresh lead', 'New lead', (s) =>
  stack(
    cols(
      art(s ? 'New lead' : 'Orbit', s ? 3 : 2, 'rings'),
      box(
        label('LATE EDITION'),
        heading(s ? 'A tiny studio in the clouds' : 'A different view from orbit'),
        flip(s, 'Refresh lead', 'Older lead'),
      ),
    ),
    note(row(tag('Reading · 09:18'), 'A pocket computer returns')),
  ),
)

demo('threads', 'Conversation', 'Show earlier replies', 'Nora replied', (s) =>
  inset(
    heading('Eli · How did the walk go?'),
    flip(s, 'Show earlier replies', 'Hide earlier replies'),
    s
      ? quote('Nora replied · Took the east path.', 'Lee replied · Perfect weather.')
      : label('2 replies hidden'),
    note(label('Selected · Robin replying to Eli'), 'The bridge was finally open.'),
  ),
)

demo('uber', 'Confirm pickup', 'East entrance', 'Gate E', (s) =>
  cols(
    art(s ? 'Gate E' : 'Gate A', s ? 2 : 1, 'route'),
    stack(
      label('44 Market Street'),
      heading('Central Station'),
      tabs(s, 'West entrance', 'East entrance'),
      tag(s ? 'Gate E · Taxi lane' : 'Gate A · Bus stop'),
    ),
  ),
)

demo('vodafone', 'Plan allowances', 'May cycle', 'Resets June 1', (s) =>
  stack(
    tabs(s, 'April cycle', 'May cycle'),
    cols(
      box(stat('Data', s ? '18 GB' : '4 GB', s ? 90 : 20)),
      box(stat('Calls', s ? '88 min' : '40 min', s ? 88 : 40)),
      box(stat('Roaming', s ? '5 GB' : '1 GB', s ? 100 : 20)),
    ),
    label(s ? 'Resets June 1 · All allowances' : 'Resets May 1 · All allowances'),
  ),
)

demo('wired', 'Inside the night train', 'Open exhibit 3', 'Exhibit 3 · Source values', (s) =>
  inset(
    label('FEATURE   /   SECTION 03'),
    lead('Night services grew fastest on the northern corridor.'),
    flip(s, 'Open exhibit 3', 'Return to paragraph'),
    s
      ? note(
          heading('Exhibit 3 · Source values'),
          grid([
            ['Route', '2024', '2025'],
            ['North', 18, 31],
            ['West', 22, 26],
          ]),
        )
      : label('Exhibit 3 · Weekly services · 2024–25'),
  ),
)
