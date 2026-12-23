route('deloitte', {
  format: 'spread',
  goal: 'An energy client wants to route an inquiry to the right regional team without re-entering the service.',
  exercise: '确认路由，开始咨询，返回匹配页复核行业、地区和服务。',
  steps: [['Check routing'], ['Start inquiry', 'Inquiry draft'], ['Back to matches', 'Energy → North']],
  first: true,
  render: () => trail('Energy', 'North', 'Operations', 2),
})

route('mckinsey', {
  format: 'letter',
  goal: 'An executive needs to verify a percentage in a quarterly report against the sample size.',
  exercise: '显示团队数，打开图表数据，回到图表检查报告季度。',
  steps: [['Show team counts'], ['View exhibit data', '48 hybrid teams'], ['Return to chart', '48 hybrid']],
  first: true,
  render: () => measure('Hybrid teams', 48, 100, 'Q2 survey'),
})

route('palantir', {
  format: 'desk',
  goal: 'An intake analyst needs to transfer an inventory discrepancy with its evidence attached.',
  exercise: '准备交接，分派给运营，再退回受理，检查案例编号和差额。',
  steps: [['Prepare handoff'], ['Assign to operations', 'Owner · Operations'], ['Return to intake', '80 − 68']],
  first: true,
  render: () => trail('Case 402', '12 missing', 'Operations', 2),
})
