# 按业务任务选择交互方案

[项目首页](README.zh-CN.md) · [English catalog](../profiles/README.md) · [体验设计与取舍](../ux/README.md) · [Wiki 对照图](https://github.com/Billy775326/frontend-md/wiki/Gallery)

从 **11 类、134 套视觉参考**中找出最接近的任务。点击名称查看同一步操作的两版效果、舍弃另一种布局的原因和验收条件。打开案例中的 **UX.md** 可查看连续操作，**Layout** 和 **Components** 指向原始设计依据。

审批、库存和权限管理可[按岗位选企业案例](../enterprise/README.zh-CN.md)。选定后[离线试用](../examples/gallery/README.md)，用[流程工作表](../templates/ui.md)记录自己项目的约束。

<a id="categories"></a>

**分类**

[AI](#ai) · [开发工具](#developer-tools) · [基础设施](#infrastructure) · [生产力](#productivity) · [设计](#creative) · [金融](#finance) · [电商](#commerce) · [媒体](#media) · [企业咨询](#enterprise) · [汽车](#automotive) · [复古网页](#retro)

<a id="ai"></a>

## AI 与大模型平台（23）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Anthropic](../profiles/ai/anthropic.md) | 研究简报审阅 | 象牙色长文靠粗体引句定位结论，引用跳转后回到原句，避免卡片切断论证。 |
| [Character.AI](../profiles/ai/character.md) | 角色试聊 | 浅灰底突出试聊内容，保存时再引导登录，关闭后保留所选角色和对话。 |
| [Claude](../profiles/ai/claude.md) | 长文协作修改 | 暖白正文保留阅读节奏，选中段落再比较修改，珊瑚色只强调采纳。 |
| [Cohere](../profiles/ai/cohere.md) | 检索实验对比 | 深绿分区标明数据集，表格按同一尺度对齐分数，切换数据集后清除失效对比。 |
| [DeepSeek](../profiles/ai/deepseek.md) | 首次提问 | 浅蓝背景突出单一输入框，中文选词不触发发送，失败保留问题。 |
| [ElevenLabs](../profiles/ai/elevenlabs.md) | 声音试听选型 | 浅色波形卡承载播放和进度，切换音色时沿用同一试读句，避免多段声音重叠。 |
| [Gemini](../profiles/ai/gemini.md) | 带附件提问 | 悬浮输入区就近显示附件进度，单个上传失败时保留其余文件和问题。 |
| [Hugging Face](../profiles/ai/huggingface.md) | 模型仓库选型 | 等宽仓库名连同所有者和版本展示，复制时保留完整标识，防止同名误选。 |
| [Jobright](../profiles/ai/jobright.md) | 职位匹配初筛 | 薄荷色分组区分待看和已看，职位旁列出匹配依据，撤销忽略后回原位。 |
| [LangChain](../profiles/ai/langchain.md) | 智能体执行追踪 | 深色节点图联动时间线，按调用标识定位重复步骤，保留父级上下文。 |
| [Midjourney](../profiles/ai/midjourney.md) | 生成图变体评选 | 浅色工作区固定参考图并同步缩放，选图时收起高对比品牌装饰。 |
| [Minimax](../profiles/ai/minimax.md) | 多模态模型选型 | 渐变卡区分输出类型，进入同类后按时长和格式对齐比较，解释不兼容项。 |
| [Mistral AI](../profiles/ai/mistral.ai.md) | 模型部署路径选择 | 日落色负责引入，浅色区说明托管和自部署前提，切换路径时更新准备清单。 |
| [Ollama](../profiles/ai/ollama.md) | 本地安装验证 | 极简安装页将平台选择、复制命令和验证输出连在一起，区分已复制与已安装。 |
| [OpenAI](../profiles/ai/openai.md) | 研究发布归档 | 大图突出重点发布，其余按日期归档，从文章返回时恢复年份与筛选。 |
| [OpenCode AI](../profiles/ai/opencode.ai.md) | 终端命令查阅 | 等宽手册按参数对齐，展开终端示例后只复制命令，排除提示符和输出。 |
| [Perplexity](../profiles/ai/perplexity.md) | 回答引用核验 | 细分隔线让正文优先，逐条主张绑定来源，收起证据后聚焦原引用。 |
| [Replicate](../profiles/ai/replicate.md) | 推理结果复现 | 代码框绑定图片生成时的参数快照，更改种子后仍能复现旧结果。 |
| [Runway](../profiles/ai/runwayml.md) | 视频片段裁切 | 暗色画面下方放入出点与时间码，键盘可精调，回放限定在选段内。 |
| [Together AI](../profiles/ai/together.ai.md) | 推理资源估算 | 深色区介绍能力，浅色区并排显示负载假设和估算值，保留基线与单位。 |
| [v0](../profiles/ai/v0.md) | 生成页面迭代 | 白色分栏并列需求和预览，生成失败保留已完成版本，恢复旧稿无需覆盖新稿。 |
| [VoltAgent](../profiles/ai/voltagent.md) | 智能体事件排查 | 深色日志用亮绿定位当前事件，查看旧失败时暂停跟随并提示新增数量。 |
| [xAI](../profiles/ai/x.ai.md) | 模型版本变更阅读 | 深色页面用描边选项切换版本，兼容性说明紧跟变化项，便于核对迁移影响。 |

[↑ 分类](#categories)

<a id="developer-tools"></a>

## 开发工具与 IDE（18）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Bitbucket](../profiles/developer-tools/bitbucket.md) | 合并前审核 | 蓝色主操作绑定具体修订，差异区始终显示目标分支，新提交使旧确认失效。 |
| [Cursor](../profiles/developer-tools/cursor.md) | 代码补丁审查 | 暖白背景弱化未改行，按差异块采纳或拒绝，避免整文件替换。 |
| [Expo](../profiles/developer-tools/expo.md) | 测试构建分发 | 白底按平台分组，扫码和链接共用当前版本与渠道，切换后同步更新。 |
| [GitHub](../profiles/developer-tools/github.md) | 问题讨论追踪 | 细线组织讨论时间轴，直达已折叠回复时展开上下文，避免多层滚动。 |
| [GitLab](../profiles/developer-tools/gitlab.md) | 流水线失败定位 | 方形阶段块串联依赖，失败项旁预览重试范围，避免误跑整个流水线。 |
| [Jenkins](../profiles/developer-tools/jenkins.md) | 构建日志诊断 | 目录按阶段跳转错误行，日志继续追加时保留原阅读位置。 |
| [Lovable](../profiles/developer-tools/lovable.md) | 需求转原型 | 暖色画布先收集简短想法，生成前确认提纲，试用样例后可找回自己的输入。 |
| [Nuxt](../profiles/developer-tools/nuxt.md) | 框架模块选择 | 暗色模块目录先显示兼容性，改变框架版本后解释不可用项并更新安装命令。 |
| [Raycast](../profiles/developer-tools/raycast.md) | 键盘命令启动 | 深色命令面板聚焦搜索，键盘选择与执行对象一致，危险命令单独确认。 |
| [Replit](../profiles/developer-tools/replit.md) | 在线工作区创建 | 橙色入口从模板创建工作区，区分环境就绪和首次运行，失败复用原环境。 |
| [Retool](../profiles/developer-tools/retool.md) | 仪表盘数据绑定 | 深浅面板并排展示字段与表格预览，映射时标出受影响列。 |
| [Storybook](../profiles/developer-tools/storybook.md) | 组件状态审阅 | 浅色目录与独立画布并排，分享链接保留组件变体和视口。 |
| [Superhuman](../profiles/developer-tools/superhuman.md) | 收件箱快速处理 | 浅色阅读面保留当前邮件，快捷归档后即使列表为空也能撤销。 |
| [Svelte](../profiles/developer-tools/svelte.md) | 交互式编程教程 | 衬线正文穿插可运行示例，每道练习单独重置，保留其他试验。 |
| [Tailwind CSS](../profiles/developer-tools/tailwindcss.md) | 响应式样式调试 | 网格对照等宽类名，拖动宽度时同步标出断点和生效规则。 |
| [Vercel](../profiles/developer-tools/vercel.md) | 预览环境比对 | 黑白层级突出环境与提交，预览和上线分离，切换版本后先核对目标。 |
| [Vite](../profiles/developer-tools/vite.md) | 构建耗时分析 | 暗色分格按统一刻度展示耗时，键盘选中分段后核对插件与明细。 |
| [Warp](../profiles/developer-tools/warp.md) | 历史命令复用 | 暖灰终端按命令分块，历史记录先填入编辑区，检查当前路径后再运行。 |

[↑ 分类](#categories)

<a id="infrastructure"></a>

## 后端、数据库与运维（18）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Algolia](../profiles/infrastructure/algolia.md) | 搜索相关性调优 | 深色区固定查询，浅色双列对照排名，调权时保留原基线。 |
| [CircleCI](../profiles/infrastructure/circleci.md) | 偶发测试失败分析 | 浅灰区排列历次结果，深蓝区看日志，重试通过保留失败记录。 |
| [ClickHouse](../profiles/infrastructure/clickhouse.md) | 查询性能排查 | 亮黄突出当前指标，按扫描量排序后仍用查询标识关联详情。 |
| [Composio](../profiles/infrastructure/composio.md) | 外部工具接入 | 深色面板先列目标账号与权限，蓝色连接操作取消后保持未连接。 |
| [Databricks](../profiles/infrastructure/databricks.md) | 数据血缘追溯 | 暖灰分区固定数据集，等宽路径逐层追溯，返回时保留版本。 |
| [Docker](../profiles/infrastructure/docker.md) | 容器镜像选择 | 深色命令区联动平台和标签，切换架构后核对复制的摘要。 |
| [HashiCorp](../profiles/infrastructure/hashicorp.md) | 基础设施变更审核 | 产品色标识工具，文字区分增减，筛选删除项仍能看到整体变更量。 |
| [Mixpanel](../profiles/infrastructure/mixpanel.md) | 漏斗流失分析 | 浅色刻度对齐漏斗步骤，切换人群后同步核对分母与时间窗。 |
| [MongoDB](../profiles/infrastructure/mongodb.md) | 嵌套文档浏览 | 浅色树形区显示字段类型，复制嵌套路径保留数组下标。 |
| [Netlify](../profiles/infrastructure/netlify.md) | 站点预览验收 | 白色预览区固定构建版本，出现新构建也不替换正在验收的页面。 |
| [Oracle](../profiles/infrastructure/oracle.md) | 采购单据核对 | 暖灰分层并排核对订单、收货与发票，展开差异仍保留原值。 |
| [PlanetScale](../profiles/infrastructure/planetscale.md) | 数据库分支差异检查 | 等宽差异区固定源和目标，交换分支后对应列的增减方向翻转。 |
| [PostHog](../profiles/infrastructure/posthog.md) | 会话回放定位 | 暖色边栏承载事件说明，定位错误后从原时间继续回放。 |
| [Prisma](../profiles/infrastructure/prisma.md) | 数据模型关系查看 | 白色卡片只展开相邻关系，自引用可逐级返回，避免无限展开。 |
| [Sanity](../profiles/infrastructure/sanity.md) | 内容发布前预览 | 深色面板标注预览修订，迟到响应不得覆盖新内容。 |
| [Sentry](../profiles/infrastructure/sentry.md) | 重复异常分诊 | 紫色背景突出当前异常组，事件数和影响人数分列，排序保留堆栈归属。 |
| [Snowflake](../profiles/infrastructure/snowflake.md) | 计算用量核对 | 冷灰分区按时间对齐用量，跨日峰值展开时标明日期和时区。 |
| [Supabase](../profiles/infrastructure/supabase.md) | 数据库单行编辑 | 绿色保存只作用于当前主键，表格重新排序不改变编辑对象。 |

[↑ 分类](#categories)

<a id="productivity"></a>

## 生产力与 SaaS（16）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Arc](../profiles/productivity/arc.md) | 产品迁移公告 | 署名信配时间轴，迁移入口紧邻生效日期，窄屏可直接定位。 |
| [Basecamp](../profiles/productivity/basecamp.md) | 项目进度汇报 | 彩纸式分组按日期归档，黄色标记待答问题，补答旧问题不影响本期。 |
| [Cal.com](../profiles/productivity/cal.md) | 会议时段预约 | 白底时段旁显示时区，跨日切换后确认页保留同一时刻。 |
| [Gamma](../profiles/productivity/gamma.md) | 演示内容编排 | 渐变章节配大纲和预览，键盘整体移动章节时保留子页顺序。 |
| [GitBook](../profiles/productivity/gitbook.md) | 版本化文档查阅 | 白色阅读区固定版本，旧版缺少章节时说明并返回最近父级。 |
| [Intercom](../profiles/productivity/intercom.md) | 客服会话转接 | 暖白对话区旁预览接收方与转交摘要，取消时分别保留内外草稿。 |
| [Linear](../profiles/productivity/linear.app.md) | 连续审阅监测计划 | 深灰列表配常驻详情，连续审阅时切换选中项，过滤后同步更新计划。 |
| [Loom](../profiles/productivity/loom.md) | 录屏时间点评论 | 蓝色操作贴近视频，评论绑定起草时刻，拖动进度后时间锚点不漂移。 |
| [Mintlify](../profiles/productivity/mintlify.md) | 接口文档试用 | 密集文档并列参数与示例，切换语言时保留已填参数。 |
| [monday.com](../profiles/productivity/monday.md) | 工作状态快速更新 | 多色状态格直接切换并显示文字，保存失败只还原对应行。 |
| [Notion](../profiles/productivity/notion.md) | 共享文档大纲整理 | 文档块聚焦后显示操作，移动时预览层级，撤销保留整棵子树。 |
| [Resend](../profiles/productivity/resend.md) | 邮件投递追踪 | 深色事件流按邮件标识归组，重发前仅列失败收件人。 |
| [SAP](../profiles/productivity/sap.md) | 采购审批 | 灰白审批区集中申请人、金额和例外，超出权限时解释限制。 |
| [Slack](../profiles/productivity/slack.md) | 频道内回复讨论串 | 深紫区标明频道，回复框紧贴原消息，切换讨论串分别保留草稿，转发到频道需明确选择。 |
| [Todoist](../profiles/productivity/todoist.md) | 快速记录待办 | 暖白底单一红色入口优先记录标题，移除识别出的日期不破坏原文。 |
| [Zapier](../profiles/productivity/zapier.md) | 自动化步骤验证 | 暖色步骤区展示输入、映射与结果，上游修改后标出待重测的下游步骤。 |

[↑ 分类](#categories)

<a id="creative"></a>

## 设计与创意工具（8）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Airtable](../profiles/creative/airtable.md) | 记录视图切换 | 色块区分视图，表格和画廊共享记录，切换后保留修改与选中项。 |
| [Clay](../profiles/creative/clay.md) | 数据补全预览 | 彩色卡标记来源，原值与候选并排，只拒绝冲突字段。 |
| [Dribbble](../profiles/creative/dribbble.md) | 设计作品初选 | 白底画廊保留收藏入口，查看作者后回到原作品与选择。 |
| [Figma](../profiles/creative/figma.md) | 设计稿批注审阅 | 黑白框架突出彩色画布，批注绑定元素，缩放后仍能定位。 |
| [Framer](../profiles/creative/framer.md) | 页面断点预览 | 黑色画板外放宽度控制，可直接输入非预设宽度并核对标尺。 |
| [Miro](../profiles/creative/miro.md) | 白板投票主持 | 亮黄会话栏显示余票，投票绑定白板对象，移动后票数不变。 |
| [Sketch](../profiles/creative/sketch.md) | 组件覆盖值比较 | 灰底等比例并排展示母版与实例，单独重置文案时保留间距与图标。 |
| [Webflow](../profiles/creative/webflow.md) | 站点发布检查 | 深色边栏列出阻塞项，点击定位白色预览中的元素，修复后保留其他问题。 |

[↑ 分类](#categories)

<a id="finance"></a>

## 金融与加密货币（13）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Binance](../profiles/finance/binance.md) | 行情自选观察 | 黑底用黄色定位关注项，数据延迟显示时间，更新不打乱当前行。 |
| [Chase](../profiles/finance/chase.md) | 账户方案比较 | 蓝色用于浏览，绿色申请入口跟随选择，提交前显示对应条件。 |
| [Coinbase](../profiles/finance/coinbase.md) | 资产变动核对 | 白底按资产分组，待处理与已完成分开，凭据随同一标识更新。 |
| [Kraken](../profiles/finance/kraken.md) | 阈值提醒设置 | 紫色突出当前条件，保存前用完整语句复核方向和阈值。 |
| [Mastercard](../profiles/finance/mastercard.md) | 卡片权益查询 | 暖色分区突出权益，地区与卡种联动，适用条件和期限就近展示。 |
| [Mercury](../profiles/finance/mercury.md) | 待处理发票审核 | 浅色区并排发票和识别结果，字段定位原文，更正时保留原件。 |
| [NerdWallet](../profiles/finance/nerdwallet.md) | 费用方案比较 | 薄荷色分区共享假设，调整周期后统一重算并展示明细。 |
| [PayPal](../profiles/finance/paypal.md) | 收款请求核对 | 大号金额紧邻币种和请求方，同额请求在窄屏也能区分。 |
| [Ramp](../profiles/finance/ramp.md) | 缺失凭据补交 | 亮色入口跟随当前费用，上传进度按记录显示，失败单独重试。 |
| [Revolut](../profiles/finance/revolut.md) | 多账户余额切换 | 彩色账户选择器配名称和币种，快速切换时余额与流水保持同一归属。 |
| [Square](../profiles/finance/squareup.md) | 明细收据生成 | 衬线店名与明细分层，预览后选择打印或电子送达，数量修改同步更新。 |
| [Stripe](../profiles/finance/stripe.md) | 事件投递排查 | 靛色重试入口绑定具体端点，成功目标不重复投递。 |
| [Wise](../profiles/finance/wise.md) | 转账报价复核 | 粗体并列两端金额，过期保留输入，更新费用后重新核对。 |

[↑ 分类](#categories)

<a id="commerce"></a>

## 电商与零售（7）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Airbnb](../profiles/commerce/airbnb.md) | 住宿候选比较 | 圆角房源卡联动地图，返回时保留日期、人数和总价。 |
| [Meta](../profiles/commerce/meta.md) | 硬件兼容性比较 | 产品大图下对齐兼容规格，切换代际后解释配件适用性。 |
| [mydealz](../profiles/commerce/mydealz.md) | 优惠有效性核对 | 白色信息卡分开展示热度和有效性，过期保留评价并移除兑换入口。 |
| [Nike](../profiles/commerce/nike.md) | 鞋款尺码筛选 | 中性商品区联动尺码和配色，组合缺货时阻止误加购。 |
| [Saint Laurent](../profiles/commerce/ysl.md) | 服装细节查看 | 方正留白让服装图优先，放大控件避开细节，关闭后保留尺码配色。 |
| [Shopify](../profiles/commerce/shopify.md) | 店铺主题试装 | 深色画廊选主题，浅色预览验证真实商品长度，试装不改变线上主题。 |
| [Starbucks](../profiles/commerce/starbucks.md) | 自取饮品定制 | 暖白分组定制饮品，绿色摘要保留门店与规格，切店只提示失效选项。 |

[↑ 分类](#categories)

<a id="media"></a>

## 媒体与消费科技（19）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [1win](../profiles/media/1win.md) | 实时赛程跟踪 | 深色密集赛程用文字配状态色，比分刷新后固定当前赛事与焦点。 |
| [Al Jazeera](../profiles/media/aljazeera.md) | 突发事件跟进 | 橙色栏目条标出直播更新，阅读旧消息时先提示条数，主动加载后再插入。 |
| [Apple](../profiles/media/apple.md) | 产品配置选择 | 交替明暗展台保留悬浮配置摘要，对比时优先显示差异规格。 |
| [DJI](../profiles/media/dji.md) | 摄影设备选型 | 方形样片紧邻拍摄参数，切换场景后设备与镜头同步变化。 |
| [Ghost](../profiles/media/ghost.md) | 邮件简报审稿 | 正文与发送区分离，测试投递和全量发送显示不同受众与状态。 |
| [HP](../profiles/media/hp.md) | 设备支持查询 | 蓝色查询入口先确认设备和系统，切换型号时清除旧下载项。 |
| [IBM](../profiles/media/ibm.md) | 跨行比较监测批次 | 平面表格对齐批次与时间，任务名进入详情，避免重复入口挤占数据列。 |
| [NVIDIA](../profiles/media/nvidia.md) | 性能基准对比 | 黑色标题下用白底对齐性能条，测试条件不同先标差异再比较。 |
| [Oura](../profiles/media/oura.md) | 每日趋势回顾 | 大地色摘要联动日期，缺测保留断点并说明原因。 |
| [Pinterest](../profiles/media/pinterest.md) | 灵感素材收藏 | 瀑布流保留可聚焦收藏入口，预览返回按图片标识恢复位置。 |
| [PlayStation](../profiles/media/playstation.md) | 游戏版本内容核对 | 明暗章节间集中对齐平台和版本内容，切换平台解释不可用附加项。 |
| [SpaceX](../profiles/media/spacex.md) | 任务时间线跟踪 | 黑色影像下保留独立时间线，暂停视频后仍可查看延期状态和时区。 |
| [Spotify](../profiles/media/spotify.md) | 播放队列排序 | 深色队列固定当前播放栏，调整下一首不打断播放进度。 |
| [Suno](../profiles/media/suno.md) | 生成歌曲多版本试听 | 深色试听区按提示词归组，切换短版本时校正进度并停止旧音频。 |
| [The Verge](../profiles/media/theverge.md) | 科技资讯速览 | 粗重标题突出头条，时间流紧凑排列，头条更新不打断旧文返回。 |
| [Threads](../profiles/media/threads.md) | 社交回复链阅读 | 细线分隔回复，保留父帖，展开上方分支不改变当前阅读锚点。 |
| [Uber](../profiles/media/uber.md) | 上车点确认 | 黑白地址栏联动地图与入口，文字选择也能更换上车点。 |
| [Vodafone](../profiles/media/vodafone.md) | 通信套餐余量核对 | 白底分列流量、分钟与漫游额度，各自显示单位和重置日期。 |
| [WIRED](../profiles/media/wired.md) | 长篇专题阅读 | 黑白杂志标题配章节锚点，放大插图后回到引用段落。 |

[↑ 分类](#categories)

<a id="enterprise"></a>

## 企业与咨询（3）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Deloitte](../profiles/enterprise/deloitte.md) | 行业顾问匹配 | 深色导航逐层选择行业与地区，咨询表沿用已选服务，返回保留筛选。 |
| [McKinsey](../profiles/enterprise/mckinsey.md) | 研究图表核验 | 轻量大标题引入报告，编号图表就近展示口径与来源，返回时保留时期。 |
| [Palantir](../profiles/enterprise/palantir.md) | 运营异常研判 | 标题直述异常，证据链接到时间线，转交后保留原案例与依据。 |

[↑ 分类](#categories)

<a id="automotive"></a>

## 汽车（7）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [BMW](../profiles/automotive/bmw.md) | 车型配置级别对比 | 浅色目录固定两款配置，切换只看差异不重置动力选择。 |
| [BMW M](../profiles/automotive/bmw-m.md) | 赛道圈速分析 | 深色赛道图与分段时间联动，选择区段同步定位视频。 |
| [Bugatti](../profiles/automotive/bugatti.md) | 工艺细节鉴赏 | 黑底大图配编号索引，放大工艺细节后回到原角度和标记。 |
| [Ferrari](../profiles/automotive/ferrari.md) | 赛事历史浏览 | 深色影像与浅色史料交替，按赛季定位，无需播放也能读到赛事记录。 |
| [Lamborghini](../profiles/automotive/lamborghini.md) | 车身涂装预览 | 暗色展台切换涂装时固定光照与视角，色板旁保留名称。 |
| [Renault](../profiles/automotive/renault.md) | 选装组合配置 | 黄色标记已选套件，冲突先预览替换范围，取消后保留原组合。 |
| [Tesla](../profiles/automotive/tesla.md) | 车辆配置续选 | 全屏展台固定简短摘要，回到首步修改后保留兼容的后续选择。 |

[↑ 分类](#categories)

<a id="retro"></a>

## 复古网页（2）

| 参考 | 业务场景 | 视觉与交互取舍 |
| --- | --- | --- |
| [Dell (1996)](../profiles/retro/dell-1996.md) | 复古产品目录导航 | 复古色带配文本目录，关闭图片仍可按型号查找和键盘访问。 |
| [Nintendo.com (2001)](../profiles/retro/nintendo-2001.md) | 复古媒体库浏览 | 金属面板配琥珀色选中态和文字标识，减少动效时仍能用键盘切换。 |

[↑ 分类](#categories)
