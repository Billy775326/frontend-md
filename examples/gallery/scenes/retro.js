demo('dell-1996', 'Computer directory', 'Text index', 'Model D-440', (s) =>
  stack(
    row(flip(s, 'Text index', 'Picture catalogue'), tag('1996 collection')),
    s
      ? grid([
          ['Model', 'Family', 'Reference'],
          ['Model D-440', 'Desktop', 'A04'],
          ['Model N-220', 'Notebook', 'B16'],
        ])
      : cols(art('Desktop / D-440', 2, 'desktop'), art('Notebook / N-220', 0, 'notebook')),
  ),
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
