adapt(
  'airbnb',
  'Give both listings the same nightly price basis. Keep the stay total, dates and selected pin together when moving to the map.',
  '两晚总价旁可切换均价，打开地图后保留日期、人数、选中房源和总价。',
  'Show nightly average',
  'Totals only',
  '$140 / night',
  () => {
    // Both views use the applied dates and selected listing.
    const labels = interactions.get('airbnb')

    return stayShortlist(
      state,
      labels,
    )
  },
)

adapt(
  'meta',
  'Place a connector matrix under the product image. Highlight the selected generation while leaving the alternative visible for comparison.',
  '在产品图下按代际对齐充电底座接口，换代时高亮当前行并提示所需转接件。',
  'Compare connectors',
  'Close matrix',
  'Studio II · Adapter',
  (step, alternate) => {
    // Preserve the owned revision across generation and comparison changes.
    // A suggested replacement is only a preview, never a new selection.
    const { action, undo } = interactions.get('meta')
    return studioDock(
      {
        step,
        alternate,
        ux: true,
        flow: state.flow,
      },
      { action, undo },
    )
  },
)

adapt(
  'mydealz',
  'Separate historic votes from current eligibility. Keep the conditions readable after expiry and remove any suggestion of redemption.',
  '把历史票数和当前资格分开，过期后保留条件和评价，移除可兑换暗示。',
  'Check eligibility',
  'Hide eligibility',
  'Membership required',
  () => {
    const labels = interactions.get('mydealz')
    // Expiry and stock come from the offer, independent of the vote score.

    return marketOffer(state, labels)
  },
)

adapt(
  'nike',
  'Let shoppers pin their size before exploring colors. Show the exact in-stock combination and a direct way back from the unavailable finish.',
  '先锁定尺码，再对比两种配色的库存。选到缺货组合时可直接回到同尺码有货款。',
  'Find EU 42 colors',
  'Hide stock by color',
  'Slate · Available',
  () => {
    // Availability belongs to a size and finish together.
    const labels = interactions.get('nike')

    return tempoRunner(state, labels)
  },
)

adapt(
  'shopify',
  'Test long product names in a phone-width storefront before publishing. Preserve the live theme label outside the constrained preview.',
  '用真实长度的商品名检查窄屏换行，切换草稿时线上主题标记始终留在预览外。',
  'Preview phone',
  'Fit storefront',
  'Phone · 320 px',
  () => {
    // Screen size is independent of the theme draft. Leave the
    // published Canvas reference outside the sample storefront.
    const labels = interactions.get('shopify')
    return stonewareShop(
      state,
      labels,
    )
  },
)

adapt(
  'starbucks',
  'Summarize the drink separately from store availability. If the milk becomes unavailable, interrupt review while preserving the compatible choices.',
  '切店后复核饮品，保留杯型和冰量，缺货时明确需要重新选奶或门店。',
  'Review drink',
  'Edit drink',
  'West end · Grande',
  () => {
    // Keep the original milk choice while the customer compares
    // alternatives. Only an explicit choice updates the ticket.
    // Store changes never replace the selected cup or ice.
    const labels = interactions.get('starbucks')
    return lattePickup(
      state,
      labels,
    )
  },
)

adapt(
  'ysl',
  'Keep a minimal fitting note below the image. Carry color and size into the fabric inspection without covering the weave.',
  '把试穿记录放在照片外，切换织物细节时保留色号和尺码。',
  'Remember this look',
  'Forget look',
  'Look 08 saved',
  () => atelierLook(state, interactions.get('ysl')),
)
