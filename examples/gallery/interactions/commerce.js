adapt(
  'airbnb',
  'Give both listings the same nightly price basis. Keep the stay total, dates and selected pin together when moving to the map.',
  '两晚总价旁可切换均价，打开地图后保留日期、人数、选中房源和总价。',
  'Show nightly average',
  'Totals only',
  '$140 / night',
  (step, active, control, base) =>
    stack(
      row(control, label('2 nights · May 08–10')),
      active
        ? base
            .replace('$280 total', '$280 total · $140 / night')
            .replace('$320 total', '$320 total · $160 / night')
        : base,
    ),
)

adapt(
  'meta',
  'Place a connector matrix under the product image. Highlight the selected generation while leaving the alternative visible for comparison.',
  '在产品图下按代际对齐充电底座接口，换代时高亮当前行并提示所需转接件。',
  'Compare connectors',
  'Close matrix',
  'Studio II · Adapter',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        grid(
          [
            ['Device', 'Dock'],
            ['Studio I', 'Direct'],
            ['Studio II · Adapter', 'Different connector'],
          ],
          step + 1,
        ),
    ),
)

adapt(
  'mydealz',
  'Separate historic votes from current eligibility. Keep the conditions readable after expiry and remove any suggestion of redemption.',
  '把历史票数和当前资格分开，过期后保留条件和评价，移除可兑换暗示。',
  'Check eligibility',
  'Hide eligibility',
  'Membership required',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active && tag(step ? 'Expired · No redemption' : 'Membership required')),
      active && label('482 votes reflect interest only.'),
    ),
)

adapt(
  'nike',
  'Let shoppers pin their size before exploring colors. Show the exact in-stock combination and a direct way back from the unavailable finish.',
  '先锁定尺码，再对比两种配色的库存。选到缺货组合时可直接回到同尺码有货款。',
  'Find EU 42 colors',
  'Hide stock by color',
  'Slate · Available',
  (step, active, control, base) =>
    stack(
      base,
      row(control, label('EU 42 · 26.5 cm')),
      active && row(button('Slate · Available', 0, step ? 'primary' : ''), tag('Sunset · Sold out')),
    ),
)

adapt(
  'shopify',
  'Test long product names in a phone-width storefront before publishing. Preserve the live theme label outside the constrained preview.',
  '用真实长度的商品名检查窄屏换行，切换草稿时线上主题标记始终留在预览外。',
  'Preview phone',
  'Fit storefront',
  'Phone · 320 px',
  (step, active, control, base) =>
    stack(
      row(control, tag(active ? 'Phone · 320 px' : 'Responsive')),
      active
        ? '<div style="width:min(320px,100%);margin:auto">' +
            base.replace('class="columns"', 'class="stack"') +
            '</div>'
        : base,
    ),
)

adapt(
  'starbucks',
  'Summarize the drink separately from store availability. If the milk becomes unavailable, interrupt review while preserving the compatible choices.',
  '切店后复核饮品，保留杯型和冰量，缺货时明确需要重新选奶或门店。',
  'Review drink',
  'Edit drink',
  'West end · Grande',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        note(
          heading((step ? 'Central station' : 'West end') + ' · Grande'),
          row(tag('Light ice'), step ? 'Choose another store for oat drink' : 'Oat drink · Available'),
        ),
    ),
)

adapt(
  'ysl',
  'Keep a minimal fitting note below the image. Carry color and size into the fabric inspection without covering the weave.',
  '把试穿记录放在照片外，切换织物细节时保留色号和尺码。',
  'Remember this look',
  'Forget look',
  'Look 08 saved',
  (step, active, control, base) => stack(base, row(control, active && tag('Look 08 saved · Espresso / 40'))),
)
