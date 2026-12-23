demos.set('met', {
  theme: 'indigo mobile',
  checkpoint: '[data-choice="direction"][data-value="1"]',
  initial: { threshold: 120 },
  live: true,
  view({ s, ux, field, pick, note, box, finish }) {
    return box(
      '新增线索|New leads',
      pick('direction', '高于目标|Above goal', '低于目标|Below goal') +
        field('threshold', '目标值|Goal', 'number') +
        pick('period', '每小时|Hourly', '每天|Daily', '每周|Weekly') +
        (ux
          ? note(
              ['每小时', '每天', '每周'][s.period || 0] +
                '检查，' +
                (s.direction ? '低于' : '高于') +
                s.threshold +
                ' 时提醒 Billy。|Check ' +
                ['hourly', 'daily', 'weekly'][s.period || 0] +
                ', alert Billy ' +
                (s.direction ? 'below ' : 'above ') +
                s.threshold +
                '.'
            )
          : '') +
        finish(
          '保存提醒|Save alert',
          '提醒已保存在本次演示中。|Alert saved locally.',
          !(s.threshold > 0) ? '请输入正数目标。|Enter a positive target.' : ''
        )
    )
  },
})
