demo('binance', 'Market watch', 'Pause updates', 'Delayed', (s) =>
  stack(
    grid(
      [
        ['Pair', 'Last quote', 'As of'],
        ['ALP / USD', '12.40', s ? '10:01 · Delayed' : '10:01'],
        ['BRK / USD', s ? '42.36' : '42.20', s ? '10:02' : '10:01'],
      ],
      1,
    ),
    row(tag('ALP selected'), flip(s, 'Pause updates', 'Resume feed')),
    label('Fictional instruments · Simulation'),
  ),
)

demo('chase', 'Choose an account', 'Everyday Plus', 'Plus selected', (s) =>
  stack(
    cols(
      box(heading('Everyday'), 'No minimum balance'),
      box(heading('Everyday Plus'), 'Minimum balance · $500'),
    ),
    tabs(s, 'Everyday', 'Everyday Plus'),
    note(s ? 'Everyday Plus selected · Review $500 minimum' : 'Everyday selected · No minimum'),
  ),
)

demo('coinbase', 'Asset activity', 'Complete transfer', 'Settled balance · 8', (s) =>
  stack(
    row(tag('Sample asset · AUR'), label('Wallet 19')),
    lead(s ? 'Settled balance · 8 AUR' : 'Settled balance · 5 AUR'),
    grid(
      [
        ['Reference', 'Amount', 'State'],
        ['TR-907', '+3 AUR', s ? 'Complete' : 'Pending'],
      ],
      1,
    ),
    flip(s, 'Complete transfer', 'Replay pending status'),
  ),
)

demo('kraken', 'Price alert', 'Below', 'falls below', (s) =>
  inset(
    box(
      row(tag('Demo pair · AUR / USD'), tag('100 USD')),
      tabs(s, 'Above', 'Below'),
      lead('Notify me when AUR ' + (s ? 'falls below' : 'rises above') + ' $100.'),
      label('Rule preview · No notification sent'),
    ),
  ),
)

demo('mastercard', 'Travel benefits', 'Region B', 'Unavailable in Region B', (s) =>
  stack(
    tabs(s, 'Region A', 'Region B'),
    cols(
      art('Studio Gold', 0, 'pass'),
      stack(
        heading('Lounge access'),
        s ? note('Unavailable in Region B · Local partners excluded.') : tag('Eligible until June 30'),
        label('Sample card · Studio Gold'),
      ),
    ),
  ),
)

demo('mercury', 'Invoice review', 'Correct reference', 'Reference matched', (s) =>
  cols(
    box(label('Original · Scan 19'), heading('North Studio'), lead('Invoice #B102'), label('Total · $640')),
    note(
      label('Extracted fields'),
      heading(s ? '#B102' : '#8102'),
      'Total · $640',
      flip(s, 'Correct reference', 'Undo correction'),
      label(s ? 'Reference matched' : 'Check first character'),
    ),
  ),
)

demo('nerdwallet', 'Compare plan costs', '12 months', '12-month totals', (s) =>
  stack(
    tabs(s, '1 month', '12 months'),
    heading(s ? '12-month totals' : 'Monthly totals'),
    cols(
      box(stat('Plan A · $12 monthly', s ? '$144' : '$12', 75)),
      note(stat('Plan B · $16 monthly', s ? '$192' : '$16', 100)),
    ),
  ),
)

demo('paypal', 'Requests for $48', 'Request 92', 'Rina Patel', (s) =>
  inset(
    tabs(s, 'Request 91', 'Request 92'),
    box(
      label('Requested by'),
      heading(s ? 'Rina Patel' : 'Evan Park'),
      lead('48.00 USD'),
      label(s ? '#92 · Train tickets' : '#91 · Studio supplies'),
    ),
  ),
)

demo('ramp', 'Missing receipts', 'Retry hotel', 'Hotel receipt attached', (s) =>
  stack(
    grid(
      [
        ['Expense', 'File', 'Status'],
        ['Train · $18', 'rail.pdf', 'Attached'],
        ['Hotel · $84', 'stay.pdf', s ? 'Attached' : 'Failed'],
      ],
      2,
    ),
    s ? note('Hotel receipt attached · Train unchanged', back('Replay upload')) : button('Retry hotel'),
  ),
)

demo('revolut', 'My accounts', 'Travel · EUR', '€820.00', (s) =>
  stack(
    tabs(s, 'Daily · GBP', 'Travel · EUR'),
    cols(
      art(s ? 'Travel' : 'Daily', s ? 3 : 1, 'wallet'),
      box(
        label(s ? 'Travel · EUR' : 'Daily · GBP'),
        heading(s ? '€820.00' : '£310.00'),
        s ? 'Rail ticket · −€42' : 'Books · −£28',
      ),
    ),
  ),
)

demo('squareup', 'Receipt preview', 'Add one coffee', '$11.00', (s) =>
  inset(
    box(
      heading('Studio Café'),
      grid([
        ['Item', 'Qty', 'Total'],
        ['Coffee', s ? 2 : 1, s ? '$8' : '$4'],
        ['Bun', 1, '$3'],
      ]),
      lead(s ? 'Total · $11.00' : 'Total · $7.00'),
      flip(s, 'Add one coffee', 'Remove one coffee'),
    ),
  ),
)

demo('stripe', 'Webhook delivery', 'Retry /billing', 'Billing retry queued', (s) =>
  stack(
    row(tag('evt_demo_412'), label('invoice.created')),
    grid(
      [
        ['Endpoint', 'Result', 'Attempts'],
        ['/orders', '200 OK', 1],
        ['/billing', s ? 'Queued' : '503', s ? 2 : 1],
      ],
      2,
    ),
    s
      ? note('Billing retry queued · /orders remains at one attempt.', back('Replay failure'))
      : button('Retry /billing'),
  ),
)

demo('wise', 'Transfer quote', 'Refresh expired quote', '€115.20', (s) =>
  inset(
    note(label('You send'), heading('£100.00'), label('Recipient gets'), heading(s ? '€115.20' : '€116.40')),
    row(tag(s ? 'Fee £4' : 'Fee £3'), label('£1 = €1.20 · Sample rate')),
    s
      ? stack('Terms changed · Review before continuing.', back('View expired quote'))
      : button('Refresh expired quote'),
  ),
)
