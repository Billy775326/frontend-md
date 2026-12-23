demo('bmw', 'Compare trims', 'Differences only', '1 difference', (s) =>
  stack(
    row(tag('Touring / Electric'), flip(s, 'Differences only', 'Show all equipment')),
    grid([
      ['Equipment', 'Core', 'Sport'],
      ...(s ? [] : [['Drive', 'Electric', 'Electric']]),
      ['Wheels', '18 in', '20 in'],
      ...(s ? [] : [['Seats', '5', '5']]),
    ]),
    label(s ? '1 difference · Both electric trims selected' : '3 items · Two electric trims'),
  ),
)

demo('bmw-m', 'Circuit analysis', 'Sector 2', '00:34 — 01:02', (s) =>
  cols(
    art('Sector ' + (s + 1), 4, s ? 'sector2' : 'sector1'),
    stack(
      tabs(s, 'Sector 1', 'Sector 2'),
      heading(s ? '00:34 — 01:02' : '00:00 — 00:34'),
      meter(s ? 68 : 37),
      label('Lap 04 · Recorded session'),
    ),
  ),
)

demo('bugatti', 'Exterior details', 'Inspect wheel', 'Detail 01', (s) =>
  stack(
    art(s ? 'Detail 01' : 'Side profile', 4, s ? 'alloy' : 'coupe'),
    row(
      flip(s, 'Inspect wheel', 'Return to side profile'),
      label(s ? 'Alloy pattern · Front wheel' : 'Camera 2 · Driver side'),
    ),
  ),
)

demo('ferrari', 'Racing archive', '1984 season', 'Monza · 1984', (s) =>
  cols(
    art('Heritage', 0, 'heritage'),
    stack(
      tabs(s, '1983 season', '1984 season'),
      label('Video paused'),
      heading(s ? 'Monza · 1984' : 'Monza · 1983'),
      s ? 'Archive 84 · Chassis notes and pit log' : 'Archive 83 · Starting grid and team notes',
    ),
  ),
)

demo('lamborghini', 'Exterior finish', 'Glacier blue', 'Blue selected', (s) =>
  stack(
    art('', s ? 1 : 5, 'wedge'),
    row(tabs(s, 'Solar gold', 'Glacier blue'), tag(s ? 'Blue selected' : 'Gold selected')),
    label('Locked camera · Side profile · Studio light'),
  ),
)

demo('renault', 'Build your package', 'Choose touring', 'Replace sport wheels?', (s) =>
  cols(
    art('City edition', 5, 'compact'),
    stack(
      tag('Current · Sport'),
      label('19 in sport wheels'),
      s
        ? note(heading('Replace sport wheels?'), 'Touring includes 17 in wheels.', back('Cancel replacement'))
        : button('Choose touring'),
    ),
  ),
)

demo('tesla', 'Review your build', 'Edit finish', 'Finish options', (s) =>
  stack(
    art('Touring', s === 2 ? 0 : 4, 'touring'),
    row(tag('Long range'), tag('Five seats'), label(s === 2 ? 'Red' : 'Graphite')),
    s === 1
      ? stack(heading('Finish options'), row(button('Use red', 2), back('Keep graphite')))
      : button('Edit finish'),
  ),
)
