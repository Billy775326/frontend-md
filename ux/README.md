# UX.md by task · 体验设计与取舍

[Visual profiles](../profiles/README.md) · [中文选型目录](../docs/catalog.zh-CN.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Gallery) · [Enterprise workflows · 企业应用与管理后台](../enterprise/README.md)

Find the decision your user faces. Read the task's UX.md alongside the linked DESIGN.md. Check how the user enters, what changes, what survives an interruption and what evidence would make you reconsider the design.

先找用户面临的判断，再读对应的 UX.md 和文首链接的 DESIGN.md。重点核对入口、操作结果、中断后保留的内容，以及哪些用户反馈会改变设计选择。

[Interaction patterns · 交互模式](../patterns/README.md) · [Five examples](../FRONTEND.md#five-user-journeys) · [五套精选](../docs/FRONTEND.zh-CN.md#五套完整流程) · [Review process](../FRONTEND.md#review-a-template) · [评审流程](../docs/FRONTEND.zh-CN.md#逐套评审) · [Shared rules](../UX.md) · [通用规范](../docs/UX.zh-CN.md)

<a id="categories"></a>

**Categories · 分类**

[AI](#ai) · [Developer tools](#developer-tools) · [Infrastructure](#infrastructure) · [Productivity](#productivity) · [Design](#creative) · [Finance](#finance) · [Commerce](#commerce) · [Media](#media) · [Consulting](#enterprise) · [Automotive](#automotive) · [Retro](#retro)

<a id="ai"></a>

## AI & LLM Platforms (23)

Follow the user's decision. A conversation needs control over what is kept, a generated artifact needs a reversible comparison, and a research claim needs a traceable source.

先判断用户在试聊、审阅生成结果、核实证据，还是排查模型运行。试聊优先保护输入，生成结果需要比较与撤回，证据与运行记录必须能追溯。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Anthropic](ai/anthropic/UX.md) | Review a research brief · 研究简报审阅 | 象牙色长文靠粗体引句定位结论，引用跳转后回到原句，避免卡片切断论证。 |
| [Character.AI](ai/character/UX.md) | Try a conversation persona · 角色试聊 | 浅灰底突出试聊内容，保存时再引导登录，关闭后保留所选角色和对话。 |
| [Claude](ai/claude/UX.md) | Revise a long draft · 长文协作修改 | 暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。 |
| [Cohere](ai/cohere/UX.md) | Compare retrieval experiments · 检索实验对比 | 深绿分区标明数据集，表格按同一尺度对齐分数，切换数据集后清除失效对比。 |
| [DeepSeek](ai/deepseek/UX.md) | Submit a first question · 首次提问 | 浅蓝背景突出单一输入框，中文选词不触发发送，失败保留问题。 |
| [ElevenLabs](ai/elevenlabs/UX.md) | Audition a voice sample · 声音试听选型 | 浅色波形卡承载播放和进度，切换音色时沿用同一试读句，避免多段声音重叠。 |
| [Gemini](ai/gemini/UX.md) | Compose with attachments · 带附件提问 | 悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。 |
| [Hugging Face](ai/huggingface/UX.md) | Select a model repository · 模型仓库选型 | 等宽仓库名连同所有者和版本展示，复制时保留完整标识，防止同名误选。 |
| [Jobright](ai/jobright/UX.md) | Triage job matches · 职位匹配初筛 | 薄荷色分组区分待看和已看，职位旁列出匹配依据，撤销忽略后回原位。 |
| [LangChain](ai/langchain/UX.md) | Trace an agent run · 智能体执行追踪 | 深色节点图联动时间线，按调用标识定位重复步骤，保留父级上下文。 |
| [Midjourney](ai/midjourney/UX.md) | Compare image variations · 生成图变体评选 | 浅色工作区固定参考图并同步缩放，选图时收起高对比品牌装饰。 |
| [Minimax](ai/minimax/UX.md) | Choose a generation modality · 多模态模型选型 | 渐变卡区分输出类型，进入同类后按时长和格式对齐比较，解释不兼容项。 |
| [Mistral AI](ai/mistral.ai/UX.md) | Choose a model deployment path · 模型部署路径选择 | 日落色负责引入，浅色区说明托管和自部署前提，切换路径时更新准备清单。 |
| [Ollama](ai/ollama/UX.md) | Verify a local installation · 本地安装验证 | 极简安装页将平台选择、复制命令和验证输出连在一起，区分已复制与已安装。 |
| [OpenAI](ai/openai/UX.md) | Browse a publication archive · 研究发布归档 | 大图突出重点发布，其余按日期归档，从文章返回时恢复年份与筛选。 |
| [OpenCode AI](ai/opencode.ai/UX.md) | Compare terminal commands · 终端命令查阅 | 等宽手册按参数对齐，展开终端示例后只复制命令，排除提示符和输出。 |
| [Perplexity](ai/perplexity/UX.md) | Check answer citations · 回答引用核验 | 细分隔线让正文优先，逐条主张绑定来源，收起证据后聚焦原引用。 |
| [Replicate](ai/replicate/UX.md) | Reproduce an inference result · 推理结果复现 | 代码框绑定图片生成时的参数快照，更改种子后仍能复现旧结果。 |
| [Runway](ai/runwayml/UX.md) | Trim a video shot · 视频片段裁切 | 暗色画面下方放入出点与时间码，键盘可精调，回放限定在选段内。 |
| [Together AI](ai/together.ai/UX.md) | Estimate inference capacity · 推理资源估算 | 深色区介绍能力，浅色区并排显示负载假设和估算值，保留基线与单位。 |
| [v0](ai/v0/UX.md) | Iterate on a generated screen · 生成页面迭代 | 白色分栏并列需求和预览，生成失败保留已完成版本，恢复旧稿无需覆盖新稿。 |
| [VoltAgent](ai/voltagent/UX.md) | Inspect agent events · 智能体事件排查 | 深色日志用亮绿定位当前事件，查看旧失败时暂停跟随并提示新增数量。 |
| [xAI](ai/x.ai/UX.md) | Read model release notes · 模型版本变更阅读 | 深色页面用描边选项切换版本，兼容性说明紧跟变化项，便于核对迁移影响。 |

[↑ Categories · 分类](#categories)

<a id="developer-tools"></a>

## Developer Tools & IDEs (18)

Make the active revision, environment or command unambiguous before changing anything. Keep a path back to the inspected code.

执行前明确版本、环境和命令范围，执行后能回到原代码位置。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Bitbucket](developer-tools/bitbucket/UX.md) | Approve a code change · 合并前审核 | 蓝色主操作绑定具体修订，差异区始终显示目标分支，新提交使旧确认失效。 |
| [Cursor](developer-tools/cursor/UX.md) | Review a suggested patch · 代码补丁审查 | 暖白背景弱化未改行，按差异块采纳或拒绝，避免整文件替换。 |
| [Expo](developer-tools/expo/UX.md) | Distribute a test build · 测试构建分发 | 白底按平台分组，扫码和链接共用当前版本与渠道，切换后同步更新。 |
| [GitHub](developer-tools/github/UX.md) | Follow an issue thread · 问题讨论追踪 | 细线组织讨论时间轴，直达已折叠回复时展开上下文，避免多层滚动。 |
| [GitLab](developer-tools/gitlab/UX.md) | Locate a failed pipeline stage · 流水线失败定位 | 方形阶段块串联依赖，失败项旁预览重试范围，避免误跑整个流水线。 |
| [Jenkins](developer-tools/jenkins/UX.md) | Diagnose a build log · 构建日志诊断 | 目录按阶段跳转错误行，日志继续追加时保留原阅读位置。 |
| [Lovable](developer-tools/lovable/UX.md) | Turn a brief into a prototype · 需求转原型 | 暖色画布先收集简短想法，生成前确认提纲，试用样例后可找回自己的输入。 |
| [Nuxt](developer-tools/nuxt/UX.md) | Choose a framework module · 框架模块选择 | 暗色模块目录先显示兼容性，改变框架版本后解释不可用项并更新安装命令。 |
| [Raycast](developer-tools/raycast/UX.md) | Launch a keyboard command · 键盘命令启动 | 深色命令面板聚焦搜索，键盘选择与执行对象一致，危险命令单独确认。 |
| [Replit](developer-tools/replit/UX.md) | Start a runnable workspace · 在线工作区创建 | 橙色入口从模板创建工作区，区分环境就绪和首次运行，失败复用原环境。 |
| [Retool](developer-tools/retool/UX.md) | Bind data to a dashboard · 仪表盘数据绑定 | 深浅面板并排展示字段与表格预览，映射时标出受影响列。 |
| [Storybook](developer-tools/storybook/UX.md) | Inspect component states · 组件状态审阅 | 浅色目录与独立画布并排，分享链接保留组件变体和视口。 |
| [Superhuman](developer-tools/superhuman/UX.md) | Process an inbox · 收件箱快速处理 | 浅色阅读面保留当前邮件，快捷归档后即使列表为空也能撤销。 |
| [Svelte](developer-tools/svelte/UX.md) | Learn through a live example · 交互式编程教程 | 衬线正文穿插可运行示例，每道练习单独重置，保留其他试验。 |
| [Tailwind CSS](developer-tools/tailwindcss/UX.md) | Inspect a responsive utility · 响应式样式调试 | 网格对照等宽类名，拖动宽度时同步标出断点和生效规则。 |
| [Vercel](developer-tools/vercel/UX.md) | Compare preview deployments · 预览环境比对 | 黑白层级突出环境与提交，预览和上线分离，切换版本后先核对目标。 |
| [Vite](developer-tools/vite/UX.md) | Identify a slow build step · 构建耗时分析 | 暗色分格按统一刻度展示耗时，键盘选中分段后核对插件与明细。 |
| [Warp](developer-tools/warp/UX.md) | Reuse a terminal command · 历史命令复用 | 暖灰终端按命令分块，历史记录先填入编辑区，检查当前路径后再运行。 |

[↑ Categories · 分类](#categories)

<a id="infrastructure"></a>

## Backend, Database & DevOps (18)

Preserve resource identity as telemetry changes. Distinguish a requested operation from a confirmed state.

数据刷新时保持资源身份，分清已请求、执行中和已确认。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Algolia](infrastructure/algolia/UX.md) | Tune search relevance · 搜索相关性调优 | 深色区固定查询，浅色双列对照排名，调权时保留原基线。 |
| [CircleCI](infrastructure/circleci/UX.md) | Review flaky test history · 偶发测试失败分析 | 浅灰区排列历次结果，深蓝区看日志，重试通过保留失败记录。 |
| [ClickHouse](infrastructure/clickhouse/UX.md) | Inspect query performance · 查询性能排查 | 亮黄突出当前指标，按扫描量排序后仍用查询标识关联详情。 |
| [Composio](infrastructure/composio/UX.md) | Connect an integration · 外部工具接入 | 深色面板先列目标账号与权限，蓝色连接操作取消后保持未连接。 |
| [Databricks](infrastructure/databricks/UX.md) | Trace a dataset upstream · 数据血缘追溯 | 暖灰分区固定数据集，等宽路径逐层追溯，返回时保留版本。 |
| [Docker](infrastructure/docker/UX.md) | Select a container image · 容器镜像选择 | 深色命令区联动平台和标签，切换架构后核对复制的摘要。 |
| [HashiCorp](infrastructure/hashicorp/UX.md) | Review infrastructure changes · 基础设施变更审核 | 产品色标识工具，文字区分增减，筛选删除项仍能看到整体变更量。 |
| [Mixpanel](infrastructure/mixpanel/UX.md) | Investigate funnel drop-off · 漏斗流失分析 | 浅色刻度对齐漏斗步骤，切换人群后同步核对分母与时间窗。 |
| [MongoDB](infrastructure/mongodb/UX.md) | Explore nested documents · 嵌套文档浏览 | 浅色树形区显示字段类型，复制嵌套路径保留数组下标。 |
| [Netlify](infrastructure/netlify/UX.md) | Review a site preview · 站点预览验收 | 白色预览区固定构建版本，出现新构建也不替换正在验收的页面。 |
| [Oracle](infrastructure/oracle/UX.md) | Reconcile purchase records · 采购单据核对 | 暖灰分层并排核对订单、收货与发票，展开差异仍保留原值。 |
| [PlanetScale](infrastructure/planetscale/UX.md) | Compare schema branches · 数据库分支差异检查 | 等宽差异区固定源和目标，交换分支后对应列的增减方向翻转。 |
| [PostHog](infrastructure/posthog/UX.md) | Link a replay to an event · 会话回放定位 | 暖色边栏承载事件说明，定位错误后从原时间继续回放。 |
| [Prisma](infrastructure/prisma/UX.md) | Inspect model relations · 数据模型关系查看 | 白色卡片只展开相邻关系，自引用可逐级返回，避免无限展开。 |
| [Sanity](infrastructure/sanity/UX.md) | Preview editorial changes · 内容发布前预览 | 深色面板标注预览修订，迟到响应不得覆盖新内容。 |
| [Sentry](infrastructure/sentry/UX.md) | Prioritize recurring errors · 重复异常分诊 | 紫色背景突出当前异常组，事件数和影响人数分列，排序保留堆栈归属。 |
| [Snowflake](infrastructure/snowflake/UX.md) | Inspect compute usage · 计算用量核对 | 冷灰分区按时间对齐用量，跨日峰值展开时标明日期和时区。 |
| [Supabase](infrastructure/supabase/UX.md) | Edit a database row · 数据库单行编辑 | 绿色保存只作用于当前主键，表格重新排序不改变编辑对象。 |

[↑ Categories · 分类](#categories)

<a id="productivity"></a>

## Productivity & SaaS (16)

Follow the working object across views. Keep drafts with the right person, thread or record and scope undo to the last change.

视图变化时保留工作对象，按收件人、讨论串或记录隔离草稿，撤销只影响目标操作。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Arc](productivity/arc/UX.md) | Publish a product transition letter · 产品迁移公告 | 署名信配时间轴，迁移入口紧邻生效日期，窄屏可直接定位。 |
| [Basecamp](productivity/basecamp/UX.md) | Collect project check-ins · 项目进度汇报 | 彩纸式分组按日期归档，黄色标记待答问题，补答旧问题不影响本期。 |
| [Cal.com](productivity/cal/UX.md) | Reserve a meeting slot · 会议时段预约 | 白底时段旁显示时区，跨日切换后确认页保留同一时刻。 |
| [Gamma](productivity/gamma/UX.md) | Reorder presentation sections · 演示内容编排 | 渐变章节配大纲和预览，键盘整体移动章节时保留子页顺序。 |
| [GitBook](productivity/gitbook/UX.md) | Navigate versioned documentation · 版本化文档查阅 | 白色阅读区固定版本，旧版缺少章节时说明并返回最近父级。 |
| [Intercom](productivity/intercom/UX.md) | Hand a case to support · 客服会话转接 | 暖白对话区旁预览接收方与转交摘要，取消时分别保留内外草稿。 |
| [Linear](productivity/linear.app/UX.md) | Review successive monitoring plans · 连续审阅监测计划 | 深灰列表配常驻详情，连续审阅时切换选中项，过滤后同步更新计划。 |
| [Loom](productivity/loom/UX.md) | Comment on a recording · 录屏时间点评论 | 蓝色操作贴近视频，评论绑定起草时刻，拖动进度后时间锚点不漂移。 |
| [Mintlify](productivity/mintlify/UX.md) | Try an API example · 接口文档试用 | 密集文档并列参数与示例，切换语言时保留已填参数。 |
| [monday.com](productivity/monday/UX.md) | Update work status inline · 工作状态快速更新 | 多色状态格直接切换并显示文字，保存失败只还原对应行。 |
| [Notion](productivity/notion/UX.md) | Organize a shared outline · 共享文档大纲整理 | 文档块聚焦后显示操作，移动时预览层级，撤销保留整棵子树。 |
| [Resend](productivity/resend/UX.md) | Trace an email delivery · 邮件投递追踪 | 深色事件流按邮件标识归组，重发前仅列失败收件人。 |
| [SAP](productivity/sap/UX.md) | Approve a purchase request · 采购审批 | 灰白审批区集中申请人、金额和例外，超出权限时解释限制。 |
| [Slack](productivity/slack/UX.md) | Reply inside a channel thread · 频道内回复讨论串 | 深紫区标明频道，回复框紧贴原消息，切换讨论串分别保留草稿，转发到频道需明确选择。 |
| [Todoist](productivity/todoist/UX.md) | Capture a task quickly · 快速记录待办 | 暖白底单一红色入口优先记录标题，移除识别出的日期不破坏原文。 |
| [Zapier](productivity/zapier/UX.md) | Test an automation step · 自动化步骤验证 | 暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。 |

[↑ Categories · 分类](#categories)

<a id="creative"></a>

## Design & Creative Tools (8)

Keep the artwork in view. Give each edit a clear target, a preview and a way to restore the prior state.

把画布留给作品，明确每次修改对象，让用户能预览和恢复。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Airtable](creative/airtable/UX.md) | Switch record views · 记录视图切换 | 色块区分视图，表格和画廊共享记录，切换后保留修改与选中项。 |
| [Clay](creative/clay/UX.md) | Preview data enrichment · 数据补全预览 | 彩色卡标记来源，原值与候选并排，只拒绝冲突字段。 |
| [Dribbble](creative/dribbble/UX.md) | Shortlist design work · 设计作品初选 | 白底画廊保留收藏入口，查看作者后回到原作品与选择。 |
| [Figma](creative/figma/UX.md) | Review spatial annotations · 设计稿批注审阅 | 黑白框架突出彩色画布，批注绑定元素，缩放后仍能定位。 |
| [Framer](creative/framer/UX.md) | Preview layout at different widths · 页面断点预览 | 黑色画板外放宽度控制，可直接输入非预设宽度并核对标尺。 |
| [Miro](creative/miro/UX.md) | Facilitate a board vote · 白板投票主持 | 亮黄会话栏显示余票，投票绑定白板对象，移动后票数不变。 |
| [Sketch](creative/sketch/UX.md) | Compare symbol overrides · 组件覆盖值比较 | 灰底等比例并排展示母版与实例，单独重置文案时保留间距与图标。 |
| [Webflow](creative/webflow/UX.md) | Check a site before publishing · 站点发布检查 | 深色边栏列出阻塞项，点击定位白色预览中的元素，修复后保留其他问题。 |

[↑ Categories · 分类](#categories)

<a id="finance"></a>

## Fintech & Crypto (13)

Make identity, units, timing and commitment visible together. Separate calculation, review and settlement.

把对象、金额单位、时间和生效条件放在一起，区分试算、复核与实际入账。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Binance](finance/binance/UX.md) | Monitor a market watchlist · 行情自选观察 | 黑底用黄色定位关注项，数据延迟显示时间，更新不打乱当前行。 |
| [Chase](finance/chase/UX.md) | Compare account options · 账户方案比较 | 蓝色用于浏览，绿色申请入口跟随选择，提交前显示对应条件。 |
| [Coinbase](finance/coinbase/UX.md) | Review asset activity · 资产变动核对 | 白底按资产分组，待处理与已完成分开，凭据随同一标识更新。 |
| [Kraken](finance/kraken/UX.md) | Set a threshold alert · 阈值提醒设置 | 紫色突出当前条件，保存前用完整语句复核方向和阈值。 |
| [Mastercard](finance/mastercard/UX.md) | Find a card benefit · 卡片权益查询 | 暖色分区突出权益，地区与卡种联动，适用条件和期限就近展示。 |
| [Mercury](finance/mercury/UX.md) | Review incoming invoices · 待处理发票审核 | 浅色区并排发票和识别结果，字段定位原文，更正时保留原件。 |
| [NerdWallet](finance/nerdwallet/UX.md) | Compare cost scenarios · 费用方案比较 | 薄荷色分区共享假设，调整周期后统一重算并展示明细。 |
| [PayPal](finance/paypal/UX.md) | Check a payment request · 收款请求核对 | 大号金额紧邻币种和请求方，同额请求在窄屏也能区分。 |
| [Ramp](finance/ramp/UX.md) | Resolve missing receipts · 缺失凭据补交 | 亮色入口跟随当前费用，上传进度按记录显示，失败单独重试。 |
| [Revolut](finance/revolut/UX.md) | Switch account balances · 多账户余额切换 | 彩色账户选择器配名称和币种，快速切换时余额与流水保持同一归属。 |
| [Square](finance/squareup/UX.md) | Issue an itemized receipt · 明细收据生成 | 衬线店名与明细分层，预览后选择打印或电子送达，数量修改同步更新。 |
| [Stripe](finance/stripe/UX.md) | Investigate webhook delivery · 事件投递排查 | 靛色重试入口绑定具体端点，成功目标不重复投递。 |
| [Wise](finance/wise/UX.md) | Review a transfer quote · 转账报价复核 | 粗体并列两端金额，过期保留输入，更新费用后重新核对。 |

[↑ Categories · 分类](#categories)

<a id="commerce"></a>

## E-commerce & Retail (7)

Help people compare compatible options without losing preferences. Recheck availability before commitment.

保留已选偏好，按兼容条件对比，下单前复核可用性。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Airbnb](commerce/airbnb/UX.md) | Shortlist accommodation · 住宿候选比较 | 圆角房源卡联动地图，返回时保留日期、人数和总价。 |
| [Meta](commerce/meta/UX.md) | Compare device compatibility · 硬件兼容性比较 | 产品大图下对齐兼容规格，切换代际后解释配件适用性。 |
| [mydealz](commerce/mydealz/UX.md) | Check whether an offer still applies · 优惠有效性核对 | 白色信息卡分开展示热度和有效性，过期保留评价并移除兑换入口。 |
| [Nike](commerce/nike/UX.md) | Find an available shoe size · 鞋款尺码筛选 | 中性商品区联动尺码和配色，组合缺货时阻止误加购。 |
| [Saint Laurent](commerce/ysl/UX.md) | Inspect garment details · 服装细节查看 | 方正留白让服装图优先，放大控件避开细节，关闭后保留尺码配色。 |
| [Shopify](commerce/shopify/UX.md) | Preview a storefront theme · 店铺主题试装 | 深色画廊选主题，浅色预览验证真实商品长度，试装不改变线上主题。 |
| [Starbucks](commerce/starbucks/UX.md) | Customize a pickup order · 自取饮品定制 | 暖白分组定制饮品，绿色摘要保留门店与规格，切店只提示失效选项。 |

[↑ Categories · 分类](#categories)

<a id="media"></a>

## Media & Consumer Tech (19)

Keep the reader, viewer or shopper oriented when content changes. Preserve the current item, place or playback time.

更新内容时保留正在看的条目、阅读位置或播放时间，按媒介选择控制方式。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [1win](media/1win/UX.md) | Follow a live fixture board · 实时赛程跟踪 | 深色密集赛程用文字配状态色，比分刷新后固定当前赛事与焦点。 |
| [Al Jazeera](media/aljazeera/UX.md) | Follow a developing story · 突发事件跟进 | 橙色栏目条标出直播更新，阅读旧消息时先提示条数，主动加载后再插入。 |
| [Apple](media/apple/UX.md) | Compare product configurations · 产品配置选择 | 交替明暗展台保留悬浮配置摘要，对比时优先显示差异规格。 |
| [DJI](media/dji/UX.md) | Match a camera to a shot · 摄影设备选型 | 方形样片紧邻拍摄参数，切换场景后设备与镜头同步变化。 |
| [Ghost](media/ghost/UX.md) | Review a newsletter draft · 邮件简报审稿 | 正文与发送区分离，测试投递和全量发送显示不同受众与状态。 |
| [HP](media/hp/UX.md) | Find support for a device · 设备支持查询 | 蓝色查询入口先确认设备和系统，切换型号时清除旧下载项。 |
| [IBM](media/ibm/UX.md) | Compare monitoring runs · 跨行比较监测批次 | 平面表格对齐批次与时间，任务名进入详情，避免重复入口挤占数据列。 |
| [NVIDIA](media/nvidia/UX.md) | Compare benchmark results · 性能基准对比 | 黑色标题下用白底对齐性能条，测试条件不同先标差异再比较。 |
| [Oura](media/oura/UX.md) | Review a daily trend · 每日趋势回顾 | 大地色摘要联动日期，缺测保留断点并说明原因。 |
| [Pinterest](media/pinterest/UX.md) | Collect visual references · 灵感素材收藏 | 瀑布流保留可聚焦收藏入口，预览返回按图片标识恢复位置。 |
| [PlayStation](media/playstation/UX.md) | Check game edition contents · 游戏版本内容核对 | 明暗章节间集中对齐平台和版本内容，切换平台解释不可用附加项。 |
| [SpaceX](media/spacex/UX.md) | Track a mission timeline · 任务时间线跟踪 | 黑色影像下保留独立时间线，暂停视频后仍可查看延期状态和时区。 |
| [Spotify](media/spotify/UX.md) | Reorder a playback queue · 播放队列排序 | 深色队列固定当前播放栏，调整下一首不打断播放进度。 |
| [Suno](media/suno/UX.md) | Compare generated takes · 生成歌曲多版本试听 | 深色试听区按提示词归组，切换短版本时校正进度并停止旧音频。 |
| [The Verge](media/theverge/UX.md) | Scan a technology news feed · 科技资讯速览 | 粗重标题突出头条，时间流紧凑排列，头条更新不打断旧文返回。 |
| [Threads](media/threads/UX.md) | Read a reply chain · 社交回复链阅读 | 细线分隔回复，保留父帖，展开上方分支不改变当前阅读锚点。 |
| [Uber](media/uber/UX.md) | Confirm a pickup point · 上车点确认 | 黑白地址栏联动地图与入口，文字选择也能更换上车点。 |
| [Vodafone](media/vodafone/UX.md) | Check mobile plan allowances · 通信套餐余量核对 | 白底分列流量、分钟与漫游额度，各自显示单位和重置日期。 |
| [WIRED](media/wired/UX.md) | Read a long feature · 长篇专题阅读 | 黑白杂志标题配章节锚点，放大插图后回到引用段落。 |

[↑ Categories · 分类](#categories)

<a id="enterprise"></a>

## Enterprise & Consulting (3)

Tie decisions to the supporting record. Keep ownership, routing and evidence available through review.

让决策可回查原始记录，交接前后都能核对负责人和依据。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Deloitte](enterprise/deloitte/UX.md) | Find an industry specialist · 行业顾问匹配 | 深色导航逐层选择行业与地区，咨询表沿用已选服务，返回保留筛选。 |
| [McKinsey](enterprise/mckinsey/UX.md) | Inspect a research exhibit · 研究图表核验 | 轻量大标题引入报告，编号图表就近展示口径与来源，返回时保留时期。 |
| [Palantir](enterprise/palantir/UX.md) | Investigate an operations exception · 运营异常研判 | 标题直述异常，证据链接到时间线，转交后保留原案例与依据。 |

[↑ Categories · 分类](#categories)

<a id="automotive"></a>

## Automotive (7)

Keep the vehicle or event identifiable as the viewer changes angle, specification or time. Surface conflicts before replacing selections.

切换视角、配置和时间时保留车辆或赛事身份，替换前先解释冲突。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [BMW](automotive/bmw/UX.md) | Compare vehicle trims · 车型配置级别对比 | 浅色目录固定两款配置，切换只看差异不重置动力选择。 |
| [BMW M](automotive/bmw-m/UX.md) | Explore a circuit lap · 赛道圈速分析 | 深色赛道图与分段时间联动，选择区段同步定位视频。 |
| [Bugatti](automotive/bugatti/UX.md) | Inspect craftsmanship details · 工艺细节鉴赏 | 黑底大图配编号索引，放大工艺细节后回到原角度和标记。 |
| [Ferrari](automotive/ferrari/UX.md) | Browse racing heritage · 赛事历史浏览 | 深色影像与浅色史料交替，按赛季定位，无需播放也能读到赛事记录。 |
| [Lamborghini](automotive/lamborghini/UX.md) | Preview exterior finishes · 车身涂装预览 | 暗色展台切换涂装时固定光照与视角，色板旁保留名称。 |
| [Renault](automotive/renault/UX.md) | Build a compatible option set · 选装组合配置 | 黄色标记已选套件，冲突先预览替换范围，取消后保留原组合。 |
| [Tesla](automotive/tesla/UX.md) | Resume a vehicle configuration · 车辆配置续选 | 全屏展台固定简短摘要，回到首步修改后保留兼容的后续选择。 |

[↑ Categories · 分类](#categories)

<a id="retro"></a>

## Retro Web (2)

Keep the period styling but make every destination available through labels, keyboard navigation and a fallback for missing media.

保留年代感，用文字、键盘和媒体失效时的替代入口保证可访问。

| UX.md | Task · 任务 | Design decision · 设计取舍 |
| --- | --- | --- |
| [Dell (1996)](retro/dell-1996/UX.md) | Navigate an archival catalogue · 复古产品目录导航 | 复古色带配文本目录，关闭图片仍可按型号查找和键盘访问。 |
| [Nintendo.com (2001)](retro/nintendo-2001/UX.md) | Browse a retro media library · 复古媒体库浏览 | 金属面板配琥珀色选中态和文字标识，减少动效时仍能用键盘切换。 |

[↑ Categories · 分类](#categories)
