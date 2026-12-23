demo('airtable', 'Editorial calendar', 'Gallery', 'Gallery view', (s) =>
  stack(
    tabs(s, 'Grid', 'Gallery'),
    s
      ? stack(
          label('Gallery view · Record 31 selected'),
          cols(note(art('Orbit', 3, 'rings'), '#31 · In review'), box(art('Valley', 2), '#32 · Draft')),
        )
      : grid(
          [
            ['Story', 'Stage', 'Owner'],
            ['#31 · Orbit', 'In review', 'Casey'],
            ['#32 · Valley', 'Draft', 'Jo'],
          ],
          1,
        ),
  ),
)

demo('clay', 'Enrich company records', 'Keep original city', 'City preserved', (s) =>
  stack(
    grid(
      [
        ['Field', 'Existing', 'Supplier'],
        ['City', 'Porto', 'Lisbon'],
        ['Team size', '—', '32'],
      ],
      1,
    ),
    s
      ? note('City preserved · Porto', label('Team size · 32 added'), back('Review again'))
      : button('Keep original city'),
  ),
)

demo('dribbble', 'Studio shortlist', 'Save Orbit', '2 saved', (s) =>
  stack(
    row(tag('Motion design'), label(s ? '2 saved' : '1 saved')),
    cols(
      stack(art('Orbit', 3, 'rings'), flip(s, 'Save Orbit', 'Remove Orbit')),
      stack(art('Sierra', 0), tag('Already saved')),
      stack(art('Afterglow', 1, 'poster'), label('Arun · Identity')),
    ),
  ),
)

demo('figma', 'Landing page annotations', 'Zoom to pin 3', '200% · Heading', (s) =>
  cols(
    block('map')(
      box(
        label(s ? '200% · Heading' : '100% · Artboard'),
        s ? lead('03 ● Weekend') : art('03 ● Weekend', 3, 'poster'),
      ),
    ),
    stack(
      tag('03 · Heading layer'),
      quote('Mina · Can the title move up a little?'),
      flip(s, 'Zoom to pin 3', 'Fit artboard'),
    ),
  ),
)

demo('framer', 'Canvas width', 'Set 624 px', '624 px · Custom', (s) =>
  stack(
    row(flip(s, 'Set 624 px', 'Use 800 px'), tag(s ? (state.flow.width ?? 624) + ' px · Custom' : '800 px · Desktop')),
    '<div style="width:' +
      (s ? (state.flow.width ?? 624) : 800) +
      'px;max-width:100%;margin:auto">' +
      art('North journal', 4) +
      '</div>',
  ),
)

demo('miro', 'Workshop vote', 'Move idea B', 'now in slot 1', (s) =>
  stack(
    row(tag('Round 01 · 2 votes left'), flip(s, 'Move idea B', 'Undo move')),
    block('map')(
      cols(
        ...(s ? ['B · 4 votes', 'A · 1 vote'] : ['A · 1 vote', 'B · 4 votes']).map((title, i) =>
          note(
            label('Slot ' + (i + 1)),
            heading(title),
            title.startsWith('B') ? 'Better search' : 'Quick export',
          ),
        ),
      ),
    ),
    label(s ? 'B · 4 votes now in slot 1' : 'Move an idea without losing its votes.'),
  ),
)

demo('sketch', 'Symbol overrides', 'Reset label', 'Label restored', (s) =>
  stack(
    cols(
      box(label('Master'), heading('→ Continue'), 'Padding · 12'),
      note(label('Instance'), heading(s ? '★ Continue' : '★ Save draft'), 'Padding · 18'),
    ),
    row(
      flip(s, 'Reset label', 'Restore label override'),
      tag(s ? 'Label restored · Icon and padding kept' : '3 overrides'),
    ),
  ),
)

demo('webflow', 'Preflight review', 'Fix missing title', '2 blockers left', (s) =>
  cols(
    art(s ? 'Open house' : 'Untitled', 2, 'listing'),
    stack(
      heading(s ? '2 blockers left' : '3 publication blockers'),
      label('01 · Missing image caption'),
      s ? tag('02 · Title fixed') : button('Fix missing title'),
      label('03 · Broken footer link'),
    ),
  ),
)
