apps.set('erp', {
  title: 'Match supplier invoice', area: 'Accounts payable', role: 'AP analyst · East division',
  zh: '采购三单匹配', task: '哪一行缺收货凭证？核对差额，把问题交给收货岗，确认没有入账。',
  initial: () => ({screen: 'match', filtered: false}),
  view(s, ux) {
    const rows = [['01　Steel bracket', 32, 32, 32, 18], ['02　Drive belt', 20, 16, 20, 24], ['03　Shaft', 8, 8, 8, 42]]
    const lines = rows.filter(r => !s.filtered || r[2] !== r[3])
    const table = ledger(['Item', 'PO', 'Received', 'Billed', 'USD / unit', ...(ux ? ['Unmatched'] : [])],
      lines.map(([label, ordered, received, billed, price]) => [label, ordered, received, billed, price,
        ...(ux ? [received === billed ? 'Matched' : `<span class="warn">${billed - received} × $${price}</span>`] : [])]))
    const head = '<div class="row"><h2>INV-408　/　North Mill</h2><b>PO-719　 ·　 USD 1,392.00</b></div>'
    if (s.screen === 'referred') return head + `<div class="receipt"><h2>Receiving query RQ-18 sent</h2>Line 02 · 4 belts · USD 96.00 on hold. Invoice not posted.</div>`
    if (s.screen === 'proof') return head + `<h2>Goods receipt · GR-513</h2>
      ${ledger(['Line 02', 'Dock', 'Units'], [['Drive belt', 'D4', 16]])}
      ${ux ? note('Invoice line 02 bills 20 belts. Ask Receiving for evidence of the other 4 before posting.') : 'Line 02 · 20 billed at USD 24 each.'}
      <div class="actions">${action('back','Back to match')}${action('send','Send query to Receiving','primary')}</div>`
    return head + `<div class="row"><b>${lines.length} of 3 lines</b>${action('filter',s.filtered ? 'Show all lines' : 'Exceptions only')}</div>
      ${table}${ux ? note('Line 02 · USD 96.00 unsupported. The invoice stays on hold until Receiving resolves the difference.') : 'Posting on hold · Receipt mismatch'}
      <div class="actions">${action('receipt','Check receipt GR-513','primary')}</div>`
  },
  act(s, id) {
    if (id === 'filter') s.filtered = !s.filtered
    if (id === 'receipt') s.screen = 'proof'
    if (id === 'back') s.screen = 'match'
    if (id === 'send' && s.screen === 'proof') s.screen = 'referred'
  }
})
