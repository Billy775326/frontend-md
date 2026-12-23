adapt(
  'bmw',
  'Give wheel sizes a shared unit switch above the comparison. Preserve the powertrain and both trims across filtering.',
  '两列同步换算轮径，只看差异时保留单位和两款电动车型。',
  'Use millimetres',
  'Use inches',
  '457.2 mm',
  (step, active, control, base) =>
    stack(
      row(control, label('Wheel diameter · Core / Sport')),
      active ? base.replace('18 in', '457.2 mm').replace('20 in', '508 mm') : base,
    ),
)

adapt(
  'bmw-m',
  'Scrub between sectors using the numbered controls. Put elapsed time beside the selected interval so a driver need not subtract timestamps.',
  '在赛段时间轴上同时核对单段用时和起止时间，换段后更新定位。',
  'Show splits',
  'Hide splits',
  '34 seconds',
  (step, active, control, base) =>
    stack(
      base,
      row(control, tag('Lap 04')),
      active &&
        cols(
          stat('Sector 1' + (!step ? ' · Current' : ''), '34 seconds', 100),
          stat('Sector 2' + (step ? ' · Current' : ''), '28 seconds', 82),
        ),
    ),
)

adapt(
  'bugatti',
  'Expose a numbered inspection key outside the photograph. Retain the camera number when moving between the silhouette and wheel.',
  '在照片外按编号定位工艺细节，进出轮毂特写保留相机角度。',
  'Show inspection key',
  'Hide key',
  '01 · Front alloy',
  (step, active, control, base) =>
    stack(
      base,
      row(control, label('Camera 2')),
      active &&
        row(tag('01 · Front alloy'), step ? 'Radial pattern · Close view' : 'Driver side · Front wheel'),
    ),
)

adapt(
  'ferrari',
  'Let readers replace film with a chronological text index. Follow the selected season without starting playback.',
  '可直接切到赛季文字索引，换年份时标出当季记录，全程不自动播放。',
  'Text archive',
  'Show film still',
  'Season index',
  (step, active, control, base) =>
    active
      ? stack(
          row(control, heading('Season index')),
          tabs(step, '1983 season', '1984 season'),
          grid(
            [
              ['Circuit', 'Record'],
              ['Monza · 1983', 'Starting grid and team notes'],
              ['Monza · 1984', 'Chassis notes and pit log'],
            ],
            step + 1,
          ),
        )
      : stack(base, control),
)

adapt(
  'lamborghini',
  'Put both finishes under the same studio light for comparison. Leave the selection and camera independent of comparison mode.',
  '在同一机位并排看两种车漆，切换选择不会改变光照或取景。',
  'Compare paints',
  'Single car',
  'Fixed lighting',
  (step, active, control, base) =>
    active
      ? stack(
          row(control, label('Fixed lighting · Side profile')),
          cols(art('Solar gold', 5, 'wedge'), art('Glacier blue', 1, 'wedge')),
          tabs(step, 'Solar gold', 'Glacier blue'),
          tag(step ? 'Blue selected' : 'Gold selected'),
        )
      : stack(base, control),
)

adapt(
  'renault',
  'Show the conflicting wheel sets before the replacement prompt. Mark the installed set explicitly and let cancellation preserve it.',
  '在确认前对齐两套餐件轮径，明确哪一项会被替换，取消后仍显示原厂运动轮。',
  'Compare wheel sets',
  'Hide comparison',
  'Sport · Installed',
  (step, active, control, base) =>
    stack(
      row(control, label('Only one set fits')),
      active &&
        grid(
          [
            ['Package', 'Wheels'],
            ['Sport · Installed', '19 in'],
            ['Touring · Proposed', '17 in'],
          ],
          1,
        ),
      base,
    ),
)

adapt(
  'tesla',
  'Keep a compact build receipt within reach of the paint step. Refresh only the changed finish on confirmation and retain seating and range.',
  '选漆时可以随时核对配置单，确认后只更新车漆，座位和续航保持原选项。',
  'Review selections',
  'Close receipt',
  'Cabin · Five seats',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        quote(
          heading('Touring · Long range'),
          'Cabin · Five seats',
          tag('Paint · ' + (step === 2 ? 'Red' : 'Graphite')),
        ),
    ),
)
