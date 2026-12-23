journey('anthropic', {
  title: 'Can readers trace a claim?',
  action: 'Evidence [3]',
  outcome: 'Appendix C',
  why: 'Anchor the study limits to Finding 03. Keep the passage on screen so readers can judge whether the evidence applies to them.',
  zh: '在引句旁就能核对样本范围，展开附录时仍看得见论点。',
  extra: 'Check study scope',
  undo: 'Hide scope',
  expected: '12 desktop sessions',
  journey:
    'Read the third finding, check who was studied and return to the same sentence. Open the second citation to try a failed lookup.',
  journeyZh: '从第三条结论核实样本范围，再回到原句。第二条引用可体验失败重试。',
  act(f, ux, event, key) {
    if (key === 'return') {
      const source = f.source
      f.source = 0
      return 'source-' + source
    }
    if (key === 'retry') f.retried = true
    else f.source = Number(key.slice(-1))
    return f.source === 2 && !f.retried ? 'retry' : 'return'
  },
  key(f, ux, event) {
    if (event.key === 'Escape' && f.source) return this.act(f, ux, event, 'return')
  },
  render(f, ux, extra, info) {
    const claims = [
      [
        'Reading order',
        'Readers looked for the main finding before checking the method.',
        'The brief began with a short summary. Readers could open supporting notes in any order.',
      ],
      [
        'Finding the source',
        'A numbered reference gave readers a way to check the passage.',
        'Readers followed a reference and looked for the corresponding sentence in a short report.',
      ],
      [
        'Returning to the text',
        'Eight readers returned to the passage without help.',
        'Eight of twelve readers returned unaided. The study covered short reports on desktop only.',
      ],
    ]
    const source = f.source
    const pending = source === 2 && !f.retried
    const citation = source
      ? `<section class="citation" aria-label="Source note">
      <div class="citation-label">Appendix ${'ABC'[source - 1]}　 /　 Study 03</div>
      ${
        pending
          ? '<p role="alert">The note could not be loaded. Your place is saved.</p>' +
            intent('retry', 'Retry note')
          : '<p>' + claims[source - 1][2] + '</p>'
      }
      ${intent('return', 'Return to finding 0' + source, 'text-link')}</section>`
      : ''
    return `<div class="paper">
      <div class="imprint"><strong>Anthropic</strong><span>Research</span>${info}</div>
      <div class="paper-heading"><div class="folio">Field notes　 /　 Reading study　 /　 03</div>
        <h2><b>Can readers</b> trace a claim?</h2>
        <p>How readers move between a research brief and its sources.</p>
        <div class="byline">Research desk　 ·　 1 min read ${extra}</div>
        ${ux && state.alternate ? '<p class="scope-note">12 desktop sessions · Short reports only · Fictional study</p>' : ''}
      </div>
      <div class="manuscript">
        ${claims
          .map(
            ([name, claim], i) => `<section class="finding">
          <span class="number">0${i + 1}</span><div><h3>${name}</h3><p>${claim}
          ${intent('source-' + (i + 1), 'Evidence [' + (i + 1) + ']', 'text-link', 'aria-expanded="' + (source === i + 1) + '"')}</p>
          ${ux && source === i + 1 ? citation : ''}</div></section>`,
          )
          .join('')}
        <p class="closing">A return to the text tells us where a reader went. It cannot tell us whether they understood the claim.</p>
      </div>
      ${!ux ? citation : ''}
      <div class="colophon">Field notes　 /　 03 <span>Illustrative study</span></div>
    </div>`
  },
})
