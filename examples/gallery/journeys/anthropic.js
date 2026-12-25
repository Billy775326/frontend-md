journey('anthropic', {
  title: 'Can readers trace a claim?',
  action: 'Evidence [3]',
  outcome: 'Appendix C',
  why: 'Anchor the study limits to Finding 03. Keep the passage on screen so readers can judge whether the evidence applies to them.',
  zh: '在引句旁就能核对样本范围，展开附录时仍看得见论点。',
  extra: 'Check phone evidence',
  undo: 'Show desktop result',
  expected: 'No phone sessions',
  journey:
    'Read the third finding, check who was studied and return to the same sentence. Open the second citation to try a failed lookup.',
  journeyZh: '从第三条结论核实样本范围，再回到原句。第二条引用可体验失败重试。',
  act(f, ux, event, key) {
    if (key === 'cite-lead') {
      f.source = 3
      f.fromLead = true
      return 'citation-title'
    }
    if (key === 'undo-note') {
      f.saved = f.previous
      f.previous = null
      return 'saved-note'
    }
    if (key === 'return' || (f.source && key === 'source-' + f.source)) {
      const source = f.source
      f.source = 0
      const back = ux && f.fromLead && key === 'return' ? 'cite-lead' : 'source-' + source
      f.fromLead = false
      return back
    }
    if (key === 'desktop' || key === 'phone') {
      state.alternate = key === 'phone'
      return key
    }
    if (key === 'save-note') {
      const selected = state.alternate ? 'phone' : 'desktop'
      if (f.saved !== selected) f.previous = ux ? f.saved : null
      f.saved = selected
      return 'saved-note'
    }
    if (key === 'remove-note') {
      f.previous = ux ? f.saved : null
      f.saved = null
      return f.source === 3 ? 'save-note' : 'source-3'
    }
    if (key === 'retry') f.retried = true
    else {
      f.source = Number(key.slice(-1))
      f.fromLead = false
    }
    return f.source === 2 && !f.retried ? 'retry' : 'citation-title'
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
    const device = state.alternate ? 'phone' : 'desktop'
    const wording = {
      desktop: 'In a short desktop report, 8 of 12 readers returned to the passage without help.',
      phone: 'The study included no phone readers. Whether they could return unaided remains unknown.',
    }
    const choose = (key, text) => intent(key, text, 'audience', 'aria-pressed="' + (device === key) + '"')
    const scope = `<div class="scope-review">
      <div class="audience-row" role="group" aria-label="Audience for the brief">
        <span>Audience for the brief</span>${choose('desktop', 'Desktop')}${choose('phone', 'Phone')}
      </div>
      <div aria-live="polite" aria-atomic="true">
        ${ux ? scopeEvidence(device) : ''}
        <p class="wording">“${wording[device]}”</p>
      </div>
      ${intent('save-note', f.saved === device ? 'View saved note' : f.saved ? 'Replace brief note' : 'Add to brief', 'ink-button')}
    </div>`
    const citation = source
      ? `<section class="citation" id="source-note" aria-labelledby="appendix">
        <h4 id="appendix" class="citation-label" tabindex="-1" data-intent="citation-title">Appendix ${'ABC'[source - 1]}　/　Study 03</h4>
        ${
          pending
            ? '<p role="alert">The note could not be loaded. Your place is saved.</p>' +
              intent('retry', 'Retry note', 'ink-button')
            : (ux && source === 3 ? '' : '<p>' + claims[source - 1][2] + '</p>') + (source === 3 ? scope : '')
        }
        ${intent('return', ux && f.fromLead ? 'Return to summary' : 'Return to finding 0' + source, 'text-link')}
      </section>`
      : ''
    const recovery =
      ux && f.previous
        ? `<div class="note-recovery" role="status">${f.saved ? 'Note replaced.' : 'Note removed.'} ${intent('undo-note', f.saved ? 'Undo replacement' : 'Undo removal', 'text-link')}</div>`
        : ''
    const note = f.saved
      ? `<section class="brief-note" aria-label="Saved brief note">
      <h4 class="citation-label" data-intent="saved-note" tabindex="-1">Brief note　/　${f.saved === 'phone' ? 'Phone' : 'Desktop'}</h4>
      <p>${wording[f.saved]}</p>
      <small>Reading study 03, Appendix C · Illustrative study</small>
      <div><a download="reading-study-03.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(wording[f.saved] + '\n\nReading study 03, Appendix C · Illustrative study\n')}">Download note ↓</a>
      ${intent('remove-note', 'Remove note', 'text-link')}</div>
    ${recovery}</section>`
      : recovery
    return `<div class="paper${ux ? ' reading-brief' : ''}">
      <div class="imprint"><strong>Anthropic</strong><span>Research</span>${info}</div>
      <div class="paper-heading"><div class="headline">
        <div class="folio">Field notes　 /　 Reading study　 /　 03</div>
        <h2><b>Can readers</b> trace a claim?</h2>
        ${
          ux
            ? studySummary(extra)
            : `<p>How readers move between a research brief and its sources.</p>
        <div class="byline">Research desk　 ·　 1 min read</div>`
        }
      </div>${studyPlate()}</div>
      <div class="manuscript">
        ${claims
          .map(([name, claim], i) => {
            const active = source === i + 1
            const link = intent(
              'source-' + (i + 1),
              'Evidence [' + (i + 1) + ']',
              'text-link',
              'aria-expanded="' + active + '"' + (active ? ' aria-controls="source-note"' : ''),
            )
            return `<section class="finding">
                <span class="number">0${i + 1}</span><div>
                ${ux ? `<div class="finding-head"><h3>${name}</h3>${link}</div><p>${claim}</p>` : `<h3>${name}</h3><p>${claim} ${link}</p>`}
                ${ux && active ? citation : ''}${ux && i === 2 ? note : ''}</div></section>`
          })
          .join('')}
        <p class="closing">A return to the text tells us where a reader went. It cannot tell us whether they understood the claim.</p>
        ${!ux ? citation + note : ''}
      </div>
      <div class="colophon">Field notes　 /　 03 <span>Illustrative study</span></div>
    </div>`
  },
})

function studySummary(extra) {
  const phone = state.alternate
  return `<div class="abstract" aria-live="polite" aria-atomic="true">
    <p aria-hidden="${phone}"><strong>8 of 12</strong> desktop readers returned to the passage unaided. Phones were not studied.</p>
    <p aria-hidden="${!phone}"><strong>No phone sessions.</strong> We can’t tell how often phone readers would find their way back.</p>
  </div>
  <div class="lead-actions">
    ${intent('cite-lead', phone ? 'Cite limitation' : 'Cite finding 03', 'ink-button')}
    ${extra}
  </div>
  <div class="byline">Research desk · Short reports · 1 min read</div>`
}

function scopeEvidence(device) {
  if (device === 'phone')
    return '<div class="evidence-key"><strong>No phone sessions</strong><span>All 12 sessions used short reports on desktop only. A phone return rate cannot be estimated.</span></div>'
  return `<div class="evidence-key"><div class="tally" aria-hidden="true">${'<i></i>'.repeat(12)}</div><span><strong>8 of 12</strong> returned unaided</span><span>Short reports on desktop only</span></div>`
}

// Pen lines and cut paper echo the journal's illustrated research covers.
function studyPlate() {
  const lines = (n, line) => Array.from({ length: n }, (_, i) => line(i)).join('')
  return `<svg class="study-plate" viewBox="0 0 440 342" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="page-grid" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M14 0H0V14" stroke="#565949" stroke-width=".7"/></pattern>
      <pattern id="engraving" width="3.5" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><path d="M0 0V4" stroke="#1b1a16" stroke-width="1.6"/></pattern>
      <pattern id="pin-dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#141413"/></pattern>
      <clipPath id="lens"><circle cx="270" cy="130" r="83"/></clipPath>
    </defs>
    <path d="M38 68L213 24l4 7 4 -2 48 189-178 38-15-35Z" fill="#dbdbcb"/>
    <path d="M38 68L213 24l4 7 4 -2 48 189-178 38-15-35Z" fill="url(#page-grid)"/>
    <path d="M48 235l6-69 73-36 16 3 21-6 205 87-28 74-95-23-56 44-60-9-7 5-22-23-8 5Z" fill="#cf6a47"/>
    <path d="M262 25l101 15-5 63-93 3-8-9Z" fill="#edc456"/>
    <g transform="translate(122 27) rotate(8 90 132)">
      <path d="M1 6H187V262H1Z" fill="url(#engraving)" stroke="#171710"/>
      <path d="M-5 0H181V256H-5Z" fill="#f5f1e7" stroke="#292821" stroke-width="1.4"/>
      <path d="M12 19H162M12 232H161" stroke="#191811"/>
      <path d="M12 36h92m-92 10h122" stroke="#171610" stroke-width="6"/>
      ${lines(18, (i) => `<path d="M12 ${66 + i * 8.6}h${i % 6 === 5 ? 83 : 147 - (i % 4) * 3}" stroke="#26221d" stroke-width="${i % 3 === 1 ? 1.9 : 1.2}"/>`)}
      <path d="M8 143H159V162H8Z" fill="#d4ad3d" opacity=".66"/>
    </g>
    <path d="M64 275l111-36 20 60-111 29Z" fill="url(#pin-dots)"/>
    <g transform="rotate(-36 270 130)" stroke="#191914">
      <path d="M264 211v37h12v-37" fill="#ded9ca"/>
      <path d="M260 238h20l4 86q-14 11-28 0Z" fill="#24231d"/>
      ${lines(5, (i) => `<path d="M${262 + i * 3.6} 242l${(i - 2) * 1.6} 81" stroke="#eee9d7" stroke-width=".9"/>`)}
      <path d="M257 241h26v10h-26z" fill="#d2cfba"/>
      <circle cx="270" cy="130" r="94" fill="#161611"/>
      <circle cx="270" cy="130" r="90" stroke="#faf9f5" stroke-width="1.4"/>
      <circle cx="270" cy="130" r="86" fill="#f7f3e6" stroke="#faf9f5"/>
    </g>
    <g clip-path="url(#lens)" transform="rotate(8 270 130)">
      ${lines(12, (i) => `<path d="M180 ${54 + i * 15}H360" stroke="#24231e" stroke-width="2.1"/>`)}
      <path fill="#edc456" d="M185 97h174v66H185z"/>
      <text x="214" y="152" font-family="Georgia,serif" font-size="64" fill="#16150f">[3]</text>
      <path d="M182 110h26m-26 15h26m-26 15h26m99-30h56m-56 15h56m-56 15h56" stroke="#24231e" stroke-width="2"/>
    </g>
    <path d="M59 119q-54 84 14 115t83 0" stroke="#111" stroke-width="1.5" stroke-dasharray="4 5"/>
    <path d="M143 236l14-3-6 13" stroke="#111" stroke-width="1.6"/>
  </svg>`
}
