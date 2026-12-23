adapt(
  'anthropic',
  'Anchor the study limits to Finding 03. Keep the passage on screen so readers can judge whether the evidence applies to them.',
  '在引句旁就能核对样本范围，展开附录时仍看得见论点。',
  'Check study scope',
  'Hide scope',
  '12 desktop sessions',
  (step, active, control, base) =>
    inset(
      row(tag('Finding 03'), control),
      active &&
        quote('12 desktop sessions · Short reports only', label('Mobile reading was outside the study.')),
      base,
    ),
)

adapt(
  'character',
  'Let visitors steer a sample conversation before committing. Put the optional follow-up under the reply and keep it attached to its own topic through sign-in.',
  '用话题胶囊切换试聊，把追问留在当前对话。取消保存后，继续刚才的话题。',
  'Ask Mika for a tip',
  'Hide follow-up',
  'Mika suggests',
  (step, active, control) =>
    travelPage(
      step,
      true,
      state.entry,
      stack(
        control,
        active && quote(label('Mika suggests'), pageSpecs.get('character').entries[state.entry].content),
      ),
    ),
)

adapt(
  'claude',
  'Give the editor a clean reading pass between reviewing the diff and accepting it. Protect both surrounding sentences and keep undo within the passage.',
  '在原段落里切换修订标记和连读预览。通读不等于采纳，采纳后仍可撤回。',
  'Read revised paragraph',
  'Show revision marks',
  'Reading preview',
  (step, active, control, base) =>
    inset(
      row(tag(active ? 'Reading preview' : 'Review · 1 edit'), control),
      active
        ? stack(
            lead(
              'The first boat left before the gulls began to call. We crossed at dawn. By noon the harbor was quiet again.',
            ),
            step
              ? row(tag('Revision accepted'), back('Undo revision'))
              : row(button('Accept revision'), label('Pending · Only sentence 2 will change')),
          )
        : base,
    ),
)

adapt(
  'cohere',
  'Compute a difference only across matched evaluation sets. On a dataset switch, retire the previous delta as soon as one run is missing.',
  '仅在同一评测集上计算召回率差值。切到工单集时取消差值，缺测不能算零分。',
  'Compare recall',
  'Hide difference',
  '3 percentage points',
  (step, active, control, base) =>
    stack(
      base,
      row(
        control,
        active
          ? step
            ? 'No paired score on tickets'
            : 'Run A leads by 3 percentage points · 1,200 queries'
          : label('Recall @ 5 · A minus B'),
      ),
    ),
)

adapt(
  'deepseek',
  'Offer a locally saved draft before sending. Keep the cobalt action for submitting and leave the editable question in place during an offline retry.',
  '在输入框里先保存草稿，断网后可继续修改和重试。中文输入法选词时不能误发。',
  'Save a draft here',
  'Remove saved copy',
  'Saved in this preview',
  (step, active, control, base) =>
    inset(
      base,
      row(control, active ? tag('Saved in this preview') : label('Local only · Cleared on reset')),
      active && quote(plain(state.snapshot)),
    ),
)

adapt(
  'elevenlabs',
  'Use the waveform as the playback ruler. A phrase jump should move one playhead and keep that time across auditions.',
  '波形和时间码共用一个播放位置，切到另一种声音时从同一句开始。',
  'Jump to final phrase',
  'Return to 00:08',
  '00:16',
  (step, active, control) =>
    stack(
      tabs(step, 'Rowan', 'June'),
      box(
        lead(
          '“The afternoon light falls across ' +
            (active ? '<mark>the empty station.</mark>' : 'the empty station.') +
            '”',
        ),
        wave(step + 1, active ? 49 : 25),
        row(
          heading((step ? 'June' : 'Rowan') + (active ? ' · 00:16' : ' · 00:08')),
          label('/ 00:20 · Simulated'),
          control,
        ),
      ),
    ),
)

adapt(
  'gemini',
  'Resolve the failed chip inside the composer. Retry only the chart or remove it while leaving the report and the prompt intact.',
  '在失败的附件上单独重试，也可选择移除。两条路径都保留已上传的报告和问题。',
  'Retry chart.png',
  'Undo retry',
  'chart.png · Ready',
  (step, active, control, base) =>
    step
      ? base
      : inset(
          box(
            field('Prompt', 'Summarize the attached report.'),
            row(tag('report.pdf · Ready'), tag(active ? 'chart.png · Ready' : 'chart.png · Failed')),
            row(control, back('Remove chart.png', 1)),
            active ? 'Ready to send · 2 attachments' : label('One upload failed · Report retained'),
          ),
        ),
)

adapt(
  'huggingface',
  'Disambiguate identical model slugs with a revision-pinned import preview. Refresh owner, revision and license as a unit.',
  '导入预览把所有者和版本绑定，切换同名模型时一起更新许可和引用。',
  'Preview pinned import',
  'Close import',
  'revision="a19"',
  (step, active, control, base) =>
    stack(
      base,
      row(control, label('Pinned to this revision')),
      active && code(step ? 'load("field/atlas", revision="b22")' : 'load("studio/atlas", revision="a19")'),
    ),
)

adapt(
  'jobright',
  'Show which portfolio evidence supports each recommendation. Hiding a role must remove its explanation and undo must restore the original rank.',
  '按职位展开匹配证据，忽略后同步移除该条依据，撤销时按原排序恢复。',
  'Check portfolio fit',
  'Hide criteria',
  'Accessible forms',
  (step, active, control, base) =>
    stack(
      row(control, label('Portland · Portfolio evidence')),
      base,
      active &&
        grid([
          ['Role', 'Evidence'],
          ...(step ? [] : [['Interaction designer', 'Product prototypes']]),
          ['Design engineer', 'Accessible forms'],
        ]),
    ),
)

adapt(
  'langchain',
  'Bind each trace node to its measured duration. Show the three calls on one scale with the selected span and parent still identifiable.',
  '三次同名搜索用统一时间尺度比较，选中节点后沿父调用查看输入与结果。',
  'Plot call times',
  'Collapse timings',
  '415 ms',
  (step, active, control, base) =>
    stack(
      row(heading('planner_9'), control),
      active &&
        cols(
          ...[122, 415, 81].map((ms, i) =>
            stack(
              button('Call 0' + (i + 1), i, i === step ? 'primary' : ''),
              stat('Duration', ms + ' ms', ms / 4.15),
            ),
          ),
        ),
      base,
    ),
)

adapt(
  'midjourney',
  'Lock both crops to the same magnification so the horizon remains comparable as candidates change. Keep each seed with its image.',
  '同步放大参考图和候选图，再切换候选图，保持取景和倍率一致，种子跟图走。',
  'Zoom pair',
  'Fit pair',
  'Both crops · 170%',
  (step, active, control, base) =>
    stack(
      row(
        control,
        tag(active ? 'Both crops · 170%' : 'Both crops · Fit'),
        label('Linked centers · Horizon study'),
      ),
      '<div class="paired' + (active ? ' large' : '') + '">' + base + '</div>',
    ),
)

adapt(
  'minimax',
  'Translate the shot duration into remaining capacity for each model. Expose the exact shortfall so a creator can change the model or shorten the take.',
  '把镜头时长换算成可用余量，明确哪一款需要缩短几秒，保留不兼容项供比较。',
  'Check 12 s shot',
  'Hide shot check',
  '4 s short',
  (step, active, control, base) =>
    stack(
      row(control, label('Continuous MP4 · One take')),
      active &&
        grid([
          ['Model', 'Margin for this shot'],
          ['Motion XL', '3 s spare'],
          ['Motion S', '4 s short'],
        ]),
      base,
    ),
)

adapt(
  'mistral.ai',
  'Keep the choice of hosting upstream of the checklist. Replace region and access checks with hardware checks as soon as the path changes.',
  '日落色条下先选托管方式，再按路径切换清单，避免沿用另一种部署的准备条件。',
  'Review requirements',
  'Close checklist',
  'Select region',
  (step, active, control, base) =>
    stack(
      base,
      control,
      active &&
        (step
          ? row(tag('1 · 16 GB RAM'), tag('2 · 8 GB free'), tag('3 · Supported device'))
          : row(tag('1 · Select region'), tag('2 · Workspace'), tag('3 · API credential'))),
    ),
)

adapt(
  'ollama',
  'Separate the package action from checking the installed version. Compare the returned string with the expected version before showing a match.',
  '安装与验版本分开，比较示例返回值后才显示匹配，切换系统要重新检查。',
  'Check sample output',
  'Clear check',
  'Version matches',
  (step, active, control, base) =>
    inset(base, row(control, active ? tag('Version matches · 1.2.0') : label('Unchecked · Simulation only'))),
)

adapt(
  'openai',
  'Let the feature open in reading order without losing the archive query. Returning from the report should restore year and format.',
  '在归档页打开报告摘要，返回时保留年份和格式筛选。',
  'Read Water and cities',
  'Back to archive',
  'How small districts share a river',
  (step, active, control, base) =>
    active
      ? inset(
          row(control, tag(step ? '1 report · 2025' : '2025 · All formats')),
          lead('Water and cities'),
          heading('How small districts share a river'),
          label('Report · Methods and data appendix'),
        )
      : stack(base, control),
)

adapt(
  'opencode.ai',
  'Separate executable text from the prompt and output. Let a reader inspect the argument in place without changing the command selection.',
  '命令行下就地查看参数用途，切到纯命令时排除提示符和返回结果。',
  'Explain --format',
  'Hide argument help',
  'Single JSON object',
  (step, active, control, base) =>
    stack(
      base,
      row(control, active ? code('--format json → Single JSON object') : label('Argument reference')),
    ),
)

adapt(
  'perplexity',
  'Attach each source to the exact clause it supports. Highlight that clause when evidence opens, and return focus to the citation when dismissed.',
  '让两条主张各自带出处，展开后标记对应语句，关闭来源时焦点回到原引用。',
  '[1] Daylight',
  'Return to daylight',
  'Source 01',
  (step, active, control) =>
    inset(
      lead(
        (active ? '<mark>As daylight shortens</mark>' : 'As daylight shortens') +
          ', chlorophyll breaks down and ' +
          (step
            ? '<mark>yellow pigments become easier to see.</mark>'
            : 'yellow pigments become easier to see.'),
      ),
      row(control, flip(step, '[2] Leaf pigments', 'Return to citation')),
      active && quote(heading('Source 01 · Seasons'), 'The length of daylight changes as winter approaches.'),
      step &&
        quote(
          heading('Source 02 · Leaf pigments'),
          'Field handbook, p. 18 · Carotenoids remain visible as the green fades.',
        ),
    ),
)

adapt(
  'replicate',
  'Keep the saved run immutable. Compare pending parameters against the snapshot and flag exactly what a new run would change.',
  '把已生成图片的参数锁定为快照，调整种子后可逐项比较，恢复后差异归零。',
  'Diff parameters',
  'Close diff',
  'No changes',
  (step, active, control, base) =>
    stack(
      base,
      row(control, tag('Run 17 · Read only')),
      active && code(step ? 'ridge:v3\n− seed 41\n+ seed 92' : 'No changes · seed 41'),
    ),
)

adapt(
  'runwayml',
  'Use the space below the frame for a proportional trim track. Preview the selected interval before committing and keep the source recoverable.',
  '画面下方用等比例轨道预览入出点，预览不会裁剪原片，应用后可以恢复。',
  'Preview range',
  'Exit range preview',
  'Loop · 04–10',
  (step, active, control, base) =>
    stack(
      base,
      row(control, label(active ? 'Loop · 04–10 · Simulated' : 'Timeline · 0–16 s')),
      '<div class="segment"><span style="margin-left:25%;width:37.5%"></span></div>',
      active && wave(2, 62),
    ),
)

adapt(
  'together.ai',
  'Show the assumptions behind capacity alongside comparable time units. Recompute both estimates on every concurrency change.',
  '切换分钟与小时口径，基线和方案一起换算。调整并发时只改变方案。',
  'Use hourly rates',
  'Use minute rates',
  '4,800 requests / h',
  (step, active, control, base) =>
    stack(
      row(control, label('Estimates exclude startup and network overhead')),
      active
        ? base
            .replaceAll('80 requests / min', '4,800 requests / h')
            .replace('160 requests / min', '9,600 requests / h')
            .replace('10 requests per worker per minute', '600 requests per worker per hour')
        : base,
    ),
)

adapt(
  'v0',
  'Preview the restore target beside the working build. A failed build stays in history and previewing v1 never overwrites v2.',
  '恢复前并排看目标版本和当前可用版本。失败构建留在历史里，预览不改工作版本。',
  'Compare with v1',
  'Close comparison',
  'Restore target',
  (step, active, control, base) =>
    stack(
      row(control, tag('v3 · Failed navigation build')),
      active
        ? cols(
            stack(art('Terra', 0), label('Restore target · v1')),
            stack(art('Horizon', 1), label('Last working build · v2')),
            stack(
              step ? 'v1 restored · v2 retained' : 'Active · v2',
              flip(step, 'Restore v1', 'Return to v2'),
            ),
          )
        : base,
    ),
)

adapt(
  'voltagent',
  'Isolate the failure line without consuming buffered events. Preserve the pause state and show the newer count while the filter is active.',
  '单独查失败行时保留暂停位置和新事件计数，恢复跟随后仍可切回完整日志。',
  'Failures only',
  'All events',
  '1 timeout',
  (step, active, control, base) =>
    stack(
      row(control, label(active ? '1 timeout · fetch' : 'Importer · All levels')),
      active ? base.replace(/<pre>.*?<\/pre>/s, code('09:12:44   fetch    failed')) : base,
    ),
)

adapt(
  'x.ai',
  'Put a parser check directly below the response sample. Re-evaluate the same string client on each release so a breaking shape is easy to spot.',
  '切换版本时拿同一旧客户端检查返回值，指出从字符串变成对象的具体影响。',
  'Test string client',
  'Close client check',
  'String accepted',
  (step, active, control, base) =>
    stack(
      base,
      row(
        control,
        active
          ? tag(step ? 'Object received · Read result.text' : 'String accepted')
          : label('Web + desktop · Shared parser'),
      ),
    ),
)
