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

demo(
  'nintendo-2001',
  'Media library',
  'Manuals',
  'Guide 07',
  (step, ux) => ux ? '' : consoleLibrary(state, null),
)
