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

demo(
  'palantir',
  'Inventory variance',
  'Assign to operations',
  'Owner · Operations',
  (step, ux) => {
    if (ux) return ''
    return varianceCase(state, null)
  },
)
