route('airbnb', {
  format: 'stage',
  goal: 'Two guests comparing a short stay need to match a map pin to the total for their dates.',
  exercise: '展开每晚均价，切地图找 12 号房源，再回列表核对人数与两晚总价。',
  steps: [['Show nightly average'], ['Map view', 'Pin 12 selected'], ['Return to list', '$140']],
  first: true,
  render: () => ledger(['Hill house · May 08–10', '2 nights'], ['Guests', '2'], ['Stay total', '$280']),
})

route('meta', {
  format: 'stage',
  goal: 'A customer with an existing dock needs to check a second-generation device before choosing an accessory.',
  exercise: '对照接口再切第二代，找出转接需求，切回第一代复核。',
  steps: [['Compare connectors'], ['Generation 2', 'Adapter required'], ['Generation 1']],
  render: () => trail('Studio II', 'Adapter', 'Charging dock', 1),
})

route('mydealz', {
  format: 'spread',
  goal: 'A bargain hunter needs to distinguish community interest from a currently usable promotion.',
  exercise: '先核对会员要求，让优惠过期，再回到有效状态复核可用性。',
  steps: [['Check eligibility'], ['Expire offer', 'Offer ended'], ['View active offer', 'Membership required']],
  first: true,
  render: () => facts('Interest', '482 votes', 'Redemption', 'Closed'),
})

route('nike', {
  format: 'stage',
  goal: 'A runner committed to EU 42 wants a color change without silently changing shoe size.',
  exercise: '查 42 码库存，换到日落色，找到有货配色并切回。',
  steps: [['Find EU 42 colors'], ['Sunset', 'Size 42 unavailable'], ['Slate', 'Slate · Available']],
  render: () => facts('Size held', 'EU 42', 'Length', '26.5 cm', 'Alternative', 'Slate'),
})

route('ysl', {
  format: 'stage',
  goal: 'A shopper wants to inspect the fabric of a saved jacket without losing size or finish.',
  exercise: '记住当前造型，进入面料细节，回到外套，核对颜色与尺码后取消记录。',
  steps: [
    ['Remember this look'],
    ['Inspect weave', 'Linen detail'],
    ['Back to jacket', 'Look 08 saved'],
    ['Forget look'],
  ],
  first: true,
  render: () => facts('Look 08', 'Espresso', 'Size', '40', 'Detail', 'Linen'),
})

route('shopify', {
  format: 'spread',
  goal: 'A merchant wants to see a long title on a phone while trying a theme that is still unpublished.',
  exercise: '试装 Studio，切到手机宽度检查长标题，离开预览核对线上主题。',
  steps: [['Try Studio'], ['Preview phone', 'Unpublished draft'], ['Fit storefront'], ['Leave preview']],
  first: true,
  render: () => facts('Live', 'Canvas', 'Trial', 'Studio', 'Status', 'Draft'),
})

route('starbucks', {
  format: 'focus',
  goal: 'A commuter changing pickup stores wants to retain the drink details while identifying the unavailable ingredient.',
  exercise: '打开饮品摘要，更换到车站门店，核对规格与冰量，返回原店。',
  steps: [['Review drink'], ['Central station', 'Oat drink unavailable'], ['West end', 'West end · Grande']],
  first: true,
  render: () =>
    checklist('Before choosing a substitute', 'Keep Grande', 'Keep light ice', 'Confirm milk with customer'),
})
