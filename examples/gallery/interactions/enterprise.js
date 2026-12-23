adapt(
  'deloitte',
  'Carry the selected service path into the inquiry. Let the visitor reopen the routing summary without clearing the topic draft.',
  '咨询草稿中可回看行业、地区和服务的分派路径，不覆盖已填主题。',
  'Check routing',
  'Close routing',
  'Energy → North',
  (step, active, control, base) => stack(row(control, active && tag('Energy → North → Operations')), base),
)

adapt(
  'mckinsey',
  'Pair the numbered exhibit with its sample base. Convert shares to counts without detaching the data from the quarter and report.',
  '在第 03 号图表旁按同一季度换算团队数，保留分母与调查口径。',
  'Show team counts',
  'Hide counts',
  '48 hybrid teams',
  (step, active, control, base) =>
    inset(
      row(control, label('Q2 · 100 teams')),
      active && row(tag('48 hybrid teams'), tag('32 on-site'), tag('20 remote')),
      base,
    ),
)

adapt(
  'palantir',
  'Prepare an evidence summary tied to the case number. Update the handoff owner independently of the two original scan events.',
  '转交时用案例号绑定两次扫描与差额，只变更责任人，保留原证据。',
  'Prepare handoff',
  'Close summary',
  '80 − 68 = 12',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active && note(heading('402 · ' + (step ? 'Operations' : 'Intake')), '08:14 → 08:20 · 80 − 68 = 12'),
    ),
)
