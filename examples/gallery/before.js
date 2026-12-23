// Reconstructed counterexamples, never observations about the reference products.
// The rule number points to the reusable decision in UX.md.
const baselines = new Map()
function before(id, rule, issue, zh, render) {
  if (baselines.has(id)) throw Error('Duplicate counterexample ' + id)
  baselines.set(id, { rule, issue, zh, render })
}
const menu = (...items) => row(...items.map((text) => back(text)))
const tiles = (...items) => cols(...items.map((text) => box(heading(text))))

// AI and model platforms
before('anthropic', 2, 'Evidence detached from the claim', '引用与结论分离', () =>
  stack(
    tiles('Finding 01', 'Finding 02', 'Finding 03'),
    lead('Readers returned to the passage more often.'),
    menu('All sources', 'Appendices'),
  ),
)
before('character', 15, 'Registration blocks the sample', '注册遮住试聊内容', () =>
  inset(
    tag('Guide · Mika'),
    box(heading('Create an account to continue'), field('Email', ''), button('Sign up')),
  ),
)
before('claude', 4, 'Repeated decisions interrupt reading', '段段都要处理操作', () =>
  stack(
    ...[
      'The first boat left before the gulls began to call.',
      'We made the crossing at the time of sunrise.',
      'By noon the harbor was quiet again.',
    ].map((t) => box(lead(t), menu('Accept', 'Edit', 'Reject'))),
  ),
)
before('cohere', 6, 'The dataset is missing', '分数缺少数据集范围', () =>
  cols(box(stat('Run A', '91%', 100)), box(stat('Run B', '88%', 100))),
)
before('deepseek', 5, 'Shortcuts push the prompt down', '入口过多挤压提问区', () =>
  stack(
    tiles('Write', 'Translate', 'Research'),
    menu('Summarize', 'Discover', 'Start chat'),
    field('Question', 'Why do tides change twice a day?'),
  ),
)
before('elevenlabs', 3, 'Two players compete', '两路音频同时播放', () =>
  cols(
    box(heading('Rowan'), wave(1, 40), 'Playing · 00:08'),
    box(heading('June'), wave(2, 20), 'Playing · 00:04'),
  ),
)
before('gemini', 8, 'Files are hidden away from the question', '附件失败原因藏在侧栏', () =>
  cols(box('Library', tag('Files · 2')), box('Summarize the attached report.', label('Send unavailable'))),
)
before('huggingface', 1, 'Same short name, no owner', '同名模型未显示归属', () => tiles('atlas', 'atlas'))
before('jobright', 15, 'Scores hide the reason', '只有分数看不出匹配原因', () =>
  grid([
    ['Position', 'Score'],
    ['Interaction designer', '94'],
    ['Design engineer', '85'],
  ]),
)
before('langchain', 6, 'Identical calls lack trace IDs', '同名调用缺少标识', () =>
  block('map')(row(tag('Planner'), '→', menu('Search', 'Search', 'Search'))),
)
before('midjourney', 11, 'The candidate replaces the reference', '切换候选后参考图消失', () =>
  stack(art('Reference', 4), menu('Previous', 'Next')),
)
before('minimax', 6, 'Each slide hides the other limit', '轮播需要记住上一项限制', () =>
  stack(art('Motion XL', 3, 'rings'), row('15 s maximum', button('Next model'))),
)
before('mistral.ai', 15, 'Requirements appear after selection', '选择前看不到部署条件', () =>
  inset(art('Start building', 5), menu('Hosted', 'Self-managed')),
)
before('ollama', 8, 'Download has no verification step', '下载后没有验证步骤', () =>
  inset(heading('Get the desktop package'), button('Download')),
)
before('openai', 2, 'Images replace dates and types', '大图缺少日期与类型', () =>
  cols(art('Water and cities', 4, 'rings'), art('Seasonal signals', 2)),
)
before('opencode.ai', 4, 'Copy includes output and prompt', '复制范围包含提示符和输出', () =>
  stack(code('$ sample inspect --format json\n{ "files": 12 }'), button('Copy entire transcript')),
)
before('perplexity', 2, 'References lack claim anchors', '文末来源没有主张锚点', () =>
  stack(
    lead('As daylight shortens, chlorophyll breaks down and yellow pigments become easier to see.'),
    box('Bibliography', '1. The seasons', '2. Leaf pigments'),
  ),
)
before('replicate', 11, 'Live edits obscure saved inputs', '当前输入与生成参数混在一起', () =>
  cols(art('Run 17', 2), box(field('Seed', '41'), button('Copy current inputs'))),
)
before('runwayml', 12, 'Tools displace the shot', '工具栏占据取景空间', () =>
  cols(menu('Playback', 'Markers', 'Export'), art('00:00', 4), menu('Grade', 'Sound', 'Zoom')),
)
before('together.ai', 8, 'Estimate has no workload context', '吞吐量缺少负载假设', () =>
  inset(heading('80 requests / min'), meter(40), button('Recalculate')),
)
before('v0', 9, 'Failed generation replaces the preview', '生成失败覆盖旧预览', () =>
  box(heading('v3 · Build failed'), button('Generate again')),
)
before('voltagent', 10, 'Live updates displace the failure', '实时滚动挤走错误行', () =>
  stack(tag('Auto-follow'), code('09:12:46   parse    ok\n09:12:47   store    ok\n09:12:48   exit     ok')),
)
before('x.ai', 2, 'Release pages have no comparison path', '版本介绍缺少切换入口', () =>
  stack(art('v2.0', 4, 'rings'), button('Explore release')),
)

// Developer tools
before('bitbucket', 4, 'Approval scope is ambiguous', '逐文件审批却没有修订范围', () =>
  stack(...['settings.ts', 'config.ts'].map((t) => box(t, button('Approve')))),
)
before('cursor', 4, 'All edits share one decision', '两处修改只能一起采纳', () =>
  stack(code('+ const size = 12\n+ const unit = "px"'), button('Replace file')),
)
before('expo', 1, 'No build or platform identity', '安装入口缺少平台和版本', () =>
  inset(art('Beta 3.4', 1, 'device'), button('Install')),
)
before('github', 2, 'Separate threads hide the target', '分散讨论无法直达回复', () =>
  tiles('Mira · Comment', 'Eli · Reply', 'Jo · Reply'),
)
before('gitlab', 4, 'Retry scope is hidden', '重试看不出受影响阶段', () =>
  inset(heading('Pipeline failed'), button('Retry pipeline')),
)
before('jenkins', 2, 'Latest output hides the first error', '日志末尾无法定位首个错误', () =>
  stack(code('091 collecting logs\n092 writing report\n093 build failed'), label('93 lines')),
)
before('lovable', 15, 'Setup precedes the brief', '先配环境再写需求', () =>
  stack(tiles('Framework', 'Hosting', 'Database'), button('Next step')),
)
before('nuxt', 3, 'Compatibility is invisible', '列表看不到版本兼容性', () =>
  cols(box(heading('Image tools'), button('Install')), box(heading('Legacy charts'), button('Install'))),
)
before('raycast', 2, 'Commands sit behind nested menus', '高频命令藏在多级菜单', () =>
  stack(menu('Apps', 'Utilities', 'Preferences'), box('Utilities → Time → Calendar', button('More actions'))),
)
before('replit', 8, 'Workspace and run share one status', '工作区就绪掩盖运行失败', () =>
  box(heading('Notebook API'), tag('Ready'), button('Create another workspace')),
)
before('retool', 8, 'Field binding lacks a preview', '配置字段时看不到结果', () =>
  box(heading('Choose a mapping'), menu('Home city', 'Billing city'), button('Finish setup')),
)
before('storybook', 11, 'Thumbnails lose state and width', '缩略图缺少具体变体和宽度', () =>
  tiles('Upload', 'Upload', 'Upload'),
)
before('superhuman', 4, 'Toolbars compete with subject lines', '操作条挤占邮件主题空间', () =>
  box('North Studio · March invoice', menu('Reply', 'Forward', 'Archive', 'Move', 'Delete', 'More')),
)
before('svelte', 11, 'One reset for all exercises', '全局重置影响无关练习', () =>
  stack(code('let count = 7\nlet greeting = "Good morning"'), button('Reset lesson')),
)
before('tailwindcss', 12, 'Static classes hide breakpoints', '静态类名看不出生效条件', () =>
  stack(code('grid-cols-1 md:grid-cols-3'), tiles('01', '02', '03')),
)
before('vercel', 4, 'Actions lack an environment', '预览与上线目标混淆', () =>
  grid([
    ['Build', 'Actions'],
    ['a15d', menu('Open', 'Promote')],
    ['71cb', menu('Open', 'Promote')],
  ]),
)
before('vite', 6, 'Total hides the slow stage', '总时长无法说明慢在哪一步', () =>
  inset(heading('550 ms'), meter(100), label('Build complete')),
)
before('warp', 4, 'History runs immediately', '历史命令未检查目录就执行', () =>
  stack(code('~/projects/atlas   $ npm test\n24 passed'), button('Run again')),
)

// Infrastructure
before('algolia', 6, 'A single ranking hides movement', '单一排序看不到排名变化', () =>
  stack(
    heading('trail bag'),
    grid([
      ['Rank', 'Result'],
      [1, 'Day pack'],
      [2, 'Soft case'],
      [3, 'Trail bag'],
    ]),
    button('Apply changes'),
  ),
)
before('circleci', 8, 'Only the last result survives', '只显示重试后的结果', () =>
  box(label('Commit 20dc'), heading('checkout.spec'), tag('Passed')),
)
before('clickhouse', 6, 'Metric values lose their keys', '数值与查询标识分离', () =>
  tiles('98 M rows', '2.1 seconds', '31 M rows'),
)
before('composio', 4, 'No account or scope review', '授权前看不到账号与范围', () =>
  inset(heading('Calendar'), button('Connect now')),
)
before('databricks', 2, 'Lineage has no path back', '血缘关系没有返回路径', () =>
  block('map')(tiles('sales_daily', 'clean_orders', 'orders_raw')),
)
before('docker', 3, 'Command ignores platform', '复制命令没有目标架构', () =>
  stack(code('docker pull example/sample-api:latest'), button('Copy')),
)
before('hashicorp', 4, 'Counts conceal affected resources', '总数掩盖移除对象', () =>
  inset(heading('3 changes ready'), button('Apply plan')),
)
before('mixpanel', 8, 'Percentage without population', '百分比缺少人数与口径', () =>
  inset(heading('30% completed'), meter(30)),
)
before('mongodb', 6, 'Nested values are flattened', '展开后数组下标丢失', () =>
  grid([
    ['City', 'City'],
    ['Bergen', 'Oslo'],
  ]),
)
before('netlify', 11, 'Preview tracks the newest build', '预览被新构建替换', () =>
  stack(art('Field notes', 2), button('Open latest')),
)
before('oracle', 6, 'Values are split across tabs', '不同单据需要来回切换', () =>
  stack(menu('Order', 'Receipt', 'Invoice'), box('Cable · 16 ordered', 'Stand · 3 ordered')),
)
before('planetscale', 4, 'No direction for a schema change', '缺少源分支和目标分支', () =>
  stack(tag('1 changed table'), code('orders.region   TEXT'), button('Merge')),
)
before('posthog', 11, 'An event opens outside playback', '查看事件脱离回放位置', () =>
  stack(art('Checkout', 2, 'rings'), button('Open event browser')),
)
before('prisma', 2, 'Relations hide traversal history', '关联视图不保留上级对象', () =>
  block('map')(menu('User', 'Manager', 'User', 'Manager', 'User')),
)
before('sanity', 8, 'Preview has no revision label', '预览未标注修订版本', () =>
  cols(box(heading('A guide to Seoul'), tag('Editing')), art('Seoul', 3)),
)
before('sentry', 6, 'Event count hides user impact', '事件数无法代表受影响人数', () =>
  grid([
    ['Error', 'Events'],
    ['Login', 420],
    ['Upload', 53],
  ]),
)
before('snowflake', 6, 'Usage total hides the spike', '汇总用量掩盖短期峰值', () =>
  inset(heading('18 units'), label('Warehouse 08 · Usage report')),
)
before('supabase', 4, 'One save for the entire grid', '整表保存可能误改其他行', () =>
  stack(
    grid([
      ['City', 'Role'],
      [field('City A', 'Bergen'), 'Author'],
      [field('City B', 'Tokyo'), 'Reader'],
    ]),
    button('Save all changes'),
  ),
)

// Productivity
before('arc', 2, 'Deadlines hidden in a carousel', '迁移期限藏在轮播中', () =>
  stack(art('A new chapter', 4, 'poster'), menu('Previous', 'Next')),
)
before('basecamp', 8, 'The unanswered date is unclear', '汇报总数无法定位未答日期', () =>
  stack(heading('1 of 2 check-ins'), meter(50), button('Reply')),
)
before('cal', 13, 'Time without date or zone', '预约时刻缺少日期和时区', () =>
  box(heading('23:30'), label('Design review'), button('Confirm')),
)
before('gamma', 14, 'Thumbnails lack section boundaries', '缩略图没有章节归属', () =>
  cols(art('Overview', 1, 'poster'), art('Timeline', 3, 'poster'), art('Team', 2, 'poster')),
)
before('gitbook', 2, 'Version change loses the topic', '切换版本后丢失章节', () =>
  stack(menu('Version 2', 'Version 1'), heading('Documentation home'), tiles('Guides', 'Reference')),
)
before('intercom', 4, 'Handoff hides what gets shared', '转接前看不到共享范围', () =>
  box('Has my parcel left yet?', button('Transfer now')),
)
before('linear.app', 6, 'Reading requires reopening detail', '逐条打开详情打断连续审阅', () =>
  grid([
    ['Task', 'Model', 'Plan', 'Actions'],
    ['Mobile search visibility', 'Orion', back('View plan'), menu('Open', 'Edit')],
    ['Mobile support answers', 'Atlas', back('View plan'), menu('Open', 'Edit')],
  ]),
)
before('loom', 11, 'Comment has no playback anchor', '评论缺少播放时间锚点', () =>
  stack(art('Walkthrough 01', 1, 'rings'), field('Comment', 'Please slow down here.')),
)
before('mintlify', 11, 'Playground loses custom parameters', '切换示例丢失自定义参数', () =>
  stack(code('GET /documents?limit=25'), button('Open separate playground')),
)
before('monday', 3, 'A routine update opens a full form', '高频状态更新需要打开整张表单', () =>
  box(
    field('Task', 'Preview'),
    field('Owner', 'Anya'),
    field('Status', 'In review'),
    button('Save all fields'),
  ),
)
before('notion', 15, 'Every block carries a toolbar', '每个段落都重复工具栏', () =>
  stack(...['Planning', 'Launch', 'Checklist'].map((t) => box(t, menu('Edit', 'Move', 'Indent', 'Delete')))),
)
before('resend', 9, 'Resend includes delivered mail', '失败重发包含成功收件人', () =>
  stack(heading('Message #88'), label('1 delivered · 1 bounced'), button('Send again to both')),
)
before('sap', 4, 'Approval precedes context', '未见金额和权限就能点审批', () =>
  grid([
    ['Request', 'Team', 'Action'],
    ['PO-48', 'Studio team', button('Approve')],
  ]),
)
before('slack', 4, 'Reply destination is ambiguous', '回复框未标明接收范围', () =>
  box(
    heading('# product'),
    label('Launch plan · Sprint notes'),
    field('Message', 'Waiting for QA'),
    button('Send'),
  ),
)
before('todoist', 15, 'Metadata blocks quick capture', '填写附加信息打断记录', () =>
  box(
    field('Task', 'Write the Friday update'),
    cols(field('Required date', ''), field('Required project', '')),
    button('Continue'),
  ),
)
before('zapier', 10, 'No way to test a single step', '运行全部无法隔离单步影响', () =>
  stack(tiles('Form', 'Contact', 'Notify'), button('Run everything')),
)

// Creative tools
before('airtable', 11, 'View copies hide record identity', '各视图副本缺少统一记录标识', () =>
  cols(box('Grid copy', heading('Orbit')), box('Gallery copy', heading('Orbit'))),
)
before('clay', 4, 'Conflicting data gets overwritten', '冲突字段只能批量覆盖', () =>
  box(heading('Company enrichment'), '2 changes from supplier', button('Replace all values')),
)
before('dribbble', 15, 'Contact actions overwhelm the work', '联系表单挤占作品空间', () =>
  cols(...['Orbit', 'Sierra', 'Afterglow'].map((t) => box(t, field('Email', ''), button('Contact')))),
)
before('figma', 11, 'Detached comments have no anchor', '评论没有关联画布元素', () =>
  stack(art('Weekend', 3, 'poster'), label('Mina · Can the title move up a little?')),
)
before('framer', 12, 'Only device presets are available', '只能选择预设设备', () =>
  stack(menu('Phone', 'Desktop'), art('North journal', 4)),
)
before('miro', 6, 'Voting list loses board positions', '投票列表缺少白板位置', () =>
  inset(heading('Ballot'), menu('Better search', 'Quick export'), button('Vote')),
)
before('sketch', 4, 'Reset affects all overrides', '重置文案也会清掉其他覆盖值', () =>
  inset(heading('★ Save draft'), label('Padding · 18'), button('Reset everything')),
)
before('webflow', 8, 'No explanation for a blocked action', '发布受阻却没有修正提示', () =>
  stack(art('Untitled', 2), tag('Publishing unavailable')),
)

// Finance
before('binance', 10, 'Price has no freshness indicator', '行情没有更新时间', () =>
  grid([
    ['Pair', 'Price'],
    ['ALP / USD', '12.40'],
    ['BRK / USD', '42.20'],
  ]),
)
before('chase', 4, 'Repeated calls obscure conditions', '申请按钮掩盖适用条件', () =>
  cols(box('Everyday', button('Apply')), box('Everyday Plus', button('Apply'))),
)
before('coinbase', 8, 'Pending and settled are combined', '待入账金额混入余额', () =>
  box(heading('8 AUR'), label('Wallet 19 · Total')),
)
before('kraken', 5, 'Threshold direction is missing', '阈值缺少触发方向', () =>
  box(field('AUR / USD', '100'), button('Set alert')),
)
before('mastercard', 15, 'Eligibility is hidden behind imagery', '权益页面缺少地区条件', () =>
  stack(art('Studio Gold', 0, 'rings'), button('Get lounge access')),
)
before('mercury', 6, 'Extracted text has no source beside it', '识别字段无法就近核对原件', () =>
  box(heading('North Studio'), field('Invoice reference', '#8102'), label('$640')),
)
before('nerdwallet', 6, 'Different periods share one comparison', '费用比较缺少统一周期', () =>
  tiles('Plan A · $12', 'Plan B · $192'),
)
before('paypal', 4, 'Equal amounts lack identity', '相同金额缺少请求方', () => tiles('$48.00', '$48.00'))
before('ramp', 4, 'One uploader for unrelated expenses', '上传区域无法区分费用归属', () =>
  inset(heading('Train · Hotel'), button('Upload receipts')),
)
before('revolut', 14, 'Color alone distinguishes accounts', '账户仅靠颜色区分', () =>
  cols(art('', 1, 'rings'), art('', 3, 'rings')),
)
before('squareup', 8, 'Preview omits quantities', '收据预览缺少数量', () =>
  box(heading('Studio Café'), 'Coffee · Bun', label('Total $7.00'), button('Print receipt')),
)
before('stripe', 9, 'Event retry includes healthy endpoints', '重试整个事件会重复投递', () =>
  box(heading('evt_demo_412'), label('invoice.created · 1 of 2 failed'), button('Retry all endpoints')),
)
before('wise', 4, 'Rate alone hides the amount received', '只显示汇率看不到实收金额', () =>
  box(heading('£1 = €1.20'), label('Sending £100'), button('Continue')),
)

// Commerce
before('airbnb', 6, 'A map hides trip totals', '地图缺少入住范围与总价', () => art('Hill house', 1, 'route'))
before('meta', 6, 'No generation compatibility', '展示设备却未注明适配代际', () =>
  stack(art('Studio', 1, 'device'), label('Charging dock')),
)
before('mydealz', 8, 'Popularity looks like availability', '热度无法说明优惠是否有效', () =>
  stack(art('Studio Mini', 2, 'device'), row(tag('482 votes'), button('Get offer'))),
)
before('nike', 5, 'Stock ignores size and finish', '库存未关联配色和尺码', () =>
  cols(
    art('Tempo 03', 4, 'shoe'),
    box(heading('In stock'), menu('Slate', 'Sunset'), tag('EU 42'), button('Add to bag')),
  ),
)
before('ysl', 11, 'Detail view loses the selected size', '细节页不保留尺码', () =>
  box(heading('Tailored jacket'), label('Espresso'), button('Open separate lookbook')),
)
before('shopify', 8, 'Preview and live theme look alike', '试装与线上主题缺少区分', () =>
  cols(art('Canvas', 4, 'poster'), art('Studio', 0, 'poster')),
)
before('starbucks', 11, 'Store choice hides substitutions', '更换门店时看不到已选配料', () =>
  box(heading('Pickup · Step 4'), menu('West end', 'Central station'), button('Continue')),
)

// Media
before('1win', 10, 'Rotating scores hide the pinned game', '轮播切走正在看的比赛', () =>
  inset(heading('Orchard 1 · West 0'), label('Pitch 01 · Auto-advance in 3 seconds')),
)
before('aljazeera', 10, 'Updates displace the reading position', '新消息挤走正在阅读的段落', () =>
  stack(
    heading('10:45 · First passengers arrive'),
    '10:38 · Service begins',
    '10:33 · Doors open',
    label('Older updates below'),
  ),
)
before('apple', 11, 'The gallery hides configuration', '大图遮蔽已选配置', () =>
  stack(art('Studio', 4, 'device'), button('Go to configuration')),
)
before('dji', 6, 'Photos omit capture settings', '样片缺少设备和拍摄参数', () =>
  cols(art('Summit trail', 0), art('Atlantic coast', 2)),
)
before('ghost', 4, 'Test and full delivery look alike', '测试和正式发送入口容易混淆', () =>
  box(heading('A new walking route'), row(button('Send'), button('Send test'))),
)
before('hp', 3, 'Different models share one list', '下载清单未区分机型', () =>
  box(heading('Device downloads'), menu('Driver 13A', 'Driver 14B')),
)
before('ibm', 4, 'Duplicate links and competing row actions', '入口重复，低频操作挤占信息列', () =>
  grid([
    ['Task', 'Model', 'Batch', 'Actions'],
    ...['Search visibility', 'Support answers'].map((t, i) => [
      back(t),
      i ? 'Atlas' : 'Orion',
      i ? '8 / 8' : '4 / 12',
      menu('Open →', 'Plan', 'Edit', 'Delete'),
    ]),
  ]),
)
before('nvidia', 6, 'No setup behind a result', '结果未注明测试配置', () =>
  cols(box(heading('95 fps')), box(heading('86 fps'))),
)
before('oura', 8, 'Missing readings look continuous', '连续图形隐藏缺测日期', () =>
  box(label('Seven days'), meter(90), heading('Weekly reading'), label('Daily coverage unknown')),
)
before('pinterest', 14, 'Hover is the only save path', '收藏只能依靠悬停', () =>
  stack(
    cols(art('Harbor', 1), art('Posters', 3, 'poster'), art('Sunset', 0)),
    label('Hover over a photo to save'),
  ),
)
before('playstation', 6, 'Editions lack a feature comparison', '不同版本缺少内容对照', () =>
  cols(art('Core', 4, 'poster'), art('Deluxe', 1, 'poster')),
)
before('spacex', 8, 'Status depends on video playback', '时间依赖视频播放', () =>
  stack(art('Polar orbit', 4, 'rings'), button('Play to see countdown')),
)
before('spotify', 11, 'Current track mixed with upcoming items', '播放中的曲目混在待播列表里', () =>
  grid([
    ['Track', 'Action'],
    ['Orbit', back('Move')],
    ['Iris', back('Move')],
    ['Echo', back('Move')],
  ]),
)
before('suno', 3, 'Independent players obscure the playhead', '各版本进度相互独立', () =>
  cols(box('Take A', wave(3, 63), 'Playing · 00:38'), box('Take B', wave(4, 23), 'Playing · 00:05')),
)
before('theverge', 15, 'Every story competes for the lead', '所有资讯都使用头条层级', () =>
  stack(
    heading('A different view from orbit'),
    heading('A pocket computer returns'),
    heading('A tiny studio in the clouds'),
  ),
)
before('threads', 1, 'Replies lack their parent', '回复被平铺，缺少父帖关系', () =>
  stack('Nora · Took the east path.', 'Lee · Perfect weather.', 'Robin · The bridge was finally open.'),
)
before('uber', 3, 'A map pin hides the entrance', '地图定位看不出具体入口', () =>
  stack(art('Central Station', 1, 'route'), label('44 Market Street')),
)
before('vodafone', 8, 'Units and renewal periods are mixed', '不同单位被合并成一个百分比', () =>
  inset(heading('35% left'), meter(35), label('Data · Calls · Roaming')),
)
before('wired', 11, 'Figure opens away from the paragraph', '图表与引用段落分开', () =>
  inset(lead('Night services grew fastest on the northern corridor.'), button('Open full gallery')),
)

// Enterprise and automotive
before('deloitte', 11, 'Inquiry repeats earlier choices', '咨询表要求重填筛选条件', () =>
  box(field('Industry', ''), field('Region', ''), field('Service', '')),
)
before('mckinsey', 6, 'Chart omits sample and period', '图表缺少样本与时间范围', () =>
  stack(stat('Hybrid', '48%', 48), stat('On-site', '32%', 32), stat('Remote', '20%', 20)),
)
before('palantir', 1, 'Equal counters hide the exception', '平铺数值没有指出异常对象', () =>
  tiles('80 scanned', '68 received', '12 missing'),
)
before('bmw', 6, 'Trim data sits on separate pages', '配置需要跨页记忆', () =>
  cols(art('Core', 4, 'car'), box('Electric · 18 in wheels', button('Next trim'))),
)
before('bmw-m', 3, 'Video has no sector markers', '视频缺少分段定位', () =>
  stack(art('Lap 04', 4, 'route'), button('Replay full lap')),
)
before('bugatti', 15, 'Labels compete with the finish', '常驻说明抢占外观视野', () =>
  cols(menu('Exterior', 'Wheels', 'Paint'), art('Side profile', 4, 'car'), menu('Alloy', 'Trim', 'Glass')),
)
before('ferrari', 2, 'No direct access to a season', '连续放映缺少年份入口', () =>
  stack(art('Heritage', 0, 'car'), button('Play archive from beginning')),
)
before('lamborghini', 6, 'Changing perspective obscures the finish', '比较涂装时视角不一致', () =>
  cols(art('Solar gold', 5, 'car'), art('Glacier blue', 1, 'rings')),
)
before('renault', 4, 'Option replacement has no warning', '套件替换没有冲突提示', () =>
  cols(art('City edition', 5, 'car'), box(tag('Sport'), button('Apply touring now'))),
)
before('tesla', 11, 'Corrections require restarting', '修改配置需要重新开始', () =>
  stack(art('Touring', 4, 'car'), menu('Finish', 'Start over')),
)
before('dell-1996', 14, 'Image-only categories', '仅靠图片识别分类', () =>
  cols(art('', 2, 'device'), art('', 0, 'device')),
)
before('nintendo-2001', 14, 'Navigation depends on hover', '导航只能悬停触发', () =>
  block('retro stack')(art('Media', 3, 'rings'), label('Hover over the console to open sections')),
)

for (const [id, baseline] of baselines) {
  const sample = demos.get(id)
  if (!sample) throw Error('Missing interaction for ' + id)
  sample.baseline = baseline
}
