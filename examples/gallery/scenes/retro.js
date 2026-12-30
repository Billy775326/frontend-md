demo(
  'dell-1996',
  'Computer directory',
  'Text index',
  'Model D-440',
  (step, ux) => {
    if (ux) return ''

    // The two catalogues share the printed references.
    return computerDirectory(state, null)
  },
)

demo('nintendo-2001', 'Media library', 'Manuals', 'Guide 07', (s) =>
  block('retro stack')(
    tabs(s, 'Clips', 'Manuals'),
    cols(
      art(s ? 'Guides' : 'Clips', s ? 1 : 3, s ? 'docs' : 'clip'),
      stack(
        heading(s ? 'Guide 07' : 'Clip 04'),
        s ? 'Controller setup · 8 pages' : 'Studio tour · 3 min',
        label('Reduced motion · Direct navigation'),
      ),
    ),
  ),
)
