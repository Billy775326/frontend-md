demo('deloitte', 'Find a specialist', 'Start inquiry', 'Inquiry draft', (s) =>
  stack(
    row(tag('Industry · Energy'), tag('Region · North'), tag('Service · Operations')),
    s
      ? note(
          heading('Inquiry draft · Energy operations'),
          field('Topic', 'Regional capacity review'),
          back('Back to matches'),
        )
      : cols(
          art('North', 2, 'skyline'),
          box(heading('Regional operations team'), label('North office'), button('Start inquiry')),
        ),
  ),
)

demo('mckinsey', 'Changing patterns of work', 'View exhibit data', 'Survey responses', (s) =>
  stack(
    label('REPORT   /   EXHIBIT 03   /   Q2'),
    lead('Hybrid teams accounted for the largest group.'),
    s
      ? grid([
          ['Survey responses', 'Teams'],
          ['Hybrid', 48],
          ['On-site', 32],
          ['Remote', 20],
        ])
      : cols(stat('Hybrid', '48%', 48), stat('On-site', '32%', 32), stat('Remote', '20%', 20)),
    row(flip(s, 'View exhibit data', 'Return to chart'), label('Illustrative sample · 100 teams')),
  ),
)

demo('palantir', 'Inventory variance', 'Assign to operations', 'Owner · Operations', (s) =>
  stack(
    row(tag('Case 402'), heading('12 units unaccounted for')),
    cols(
      box(label('Evidence trail'), '08:14 · 80 scanned', '08:20 · 68 received'),
      note(
        heading(s ? 'Owner · Operations' : 'Owner · Intake'),
        flip(s, 'Assign to operations', 'Return to intake'),
      ),
    ),
  ),
)
