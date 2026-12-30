demo(
  'deloitte',
  'Find a specialist',
  'Start inquiry',
  'Inquiry draft',
  // The match list and the draft share the same practice filters.
  (step, ux) => {
    if (ux) return ''

    return practiceFinder(
      state,
      null,
    )
  },
)

demo(
  'mckinsey',
  'Changing patterns of work',
  'View exhibit data',
  'Survey responses',
  (step, ux) => {
    if (ux) return ''

    // Both editions read the same quarterly samples.
    return hybridSurvey(
      state,
      null,
    )
  },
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
