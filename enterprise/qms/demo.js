demos.set('qms', {
  theme: 'forest station',
  checkpoint: '[data-toggle="review"]',
  initial: { a: 10.1, b: '' },
  view({ s, ux, field, button, note, box, row, metric, finish }) {
    const missing = s.a === '' || s.b === ''
    const bad = [s.a, s.b].some((v) => Number(v) < 9.8 || Number(v) > 10.2)
    return (
      row(metric('检验单|Inspection', 'QI-38'), metric('标准 · mm|Spec · mm', '9.8 — 10.2')) +
      box(
        '尺寸检验|Dimension check',
        row(
          field('a', '读数 A · mm|Reading A · mm', 'number'),
          field('b', '读数 B · mm|Reading B · mm', 'number')
        ) +
          button('review', '检查读数|Check readings') +
          (s.review
            ? (ux
                ? note(
                    missing
                      ? '空值不作零处理。补齐两项后再提交。|Blanks are not zero. Enter both measurements.'
                      : '上下界均包含在合格范围内。|Both endpoints are inclusive.'
                  )
                : '') +
              finish(
                '记录判定|Record decision',
                bad ? '记录为超出范围。|Recorded out of range.' : '已记录合格。|Recorded within range.',
                missing ? '本次检查要求两个读数。|This inspection requires two readings.' : ''
              )
            : '')
      )
    )
  },
})
