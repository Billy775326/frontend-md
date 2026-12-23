route('binance', {
  format: 'desk',
  goal: 'An observer needs to identify which of two simulated quotes is stale without losing the selected row.',
  exercise: '暂停更新，对照两行时间，再恢复并核对延迟标志。',
  steps: [['Pause updates'], ['Compare timestamps', '1 minute'], ['Resume feed', 'Quotes aligned']],
  after: '[role=table]',
  render: () => compareValues('BRK quote · ALP still at 10:01', '42.20', '42.36'),
})

route('chase', {
  format: 'spread',
  goal: 'A visitor comparing fictional accounts wants to check the selected minimum before proceeding.',
  exercise: '查看基础账户门槛，切到 Plus，核对条件，再切回无需最低额的选项。',
  steps: [['Review account minimum'], ['Everyday Plus', '$500'], ['Everyday', 'No minimum']],
  first: true,
  render: () => facts('Plan', 'Everyday Plus', 'Minimum balance', '$500'),
})

route('coinbase', {
  format: 'spread',
  goal: 'A wallet owner wants to reconcile a pending transfer with the settled balance exactly once.',
  exercise: '先看待处理凭据，完成转账模拟，核对同一编号和余额，再重放。',
  steps: [
    ['View TR-907 receipt'],
    ['Complete transfer', 'Settled balance · 8'],
    ['Replay pending status', 'Pending · 3 AUR'],
  ],
  after: '[role=table]',
  render: () => ledger(['Earlier balance', '5 AUR'], ['TR-907', '+3 AUR'], ['Settled balance', '8 AUR']),
})

route('kraken', {
  format: 'focus',
  goal: 'A user drafting a simulated price alert needs to understand strict inequality at the threshold.',
  exercise: '切成低于条件，测试临界值，再切成高于，核对等于阈值时的结果。',
  steps: [['Below'], ['Test threshold', 'No alert'], ['Above', 'No alert']],
  render: () => choice('Try a sample value', '$99', 'Below 100 · would trigger', '$100', 'Equal · no alert'),
})

route('mastercard', {
  format: 'spread',
  goal: 'A traveler wants to check whether the same sample benefit applies in a different region.',
  exercise: '切换到 B 区，查看地区差别，回到 A 区确认适用条件。',
  steps: [['Region B'], ['Compare regions', 'B · Excluded'], ['Region A']],
  first: true,
  render: () => facts('Studio Gold', 'Region B', 'Lounge access', 'Excluded'),
})

route('mercury', {
  format: 'spread',
  goal: 'A bookkeeper comparing an OCR result to an invoice needs to fix just the first character.',
  exercise: '放大首字符，更正编号，再撤销并核对扫描件保持原样。',
  steps: [
    ['Magnify first character'],
    ['Correct reference', 'Reference matched'],
    ['Undo correction', 'Scan · B'],
  ],
  first: true,
  render: () => checklist('Compare with Scan 19', 'B102 matches the document', 'Total remains $640'),
})

route('nerdwallet', {
  format: 'spread',
  goal: 'A reader comparing sample plans needs to tell a monthly gap from a full-year difference.',
  exercise: '展开月差额，切换十二个月，核对年差额后回到单月。',
  steps: [['Calculate difference'], ['12 months', '$48'], ['1 month', '$4']],
  first: true,
  render: () => bars('per year in USD', ['Plan A', 144], ['Plan B', 192]),
})

route('paypal', {
  format: 'focus',
  goal: 'A recipient has two equal requests and must find the one for train tickets by requester and ID.',
  exercise: '先核对 91 的请求人，切到 92 找出车票，再回到原请求。',
  steps: [['Verify requester'], ['Request 92', 'Rina Patel'], ['Request 91', 'Evan Park']],
  first: true,
  render: () => trail('Request 92', 'Rina Patel', 'Train tickets', 1),
})

route('ramp', {
  format: 'desk',
  goal: 'A traveler wants to retry one failed upload without touching receipts that already succeeded.',
  exercise: '筛选失败收据，重试酒店发票，查看空结果，再还原失败场景。',
  steps: [['Failed receipts only'], ['Retry hotel', 'No failures left'], ['Replay upload', '1 file']],
  render: () => hint('Hotel is attached. No other expense was resubmitted.'),
})

route('revolut', {
  format: 'focus',
  goal: 'A traveler sharing a screen needs to switch accounts without disclosing balances or line amounts.',
  exercise: '隐藏金额，切换欧元旅行账户，回到英镑账户再显示金额。',
  steps: [['Hide amounts'], ['Travel · EUR', '••••'], ['Daily · GBP'], ['Reveal amounts']],
  first: true,
  render: (state) =>
    facts('Account', 'Travel', 'Currency', 'EUR', 'Amounts', state.alternate ? 'Hidden' : 'Visible'),
})

route('squareup', {
  format: 'spread',
  goal: 'A cashier changing the quantity needs the receipt preview to match the current basket.',
  exercise: '先预览小票，加一杯咖啡，核对数量与金额，再减回。',
  steps: [['Print preview'], ['Add one coffee', '3 items'], ['Remove extra coffee', '2 items']],
  first: true,
  render: () => ledger(['2 coffees', '$8.00'], ['1 bun', '$3.00'], ['Total', '$11.00']),
})

route('stripe', {
  format: 'desk',
  goal: 'An integrator needs to retry a single failed webhook without redelivering an accepted endpoint.',
  exercise: '核对重发范围，只重试账单端点，检查订单端点次数，再重放。',
  steps: [['Review retry scope'], ['Retry /billing', 'Billing retry queued'], ['Replay failure']],
  after: '[role=table]',
  render: () => trail('evt_demo_412', '/billing', 'Attempt 2 queued', 2),
})

route('wise', {
  format: 'focus',
  goal: 'A sender reviewing a fictional quote wants to identify why a refresh changes the recipient amount.',
  exercise: '核对过期报价的算式，刷新后检查费用与到账额，再查看原报价。',
  steps: [['Show conversion math'], ['Refresh expired quote', '€115.20'], ['View expired quote', '£97']],
  first: true,
  render: () => ledger(['Starting amount', '£100'], ['Updated fee', '−£4'], ['For conversion', '£96']),
})
