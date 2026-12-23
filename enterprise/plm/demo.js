demos.set('plm', {
  theme: 'steel ledger',
  checkpoint: '[data-toggle="cascade"]',
  initial: { memo: 'BOM-88 · R4' },
  view({ s, ux, field, button, mark, note, box, table, finish }) {
    return (
      table(
        ['部件|Part', '版本|Version', '签出人|Owner'],
        [
          ['AX-10', 'R4', s.done ? '—' : 'Billy'],
          ['↳ AX-10A', 'R2', s.done ? '—' : 'Billy'],
          ['↳ AX-10B', 'R1', s.done ? '—' : 'Billy'],
        ]
      ) +
      button('cascade', s.cascade ? '取消签入|Cancel check-in' : '级联签入|Cascade check-in') +
      (s.cascade
        ? box(
            'AX-10 · R4',
            field('memo', '修订说明|Revision note', 'memo') +
              (ux
                ? note(
                    '签入包含两个子件。取消签入将保留所有签出状态。|Includes both children. Cancelling leaves them checked out.'
                  ) + mark('skip', '跳过说明并签入|Skip note on check-in')
                : '') +
              finish(
                '确认签入|Check in',
                ux && s.skip
                  ? '已签入，未附说明。|Checked in without a note.'
                  : '已签入并附修订说明。|Checked in with note.',
                ux && !s.skip && !s.memo.trim() ? '填写说明或选择跳过。|Enter a note or choose skip.' : ''
              )
          )
        : '')
    )
  },
})
