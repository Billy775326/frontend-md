journey('claude', {
  title: 'Letters from the coast',
  action: 'Accept revision',
  outcome: 'Revision accepted',
  why: 'Show how each edit changes the length and the narrator’s “we”. Let the author read their own wording in context before it enters the download.',
  zh: '在原段落中对照字数和人称，试读自己的改写。下载只包含已确认的修改，撤销只影响所选句。',
  extra: 'Read revised paragraph',
  undo: 'Show revision marks',
  expected: 'Reading preview',
  journey:
    'Shorten the crossing sentence. Try a new ending for the paragraph, compare it with the current draft, then download only the wording you chose.',
  journeyZh: '缩短渡海那句，试写第二句并与当前稿对读。下载后核对哪些改动已生效。',
  act(f, ux, event, key) {
    const [action, number] = key.split('-')
    const i = Number(number)
    if (action === 'preview') {
      state.alternate = true
      f.reading = 'proposed'
      return 'read-proposed'
    }
    if (action === 'resume') {
      state.alternate = false
      return 'field-' + i
    }
    if (action === 'read') {
      f.reading = number
      return key
    }
    if (action === 'return') return 'marker-' + i
    if (action === 'write') {
      f.current = i
      f.writing = i
      f.drafts ??= {}
      f.drafts[i] ??= coastEdits[i].proposed
      return 'field-' + i
    }
    if (action === 'apply') {
      const value = f.drafts[i].trim()
      if (!value) return 'field-' + i
      f[i] = { choice: 'custom', text: value }
    }
    if (action === 'accept' || action === 'keep') f[i] = { choice: action }
    if (action === 'undo') delete f[i]
    if (action === 'cancel') {
      delete f.writing
      return 'write-' + i
    }
    if (f.writing !== i || f[i]) delete f.writing
    f.current = i
    return 'focus-' + i
  },
  input(f, ux, event) {
    const field = event.target
    if (!field.matches('.writer textarea')) return
    const i = f.writing
    f.drafts[i] = field.value
    const editor = field.closest('.rewrite')
    const empty = !field.value.trim()
    field.setAttribute('aria-invalid', String(empty))
    editor.querySelector('output').textContent = rewriteFeedback(i, field.value, ux)
    for (const button of editor.querySelectorAll('[data-intent^="apply-"], [data-intent^="preview-"]')) {
      button.disabled = empty
    }
  },
  key(f, ux, event) {
    if (event.key !== 'Escape') return
    if (ux && state.alternate) {
      state.alternate = false
      return f.writing != null ? 'field-' + f.writing : 'focus-' + (f.current ?? 0)
    }
    if (f.writing != null) return this.act(f, ux, event, 'cancel-' + f.writing)
  },
  render(f, ux, extra, info) {
    const current = f.current ?? 0
    const preview = ux && state.alternate
    const readMode = f.reading ?? 'proposed'
    const reviewed = coastEdits.filter((_, i) => f[i]).length
    const committed = coastEdits.map((_, i) => coastSentence(f, i, 'draft'))
    const paragraphs = [coastOpening, committed.join(' '), ...coastEnding]
    const text = [this.title, ...paragraphs].join('\n\n') + '\n'
    const wordCount = countCoastWords(paragraphs.join(' '))
    const pending = coastEdits.findIndex((_, i) => !f[i])
    const focusButton = (i) =>
      intent('focus-' + i, 'Suggestion ' + (i + 1), 'choice-name', 'aria-pressed="' + (current === i) + '"')
    const review = (i) => {
      const { original, proposed, reason } = coastEdits[i]
      const choice = f[i]?.choice
      const status =
        { keep: 'Original kept', accept: 'Revision accepted', custom: 'Your wording applied' }[choice] ||
        'Pending'
      const side = !ux ? intent('return-' + i, 'Back to text', 'plain-link') : ''
      const heading = `<div class="choice-title">${focusButton(i)}<span role="status">${status}</span>${side}</div>`
      if (choice)
        return `<section class="passage resolved">${heading}<p>${plain(committed[i])}</p>
        <div class="choice-actions">${intent('undo-' + i, 'Undo decision ' + (i + 1), 'plain-link')}
        ${ux && pending !== -1 ? intent('next-' + pending, 'Next pending edit', 'next-edit') : ''}</div></section>`
      const writing = f.writing === i
      const edit = writing
        ? `<div class="rewrite">
        <label for="own-${i}">Your wording</label>
        <textarea rows="3" id="own-${i}" data-intent="field-${i}" maxlength="400" aria-describedby="check-${i}" aria-invalid="${!f.drafts[i].trim()}">${plain(f.drafts[i])}</textarea>
        <output id="check-${i}">${rewriteFeedback(i, f.drafts[i], ux)}</output>
        <div class="choice-actions">${intent('apply-' + i, 'Apply my wording', 'accept', f.drafts[i].trim() ? '' : 'disabled')}${intent('cancel-' + i, 'Cancel')}
        ${ux ? intent('preview-' + i, 'Try in paragraph', 'rewrite-button', f.drafts[i].trim() ? '' : 'disabled') : ''}</div>
      </div>`
        : `<div class="new-text"><span>Suggested</span><ins>${proposed}</ins></div>
        <div class="reason">${ux ? rewriteFeedback(i, proposed, true) : reason}</div>
        <div class="choice-actions">
          ${intent('accept-' + i, i ? 'Accept second edit' : 'Accept revision', 'accept')}
          ${intent('keep-' + i, i ? 'Keep second original' : 'Keep original', 'keep')}
          ${intent('write-' + i, f.drafts?.[i] !== undefined ? 'Resume rewrite' : 'Rewrite', 'rewrite-button')}
        </div>`
      return `<section class="passage" aria-label="Edit ${i + 1}">${heading}
        <div class="old-text"><span>Original</span><del>${original}</del></div>${edit}</section>`
    }
    const inline = () =>
      committed
        .map((sentence, i) =>
          current === i
            ? review(i)
            : `<div class="other-passage"><p>${plain(sentence)}</p>${focusButton(i)}
      <span>${f[i] ? 'Reviewed' : i === 1 ? 'Voice change' : 'Shorten'}</span></div>`,
        )
        .join('')
    const reading = () => {
      const options = [
        ['original', 'Original'],
        ['draft', 'Current draft'],
        ['proposed', 'With suggestions'],
      ]
      const sentences = coastEdits.map((_, i) => coastSentence(f, i, readMode))
      const draftWords = countCoastWords(committed.join(' '))
      const words = countCoastWords(sentences.join(' '))
      const changed = words - draftWords
      const summary =
        readMode === 'original'
          ? 'Before review'
          : readMode === 'draft'
            ? 'Included in download'
            : reviewed === 2
              ? 'All decisions applied'
              : f.writing != null && f.drafts[f.writing].trim()
                ? 'Includes your unconfirmed wording'
                : 'Includes pending edits'
      return `<section class="reading-pass">
        <div class="versions" role="group" aria-label="Compare wording">${options.map(([key, label]) => intent('read-' + key, label, '', 'aria-pressed="' + (readMode === key) + '"')).join('')}</div>
        <div aria-live="polite"><p>${plain(sentences.join(' '))}</p>
        <div class="reason">${summary} · ${words} words${changed ? ' (' + (changed > 0 ? '+' : '') + changed + ' vs. draft)' : ''}${sentences.some((s) => !hasWe(s)) ? ' · Check the “we” voice' : ''}</div></div>
        ${f.writing != null ? intent('resume-' + f.writing, 'Back to rewrite', 'plain-link') : ''}
      </section>`
    }
    const baseText = committed
      .map((sentence, i) => {
        const last = sentence.search(/\S+$/)
        const marker = intent(
          'marker-' + i,
          '[' + (i + 1) + ']',
          'ref-mark',
          'aria-label="Review suggestion ' + (i + 1) + '"',
        )
        return (
          plain(sentence.slice(0, last)) +
          '<span class="marked-word">' +
          plain(sentence.slice(last)) +
          ' ' +
          marker +
          '</span>'
        )
      })
      .join(' ')
    const spread = preview ? reading() : ux ? inline() : '<p>' + baseText + '</p>'
    return `<div class="writer">
      <div class="imprint"><strong>${coastStar()}Claude</strong><span>Writing projects</span>
        ${info}<a class="draft-download" download="letters-from-the-coast.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(text.toWellFormed())}">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>Download draft</a>
      </div>
      <div class="coast-sheet">
        <div class="story-head"><div>
          <div class="folio">Personal essay　 /　 Draft 04</div>
          <h2>Letters from the coast</h2>
          <div class="story-meta">${wordCount} words in draft<span>·</span>${Math.ceil(wordCount / 200)} min read</div>
        </div>${coastIllustration()}</div>
        <div class="proof-bar"><div class="review-count" role="status">
          <span aria-hidden="true" class="ticks">${coastEdits.map((_, i) => '<i class="' + (f[i] ? 'decided' : '') + '"></i>').join('')}</span>
          ${preview ? 'Reading preview · ' : ''}${reviewed} of 2 reviewed
        </div>${extra || '<span>Suggestions below the draft</span>'}</div>
        ${ux ? `<div class="author-note">${coastStar()}<span>${preview ? 'Preview only. Downloads use your current draft.' : 'Shorten the crossing. Keep “we” as the narrator.'}</span></div>` : ''}
        <div class="manuscript-copy">
          <p>${coastOpening}</p>
          ${spread}
          ${coastEnding.map((p) => '<p>' + p + '</p>').join('')}
        </div>
        ${ux ? '' : `<div class="review-list"><h3>Suggested revisions</h3>${review(0)}${review(1)}</div>`}
        <div class="story-end"><span>${reviewed === 2 ? 'Review complete · Both decisions can be undone.' : 'Downloads include the current draft only.'}</span>
        ${preview ? '' : intent('next-' + (pending < 0 ? current : pending), pending < 0 ? 'Review decisions' : 'Go to pending edit', 'plain-link')}</div>
      </div>
    </div>`
  },
})

const coastEdits = [
  {
    original: 'We made the crossing at the time of sunrise.',
    proposed: 'We crossed at dawn.',
    reason: 'Shorten the time phrase without changing the narrator.',
  },
  {
    original: 'We saw the last light on the pier.',
    proposed: 'The last light faded from the pier.',
    reason: 'Consider a shift away from the first-person voice.',
  },
]

const coastOpening =
  'The first boat left before the gulls began to call. We stood at the rail with a blue envelope between us, taking turns to hold it when the wind came up.'
const coastEnding = [
  'By noon the harbor was quiet again. At the post office, a woman in a green cardigan was pinning a tide table to the wall. She read the name on the envelope twice and took a pencil from behind her ear.',
  '“You’ll want the house with the red gate,” she said. “The number on here belongs to the old road.” She drew us a map on the back of a receipt. There were three turns and, at the edge of the paper, a small, careful drawing of a dog.',
  'We had spent most of the crossing trying to remember the name of that dog. In the photographs our father sent home, it was always halfway out of the frame. A tail beside the woodpile. An ear above a pair of muddy boots.',
  'The red gate was open. A man was kneeling in the garden, tying the beans to a line of bamboo stakes. When he saw the envelope he wiped his hands on his trousers and asked if we had come on the first boat.',
  'He took us around the back of the house, where a row of coffee tins stood on a shelf above the stove. Each one held a summer’s worth of letters. We recognized the slant of our mother’s handwriting before he lifted the first bundle out.',
  'For a while the three of us sat at the kitchen table sorting the envelopes by their stamps. The man read the dates aloud. We put the blue one at the end of the row.',
  'On the way down to the harbor, we stopped at the post office to give the woman her map back. The dog, she told us, had been called June.',
]

function countCoastWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length
}

function hasWe(text) {
  return /\bwe\b/i.test(text)
}

function rewriteFeedback(i, text, ux) {
  if (!text.trim()) return 'Enter your wording before applying it.'
  const n = countCoastWords(text)
  if (!ux) return text.length + ' / 400 characters'
  const before = countCoastWords(coastEdits[i].original)
  return (
    before +
    ' → ' +
    n +
    ' words · ' +
    (hasWe(text) ? 'Keeps “we”' : '“We” is missing. Check the change of voice.')
  )
}

function coastSentence(f, i, mode) {
  const { original, proposed } = coastEdits[i]
  const decision = f[i]
  if (mode === 'original') return original
  if (decision)
    return decision.choice === 'custom' ? decision.text : decision.choice === 'accept' ? proposed : original
  if (mode === 'proposed') return f.writing === i && f.drafts[i].trim() ? f.drafts[i].trim() : proposed
  return original
}

function coastStar() {
  return `<svg class="coast-star" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">${[0, 29, 61, 88, 119, 148].map((a, i) => `<path transform="rotate(${a} 16 16)" d="M${14 + (i % 2)} 1L18 2L17.4 30L14 31Z"/>`).join('')}</svg>`
}
function coastIllustration() {
  // Small pen strokes leave gaps between the reflections on the water.
  const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('')
  return `<svg class="coast-art" viewBox="0 0 344 176" role="img" aria-label="A small boat passing a lighthouse at dawn" fill="none" stroke="#332f29" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
   <circle cx="206" cy="78" r="46" fill="#da886a" stroke="none"/>
   <path d="M8 121q44-2 82 0t67 0m-125 4 37 1m42-1 110-1m50 2h66M17 136h40m9-1 22 1m158 1 72 1" stroke-width="1.1"/>
   <path d="M167 120l17-5 13-9 15 1 9-10 27-5 11-5 23 4 15-3 16 15 15 3 10 13-54 2Z" fill="#faf9f5"/>
   <path d="M168 120l23-4 14-7 3 2 9-2 13-9 10-2 7 5 10-6 11 2 11-5 7 2 11-5 16 14 13 3 12 11-60 1Z" fill="#302d28"/>
   <path d="M203 116l18-6 9-7m-9 14 20-11m7 6 9-12m28 3 13-8m-4 13 6-9m11 11 11 5m-76-1-8 3" stroke="#faf9f5" stroke-width="1"/>
   <path d="M244 95l7-56 15 1 6 54-13 4Z" fill="#faf9f5"/>
   <path d="M247 69l22-6 1 9-24 6m4-27 16-5 1 7-18 6Z" fill="#cc785c" stroke="none"/>
   <path d="M245 39h26v-4h-26zm4-4V23h18v12m-12-12v11m6 0V23m-15 0 12-9 12 9z" fill="#faf9f5"/>
   <path d="M246 23l12-9 12 9zM258 14V9m-2 86v-9h5v9M249 37h21" fill="#282723"/>
   <path d="M262 42l5 52m-3-15 4 13" stroke-width="1"/>
   <path d="M278 94V79l10-10 11 11v10m-24-10 13-12 14 12m-16 10v-7h5v8" fill="#faf9f5"/>
   <path d="M29 108q38 8 87-3l-15 16-54 1z" fill="#393631"/>
   <path d="M43 113q27 4 62-3" stroke="#faf9f5" stroke-width="1.4"/>
   <path d="M52 111v-11h21l4 9M49 99l29-1m-16 2v10m7-11v10M84 106l-2-57m0 8-29 40m30-33 26 41"/>
   <path d="M81 51l-12 4 13 2Z" fill="#cc785c" stroke="#cc785c"/>
   <path d="M108 43q9-1 12 6 4-8 15-9m-6 20q5-2 9 3 3-5 9-5M37 73q7-1 9 3 2-5 9-5" stroke-width="1.8"/>
   <g stroke-width="1">${repeat(38, (i) => {
     const x = 17 + ((i * 91) % 282),
       y = 129 + ((i * 13) % 34)
     return `<path d="M${x} ${y}q${4 + (i % 6)} ${(i % 3) - 1} ${10 + (i % 17)} 0" stroke="${x > 145 && x < 230 ? '#b76348' : '#38342e'}"/>`
   })}</g>
  </svg>`
}
