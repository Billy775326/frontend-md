adapt(
  'binance',
  'Keep the watched instrument fixed. Compare quote timestamps directly so readers can distinguish a stale row from a market move.',
  '固定关注标的，比较两行更新时间，暂停后用文字标出时间差。',
  'Compare timestamps',
  'Hide timing',
  'Quotes aligned',
  // Compare the received timestamps independently of the selected symbol.
  () => marketWatch(state, interactions.get('binance')),
)

adapt(
  'chase',
  'Compare the minimum requirement before opening an application. Retain the selected product and show its threshold again at review.',
  '按当前账户类型核对最低余额门槛，切换产品时复核内容跟着更新。',
  'Review account minimum',
  'Close requirements',
  'Everyday · No minimum',
  () => {
    // Recalculate the comparison against the active sample terms.
    // A missing minimum never counts as a zero-dollar minimum.
    const { action, undo } = interactions.get('chase')
    const labels = {
      action,
      undo,
    }

    return accountComparison(
      state,
      labels,
    )
  },
)

adapt(
  'coinbase',
  'Reconcile the balance by transaction ID. Move the transfer from pending to settled only once and show the arithmetic on the receipt.',
  '打开同一流水凭据，待入账金额单列，完成后核对余额只增加一次。',
  'View TR-907 receipt',
  'Close receipt',
  'Pending · 3 AUR',
  () => {
    // An out-of-order pending update belongs in receipt history.
    // Only restarting the sample reverts the completed transfer.
    const labels = interactions.get('coinbase')

    return walletActivity(
      state,
      labels,
    )
  },
)

adapt(
  'kraken',
  'Test the direction with prices on either side of the threshold and at equality. Keep the test separate from enabling notifications.',
  '用低于、等于和高于阈值的三个样本验证方向，测试不会启用通知。',
  'Test threshold',
  'Close test',
  '$100 · No alert',
  () => {
    // Sample quotes and the saved sentence share the same currency and direction.
    // Opening the test does not persist the rule.
    // The same action toggles the complete three-price test.
    const labels = interactions.get('kraken')

    return thresholdAlert(
      state,
      labels,
    )
  },
)

adapt(
  'mastercard',
  'Compare regional restrictions against one fixed card. Show expiry with the eligible region and exclusion with the other region.',
  '固定卡种对照两地权益，将有效期和排除条件分别绑定到地区。',
  'Compare regions',
  'Hide regions',
  'B · Excluded',
  () => {
    // The comparison uses one tier and travel date for both regions.
    // Unknown results are scoped to the exact trip.
    const { action, undo } = interactions.get('mastercard')
    const labels = {
      action,
      undo,
    }

    return travelBenefits(
      state,
      labels,
    )
  },
)

adapt(
  'mercury',
  'Isolate the ambiguous first glyph at document scale. Refresh only the extracted character after correction, preserving the original scan.',
  '把原件与识别值容易混淆的首字符放大核对，更正只影响识别侧。',
  'Magnify first character',
  'Fit reference',
  'Scan · B',
  (step, active, control, base) =>
    stack(
      row(control, active && tag(step ? 'Match' : 'Mismatch')),
      active && cols(lead('Scan · B'), lead('Extracted · ' + (step ? 'B' : '8'))),
      base,
    ),
)

adapt(
  'nerdwallet',
  'Compare the difference using the same term for both plans. Include the multiplier so switching periods cannot hide a change of units.',
  '两方案按同一周期算差额，同时列出月差额和月份乘数。',
  'Calculate difference',
  'Hide calculation',
  '1 × $4 = $4',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active && heading(step ? '12 × $4 = $48' : '1 × $4 = $4')),
      active && label('Plan B minus plan A · USD'),
    ),
)

adapt(
  'paypal',
  'Resolve equal amounts by requester and purpose. Show the selected request ID with the currency in the review step, including on phones.',
  '同额请求在复核时把姓名、用途、请求号和币种一起展示，避免选错人。',
  'Verify requester',
  'Close verification',
  'Evan Park · #91',
  (step, active, control, base) =>
    stack(
      control,
      active
        ? inset(
            tabs(step, 'Request 91', 'Request 92'),
            heading(step ? 'Rina Patel · #92' : 'Evan Park · #91'),
            lead('48.00 USD'),
            tag(step ? 'Train tickets' : 'Studio supplies'),
          )
        : base,
    ),
)

adapt(
  'ramp',
  'Filter the queue to failed files while retaining the affected expense. On successful retry replace the empty queue with an explicit completion state.',
  '只处理失败的酒店凭证，重试成功时显示队列已清空，退出筛选核对火车票。',
  'Failed receipts only',
  'Show all expenses',
  '1 file needs attention',
  (step, active, control, base) =>
    stack(
      control,
      active
        ? step
          ? note('Hotel receipt attached · No failures left', back('Replay upload'))
          : box(
              heading('1 file needs attention'),
              tag('Hotel · $84'),
              label('stay.pdf · Failed'),
              button('Retry hotel'),
            )
        : base,
    ),
)

adapt(
  'revolut',
  'Offer a discreet balance view while retaining account and currency labels. Keep amounts masked during account changes and restore the active ledger only.',
  '在公共场合隐藏余额和流水金额，切换账户时继续隐藏，恢复后显示当前币种。',
  'Hide amounts',
  'Reveal amounts',
  '••••',
  (step, active, control, base) => stack(control, active ? base.replace(/[£€][0-9.]+/g, '••••') : base),
)

adapt(
  'squareup',
  'Let the cashier check the print copy before handoff. Update line extensions, item count and total on each quantity change.',
  '预览打印小票，修改咖啡数量后件数、小计和总额同步重算。',
  'Print preview',
  'Back to register',
  '2 items',
  (step, active, control, base) =>
    stack(
      control,
      active
        ? inset(
            heading('Studio Café'),
            code(
              'Coffee × ' +
                (step ? '2   $8' : '1   $4') +
                '\nBun × 1      $3\n───────────────\n' +
                (step ? '3 items  $11.00' : '2 items   $7.00'),
            ),
            flip(step, 'Add one coffee', 'Remove extra coffee'),
          )
        : base,
    ),
)

adapt(
  'stripe',
  'Preview the failed endpoint separately from delivered targets. Mark queued delivery as pending until a response arrives and preserve the event ID.',
  '只核对失败端点的重试范围，排队不能记作送达，成功的端点保持一次。',
  'Review retry scope',
  'Close scope',
  'Excluded · /orders',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        quote(
          tag('Excluded · /orders'),
          step ? '/billing · Awaiting response' : '/billing · Retry eligible',
          label('evt_demo_412'),
        ),
    ),
)

adapt(
  'wise',
  'Break out the fee before exchange. After refresh, show the recipient delta against the expired quote and retain the send amount.',
  '先扣费再换算，更新报价后对照旧值标出到账差额，汇出金额不变。',
  'Show conversion math',
  'Hide conversion',
  '£97 × 1.20',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        note(
          step ? '£96 × 1.20 = €115.20' : '£97 × 1.20 = €116.40',
          step ? 'Recipient change · −€1.20' : 'Expired · Reference only',
        ),
    ),
)
