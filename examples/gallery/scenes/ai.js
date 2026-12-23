demo('anthropic', 'Can readers trace a claim?', 'Evidence [3]', 'Appendix C', (s) =>
  inset(
    label('FIELD NOTES    /    READING STUDY    /    03'),
    lead(
      '<b>Finding 03.</b> Readers returned to the passage more often when the citation appeared beside the claim.',
    ),
    s
      ? note(
          heading('Appendix C'),
          'Eight of twelve readers returned unaided. Small sample, desktop only.',
          back('Return to finding 03'),
        )
      : button('Evidence [3]'),
  ),
)

demo('character', 'A walk through Kyoto', 'Keep conversation', 'Sign in to keep this chat', (s) =>
  inset(
    row(tag('Guide · Mika'), label('Sample conversation')),
    box('What should we see before the crowds?'),
    note('Start at the river. The first bakery opens at six.'),
    s
      ? box(heading('Sign in to keep this chat'), 'Your sample is still here.', back('Keep exploring'))
      : button('Keep conversation'),
  ),
)

demo('claude', 'Letters from the coast', 'Accept revision', 'Revision accepted', (s) =>
  inset(
    label('DRAFT 04    /    PASSAGE 2'),
    lead('The first boat left before the gulls began to call.'),
    s
      ? quote(lead('We crossed at dawn.'), tag('Revision accepted'), back('Undo revision'))
      : note(
          strike('We made the crossing at the time of sunrise.'),
          lead('We crossed at dawn.'),
          button('Accept revision'),
        ),
    lead('By noon the harbor was quiet again.'),
  ),
)

demo('cohere', 'Retrieval benchmarks', 'Support tickets', 'Run B unavailable', (s) =>
  stack(
    tabs(s, 'Product manuals', 'Support tickets'),
    grid([
      ['Experiment', 'Recall @ 5', 'Queries'],
      ['Run A', s ? '84%' : '91%', s ? '560' : '1200'],
      ['Run B', s ? '—' : '88%', s ? '—' : '1200'],
    ]),
    s
      ? note('Run B unavailable · No matching evaluation on this dataset.')
      : label('Same corpus · Same evaluation window'),
  ),
)

demo('deepseek', 'What would you like to explore?', 'Send question', 'Offline', (s) =>
  inset(
    box(
      field('Question', 'Why do tides change twice a day?'),
      s === 0
        ? button('Send question')
        : s === 1
          ? stack('Offline · The question is still here.', button('Retry', 2))
          : stack('Queued locally · 1 question', back('Start over')),
    ),
  ),
)

demo('elevenlabs', 'One script, two voices', 'June', 'June · 00:08', (s) =>
  stack(
    lead('“The afternoon light falls across the empty station.”'),
    tabs(s, 'Rowan', 'June'),
    box(
      wave(s + 1, 40),
      row(heading((s ? 'June' : 'Rowan') + ' · 00:08'), label('of 00:20 · Simulated playback')),
    ),
  ),
)

demo('gemini', 'Ask about your files', 'Remove chart.png', 'Ready to send', (s) =>
  inset(
    box(
      field('Prompt', 'Summarize the attached report.'),
      row(tag('report.pdf · Ready'), s ? tag('1 attachment') : tag('chart.png · Failed')),
      s
        ? note('Ready to send · Report retained', back('Restore failed attachment'))
        : row(button('Remove chart.png'), label('Resolve the failed upload first.')),
    ),
  ),
)

demo('huggingface', 'Model explorer', 'field/atlas', 'field/atlas@b22', (s) =>
  stack(
    tabs(s, 'studio/atlas', 'field/atlas'),
    box(
      row(tag('Text classification'), tag(s ? 'MIT' : 'Apache-2.0')),
      label('Pinned model reference'),
      code(s ? 'field/atlas@b22' : 'studio/atlas@a19'),
      label('Owner / repository @ revision'),
    ),
  ),
)

demo('jobright', 'Design roles in Portland', 'Dismiss', '1 job hidden', (s) =>
  stack(
    row(tag('Full-time'), label('Portland · Hybrid')),
    s
      ? note('1 job hidden', back('Undo dismissal'))
      : box(
          heading('Interaction designer'),
          'Field Lab · Portfolio matches the prototyping requirement',
          button('Dismiss'),
        ),
    box(heading('Design engineer'), 'Paper Studio · Experience with accessible components'),
  ),
)

demo('langchain', 'Agent trace / run 084', 'Search 02', 'span_b2', (s) =>
  stack(
    row(tag('Planner'), '→', tabs(s, 'Search 01', 'Search 02', 'Search 03')),
    cols(
      box(stat('Selected call', ['122 ms', '415 ms', '81 ms'][s], [25, 87, 17][s])),
      note(
        code(
          ['span_a1', 'span_b2', 'span_c3'][s] +
            '\nparent: planner_9\ninput: ' +
            ['cities', 'routes', 'tickets'][s] +
            '\nhits: ' +
            [6, 3, 8][s],
        ),
      ),
    ),
  ),
)

demo('midjourney', 'Variation study', 'Candidate B', 'Seed 78', (s) =>
  stack(
    tabs(s, 'Candidate A', 'Candidate B'),
    cols(
      stack(art('Reference', 4), label('Seed 07 · Crop 1:1')),
      stack(art(s ? 'Dusk' : 'Morning', s ? 3 : 0), label((s ? 'Seed 78' : 'Seed 25') + ' · Crop 1:1')),
    ),
  ),
)

demo('minimax', 'Choose a video model', 'Require 12 seconds', 'Limit exceeded', (s) =>
  stack(
    row(tag('Video'), flip(s, 'Require 12 seconds', 'Clear duration')),
    cols(
      note(art('Motion XL', 3, 'rings'), '15 s maximum · MP4', tag('Available')),
      box(
        art('Motion S', 0, 'rings'),
        '8 s maximum · MP4',
        s ? 'Limit exceeded · Needs 12 s' : tag('Available'),
      ),
    ),
  ),
)

demo('mistral.ai', 'Choose your deployment', 'Self-managed', 'Local prerequisites', (s) =>
  stack(
    '<div class="stripe"></div>',
    tabs(s, 'Hosted', 'Self-managed'),
    box(
      heading(s ? 'Local prerequisites' : 'Hosted access'),
      s
        ? 'Check memory, disk space and supported hardware.'
        : 'Choose a workspace and prepare an API credential.',
      label(s ? 'Example model · 16 GB RAM · 8 GB free' : 'Managed endpoint · Region selected at setup'),
    ),
  ),
)

demo('ollama', 'Install locally', 'Linux', 'Linux package', (s) =>
  inset(
    tabs(s, 'macOS', 'Linux'),
    heading(s ? 'Linux package' : 'macOS package'),
    code(s ? 'sudo apt install ./sample-linux.deb' : 'open sample-mac.pkg'),
    label('Step 2 · Verify separately'),
    code('sample --version\nExpected: 1.2.0'),
    label('Illustrative package names only'),
  ),
)

demo('openai', 'Research archive', 'Reports only', '1 report', (s) =>
  stack(
    row(tag('2025'), flip(s, 'Reports only', 'All formats')),
    cols(
      art('Research', 4, 'rings'),
      stack(
        heading('Water and cities'),
        label('Report · April 2025'),
        s ? note('1 report · 2025') : stack(heading('Seasonal signals'), label('Essay · February 2025')),
      ),
    ),
  ),
)

demo('opencode.ai', 'Command reference', 'Show command only', 'Ready to copy', (s) =>
  stack(
    row(tag('inspect'), label('--format · output type')),
    code(s ? 'sample inspect --format json' : '$ sample inspect --format json\n{ "files": 12 }'),
    row(
      flip(s, 'Show command only', 'Show transcript'),
      label(s ? 'Ready to copy · 1 line' : 'Shell transcript · prompt and output'),
    ),
  ),
)

demo('perplexity', 'Why do leaves change color?', '[2] Leaf pigments', 'Source 02', (s) =>
  stack(
    lead('As daylight shortens, chlorophyll breaks down and yellow pigments become easier to see.'),
    row(tag('Botany'), flip(s, '[2] Leaf pigments', 'Return to citation')),
    s
      ? note(
          heading('Source 02 · Leaf pigments'),
          'Field handbook, p. 18 · Carotenoids remain visible as the green fades.',
        )
      : label('Two references · Sample answer'),
  ),
)

demo('replicate', 'Reproduce a run', 'Change seed to 92', 'Unsaved seed 92', (s) =>
  cols(
    stack(art('Run 17', 2), label('Generated with seed 41')),
    box(
      heading(s ? 'Unsaved seed 92' : 'Seed 41'),
      flip(s, 'Change seed to 92', 'Revert to 41'),
      label('Reproduce the saved output'),
      code('model: ridge:v3\nseed: 41'),
    ),
  ),
)

demo('runwayml', 'Edit a shot', 'Trim to selection', 'Clip duration · 6 s', (s) =>
  stack(
    art(s ? '00:04 — 00:10' : '00:00 — 00:16', 4),
    row(tag('In 00:04'), tag('Out 00:10'), label(s ? 'Clip duration · 6 s' : 'Source duration · 16 s')),
    flip(s, 'Trim to selection', 'Restore full clip'),
  ),
)

demo('together.ai', 'Capacity planner', 'Double concurrency', '16 workers', (s) =>
  stack(
    cols(
      box(stat('Baseline · estimate', '8 workers', 40), '80 requests / min'),
      note(
        stat('Scenario · estimate', s ? '16 workers' : '8 workers', s ? 80 : 40),
        s ? '160 requests / min' : '80 requests / min',
      ),
    ),
    row(
      flip(s, 'Double concurrency', 'Reset scenario'),
      label('Assumption · 10 requests per worker per minute'),
    ),
  ),
)

demo('v0', 'Landing page revisions', 'Restore v1', 'v1 restored', (s) =>
  cols(
    box(
      heading('Project history'),
      label('v3 · Build failed'),
      tag('v2 · Blue horizon'),
      flip(s, 'Restore v1', 'Return to v2'),
    ),
    stack(
      art(s ? 'Terra' : 'Horizon', s ? 0 : 1),
      label(s ? 'v1 restored · v2 retained' : 'Showing last successful build · v2'),
    ),
  ),
)

demo('voltagent', 'Live event stream', 'Pause and inspect', '3 newer events', (s) =>
  stack(
    code(
      '09:12:43   auth     ok\n09:12:44   fetch    failed\n09:12:45   retry    ok' +
        (s === 2 ? '\n09:12:46   parse    ok\n09:12:47   store    ok\n09:12:48   exit     ok' : ''),
    ),
    s === 1
      ? note('09:12:44 · fetch failed · timeout', button('3 newer events · Resume', 2))
      : row(tag('Live'), button('Pause and inspect')),
  ),
)

demo('x.ai', 'Model releases', 'v2.1', 'March 18', (s) =>
  stack(
    tabs(s, 'v2.0', 'v2.1'),
    box(
      label(s ? 'March 18 · Stable' : 'January 12 · Stable'),
      heading(s ? 'Structured replies' : 'Text replies'),
      s
        ? 'The response now includes a typed result. Check clients that expect plain text.'
        : 'Response format · string',
      code(s ? '{"result":{"text":"hello"}}' : 'hello'),
    ),
  ),
)
