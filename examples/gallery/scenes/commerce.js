demo('airbnb', 'A weekend away', 'Map view', 'Pin 12 selected', (s) =>
  stack(
    row(tag('May 08 – 10'), tag('2 guests'), flip(s, 'Map view', 'Return to list')),
    cols(
      stack(art('Hill house', 2, 'house'), heading('Hill house · $280 total'), label('Saved · #12')),
      s
        ? stack(art('Pin 12', 1, 'route'), tag('Pin 12 selected · $280'))
        : stack(art('Sunrise loft', 0, 'loft'), heading('Sunrise loft · $320 total')),
    ),
  ),
)

demo('meta', 'Device compatibility', 'Generation 2', 'Adapter required', (s) =>
  cols(
    art(s ? 'Studio II' : 'Studio I', s ? 4 : 1, 'device'),
    stack(
      tabs(s, 'Generation 1', 'Generation 2'),
      heading('Charging dock'),
      s ? note('Adapter required · Different connector') : tag('Direct connection'),
    ),
  ),
)

demo('mydealz', 'Community offers', 'Expire offer', 'Offer ended', (s) =>
  cols(
    art('Studio Mini', 2, 'device'),
    stack(
      row(tag('482 votes'), label('Pixel Market')),
      heading('Portable screen · $80'),
      s
        ? note('Offer ended · Code unavailable', back('View active offer'))
        : stack(label('Members only · While supplies last'), button('Expire offer')),
    ),
  ),
)

demo('nike', 'Track runner', 'Sunset', 'Size 42 unavailable', (s) =>
  cols(
    art('Tempo 03', s ? 0 : 4, 'shoe'),
    stack(
      heading('Road edition'),
      tabs(s, 'Slate', 'Sunset'),
      row(tag('EU 42'), label('26.5 cm')),
      s ? note('Size 42 unavailable · Choose Slate to keep this size.') : label('In stock · Slate / 42'),
    ),
  ),
)

demo('ysl', 'Atelier / Look 08', 'Inspect weave', 'Linen detail', (s) =>
  cols(
    '<div style="min-height:215px;background:repeating-linear-gradient(' +
      (s ? 45 : 80) +
      'deg,#32302f 0 4px,#76695f 5px ' +
      (s ? 14 : 6) +
      'px)"></div>',
    inset(
      label('COLLECTION 08'),
      heading(s ? 'Linen detail' : 'Tailored jacket'),
      row(tag('Espresso'), tag('Size 40')),
      flip(s, 'Inspect weave', 'Back to jacket'),
    ),
  ),
)

demo('shopify', 'Storefront themes', 'Try Studio', 'Unpublished draft', (s) =>
  stack(
    row(tag('Live · Canvas'), flip(s, 'Try Studio', 'Leave preview')),
    cols(
      art(s ? 'Studio' : 'Canvas', s ? 0 : 4, 'poster'),
      box(
        label(s ? 'Unpublished draft' : 'Current theme'),
        heading('Handmade stoneware breakfast set with linen napkins'),
        label('Collection 04 · $79'),
      ),
    ),
  ),
)

demo('starbucks', 'Pickup order', 'Central station', 'Oat drink unavailable', (s) =>
  stack(
    tabs(s, 'West end', 'Central station'),
    cols(
      box(heading('Iced latte'), row(tag('Grande'), tag('Light ice'), tag('Oat drink'))),
      note(
        heading(s ? 'Oat drink unavailable' : 'All choices available'),
        s ? 'Size and ice retained · Change milk or store.' : 'Ready for pickup review',
      ),
    ),
  ),
)
