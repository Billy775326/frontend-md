demo('airbnb', 'A weekend away',
  'Map view',
  'Pin 12 selected',
  (step, ux) => {
    if (ux) return ''
    return stayShortlist(
      state,
      null,
    )
  },
)

demo(
  'meta',
  'Device compatibility',
  'Generation 2',
  'Adapter required',
  (step, ux) => {
    if (ux) return ''
    return studioDock(state, null)
  },
)

demo('mydealz',
  'Community offers',
  'Expire offer',
  'Offer ended',
  (step, ux) => {
    if (ux) return ''
    return marketOffer(
      state,
      null,
    )
  },
)

demo(
  'nike',
  'Track runner',
  'Sunset',
  'Size 42 unavailable',
  (step, ux) => {
    if (ux) return ''

    return tempoRunner(state, null)
  },
)

demo(
  'ysl',
  'Atelier / Look 08',
  'Inspect weave',
  'Linen detail',
  (step, ux) => {
    if (ux) return ''
    // Keep both editions on the same garment and fabric photographs.

    return atelierLook(
      state,
      null,
    )
  },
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
