journey('claude', {
  title: 'Letters from the coast',
  action: 'Accept revision',
  outcome: 'Revision accepted',
  why: 'Give the editor a clean reading pass between reviewing the diff and accepting it. Protect both surrounding sentences and keep undo within the passage.',
  zh: '在原段落里切换修订标记和连读预览。通读不等于采纳，采纳后仍可撤回。',
  extra: 'Read revised paragraph',
  undo: 'Show revision marks',
  expected: 'Reading preview',
  journey:
    'Read the draft, accept the first edit and decline the second. Undo just the second decision, then check the proposed wording in the reading preview.',
  journeyZh: '通读改稿，采纳第一处，拒绝第二处。只撤销第二次决定，核对预览里的文字。',
  act(f, ux, event, key) {
    const [action, index] = key.split('-')
    if (action === 'focus') f.current = Number(index)
    else {
      f[index] = action === 'undo' ? undefined : action
      f.current = Number(index)
    }
    return 'focus-' + index
  },
  render(f, ux, extra, info) {
    const edits = [
      [
        'We made the crossing at the time of sunrise.',
        'We crossed at dawn.',
        'Shorten the time phrase without changing the narrator.',
      ],
      [
        'We saw the last light on the pier.',
        'The last light faded from the pier.',
        'Consider a shift away from the first-person voice.',
      ],
    ]
    const current = f.current || 0
    const preview = ux && state.alternate
    const reviewed = edits.filter((_, i) => f[i]).length
    const sentence = (i) => edits[i][Number(f[i] === 'accept' || (preview && !f[i]))]
    function review(i) {
      const [original, change, reason] = edits[i]
      const status = f[i] === 'accept' ? 'Revision accepted' : 'Original kept'
      return `<section class="edit-block" aria-label="Suggestion ${i + 1}">
        <div class="edit-line">${intent('focus-' + i, 'Suggestion ' + (i + 1), 'edit-name', 'aria-pressed="' + (current === i) + '"')}
        <span>${f[i] ? status : 'Pending'}</span></div>
        ${
          f[i]
            ? '<p>' + sentence(i) + '</p>' + intent('undo-' + i, 'Undo decision ' + (i + 1), 'text-link')
            : `<p class="change"><del aria-label="Original wording">${original}</del> <ins aria-label="Suggested wording">${change}</ins></p>
          <p class="reason">${reason}</p>
          <div class="edit-actions">${intent('accept-' + i, i ? 'Accept second edit' : 'Accept revision', 'accept')}
            ${intent('keep-' + i, i ? 'Keep second original' : 'Keep original')}</div>`
        }
      </section>`
    }
    return `<div class="writer">
      <div class="imprint"><strong>Claude</strong><span>Writing　 /　 Coast</span>${info}</div>
      <div class="draft">
        <div class="folio">Draft 04　 /　 Personal essay</div>
        <h2>Letters from the coast</h2>
        <div class="edit-line"><span role="status">${preview ? 'Reading preview · ' : ''}${reviewed} of 2 reviewed</span>${extra}</div>
        <p>The first boat left before the gulls began to call.</p>
        ${
          preview
            ? '<p>' + sentence(0) + ' ' + sentence(1) + '</p>'
            : ux
              ? edits
                  .map((_, i) =>
                    current === i
                      ? review(i)
                      : '<p>' +
                        sentence(i) +
                        ' ' +
                        intent('focus-' + i, 'Suggestion ' + (i + 1), 'text-link') +
                        '</p>',
                  )
                  .join('')
              : '<p>' + sentence(0) + ' ' + sentence(1) + '</p>'
        }
        <p>By noon the harbor was quiet again.</p>
        ${!ux ? review(0) + review(1) : ''}
        <div class="endnote">${
          preview
            ? 'Includes pending suggestions. Your decisions are unchanged.'
            : reviewed === 2
              ? 'Review complete · Both decisions can be undone.'
              : 'Editorial note　/　Keep the narrator’s voice.'
        }</div>
      </div>
    </div>`
  },
})
