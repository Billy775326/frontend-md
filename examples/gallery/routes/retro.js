route('dell-1996', {
  format: 'archive',
  goal: 'A visitor with images disabled wants to locate a portable model through text alone.',
  exercise: '进入文字索引，查找笔记本，返回目录后切回图片版。',
  steps: [['Text index'], ['Find notebook', 'N-220'], ['Back to directory'], ['Picture catalogue']],
  first: true,
  render: (state) =>
    state.alternate
      ? ''
      : hint('Text catalogue · D-440 is a desktop. Use the notebook index for portable systems.'),
})

route('nintendo-2001', {
  format: 'archive',
  goal: 'A visitor using a keyboard wants to locate the controller manual without playing a clip.',
  exercise: '打开文字菜单，切到手册，核对第七份说明的页数，再回到短片。',
  steps: [['Text menu'], ['Manuals', 'Selected · Manuals'], ['Clips', 'Selected · Clips']],
  render: () => facts('Manual', '07', 'Topic', 'Controller setup', 'Length', '8 pages'),
})
