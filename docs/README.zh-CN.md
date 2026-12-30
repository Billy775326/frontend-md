<a id="frontend-md"></a>
![frontend-md · DESIGN.md + UX.md](wiki/masthead.svg)

<p align="center"><a href="../README.md">English</a> · <a href="https://github.com/Billy775326/frontend-md/wiki/Home-zh-CN">Wiki</a> · <a href="#按业务任务选型">分类</a> · <a href="https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip">下载</a> · <a href="#如何接入">接入项目</a></p>

**frontend-md** 是面向 AI 辅助开发的前端设计与交互知识库。这里收录 **12 个分类、163 个案例**。每组对照使用相同任务和模拟数据，展示 `DESIGN.md` 和 `DESIGN.md + UX.md` 在同一步操作后的效果。

[按任务选交互模式](../patterns/README.md) · [侧栏开关该放在哪里？](../patterns/navigation/sidebar.md) · [工作区导航示例](https://github.com/Billy775326/frontend-md/wiki/Workspace-navigation)

## 哪个批次还没跑完？

在 [IBM 案例](https://github.com/Billy775326/frontend-md/wiki/Example-ibm)里点开 **Search visibility**。两版都显示任务 #2 正在运行，已完成 4 / 12。第二版直接显示还剩 8 题，列出一道样题，并支持按模型筛选。

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![任务 2 正在运行，已完成 4 题，共 12 题](gallery/ibm-design.png)](gallery/ibm-design.png) | [![同一任务显示剩余 8 题和一道样题](gallery/ibm-design-ux.png)](gallery/ibm-design-ux.png) |

[在 Wiki 原位看图](https://github.com/Billy775326/frontend-md/wiki/Example-ibm#user-content-example-ibm) · [阅读设计取舍](../ux/media/ibm/UX.md) · [离线试用](#体验和验证)

## 体验和验证

[下载并解压项目](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip)，用浏览器打开下面任一文件。无需构建、启动服务或登录。刷新页面会重置示例数据。

**交互图库**　`examples/gallery/index.html`<br>
搜索并打开 **IBM**，切到 **DESIGN.md + UX.md**，点击 **Show remaining questions**。运行中的任务应显示 **8 left**。

**企业流程**　`enterprise/index.html`<br>
切换到中文，找到“批量休假审批”。保留 Noah，勾选 Ivy，对照两版。第二版点击“仅保留待审批”后，应只选中 Noah。

**工作区导航**　`examples/navigation/index.html`<br>
搜索 Atlas，填写备注后收起侧栏。缩窄窗口，打开再关闭菜单，恢复桌面宽度。核对筛选、草稿和折叠状态。重新加载只保留桌面显示偏好。

**失败恢复**　`examples/queue/index.html`<br>
在中文界面搜索“移动端”，勾选“模拟下一次保存失败”。重命名已完成的任务 #3，失败后重试，核对名称和编号。

[快速入门](https://github.com/Billy775326/frontend-md/wiki/Getting-Started-zh-CN) · [按参考项目查找](https://github.com/Billy775326/frontend-md/wiki/Gallery-Index) · [按 16 个交互问题查找](https://github.com/Billy775326/frontend-md/wiki/UX-Questions)

## 按业务任务选型

[视觉参考目录](catalog.zh-CN.md)收录 11 类、134 套方案。[企业应用与管理后台](../enterprise/README.zh-CN.md)另有 29 个以开源项目为参考的业务流程。先看用户要做的判断，再选合适的设计语言。

| 分类 | 数量 | 业务场景示例 |
| --- | ---: | --- |
| [AI 与大模型平台](catalog.zh-CN.md#ai) | 23 | [Perplexity](../profiles/ai/perplexity.md) · 回答引用核验 |
| [开发工具与 IDE](catalog.zh-CN.md#developer-tools) | 18 | [Raycast](../profiles/developer-tools/raycast.md) · 键盘命令启动 |
| [后端、数据库与运维](catalog.zh-CN.md#infrastructure) | 18 | [Supabase](../profiles/infrastructure/supabase.md) · 数据库单行编辑 |
| [生产力与 SaaS](catalog.zh-CN.md#productivity) | 16 | [Slack](../profiles/productivity/slack.md) · 频道内回复讨论串 |
| [设计与创意工具](catalog.zh-CN.md#creative) | 8 | [Figma](../profiles/creative/figma.md) · 设计稿批注审阅 |
| [金融与加密货币](catalog.zh-CN.md#finance) | 13 | [Stripe](../profiles/finance/stripe.md) · 事件投递排查 |
| [电商与零售](catalog.zh-CN.md#commerce) | 7 | [Airbnb](../profiles/commerce/airbnb.md) · 住宿候选比较 |
| [媒体与消费科技](catalog.zh-CN.md#media) | 19 | [IBM](../profiles/media/ibm.md) · 跨行比较监测批次 |
| [企业与咨询](catalog.zh-CN.md#enterprise) | 3 | [McKinsey](../profiles/enterprise/mckinsey.md) · 研究图表核验 |
| [汽车](catalog.zh-CN.md#automotive) | 7 | [BMW](../profiles/automotive/bmw.md) · 车型配置级别对比 |
| [复古网页](catalog.zh-CN.md#retro) | 2 | [Dell (1996)](../profiles/retro/dell-1996.md) · 复古产品目录导航 |
| [企业应用与管理后台](../enterprise/README.zh-CN.md) | 29 | [OrangeHRM](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN#user-content-example-days) · 批量休假审批 |

<a id="企业应用与管理员端"></a>

### 企业应用与管理后台

在离线示例中按岗位、参考项目和设计语言筛选。同样是拣货员，[分配批次](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN#user-content-example-wms)和[扫码核对](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN#user-content-example-scan)时关注的信息也不同。权限管理可以看管理员怎样[区分直接与继承角色](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN#user-content-example-admin)。每个案例的 [WORKFLOW.md](../enterprise/days/WORKFLOW.md) 都记录了参考项目版本、文件和行号。[查看全部企业案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN)。

### 同一批数据，两种任务

跨行比较时，[表格](../profiles/media/ibm.md)让完成数上下对齐。连续审阅时，[常驻详情](../profiles/productivity/linear.app.md)让计划随选中项更新。两种布局都能点任务名进入详情，重命名和移至回收站也放在详情中。

<details>
<summary>展开查看两种监测布局</summary>

| 比较批次 | 连续审阅计划 |
| --- | --- |
| [![筛选列表中对齐的完成数](previews/compare-zh.png)](previews/compare-zh.png) | [![选中任务 3，右侧显示计划](previews/review-zh.png)](previews/review-zh.png) |

[查看手机布局](https://github.com/Billy775326/frontend-md/wiki/UI-zh-CN) · [体验保存失败与恢复](https://github.com/Billy775326/frontend-md/wiki/UX-zh-CN)

</details>

## 如何接入

1. **保留视觉特色。** 阅读项目的 DESIGN.md 和相邻页面，用[六个设计问题](FRONTEND.zh-CN.md)找出用户依靠哪些线索判断当前位置和任务状态。
2. **选择合适的交互。** 从[通用规范](UX.zh-CN.md)和一份[任务 UX.md](../ux/README.md)开始。频繁[更新状态](../ux/productivity/monday/UX.md)可以直接在单元格里操作，[采购审批](../ux/productivity/sap/UX.md)则需要先核对金额和例外。
3. **写出验收条件。** 参考[已填写的示例](ui.md)，完成[流程工作表](../templates/ui.md)，按需合并[编程助手协作规则](../templates/AGENTS.md)。确定操作位置后，用[增删查改附录](UX.zh-CN.md#crud)检查遗漏。

两版都要[逐个检查控件](FRONTEND.zh-CN.md#逐个检查控件)。DESIGN.md 写明所有适用状态的视觉表现，UX.md 写明行为和状态转换。桌面端和移动端都要实际操作，覆盖展开、关闭和异常恢复。

### 把设计选择写成验收用例

可以把下面的任务交给编程助手。

> 阅读项目的 DESIGN.md、UX.md 和业务流程说明。参考 [Slack 案例](https://github.com/Billy775326/frontend-md/wiki/Example-slack)，在 Launch plan 中写一条未发送的回复，切到 Sprint notes，再切回来。复用项目现有组件实现这段流程。核对两条讨论各自保留草稿，切换时关闭频道分享预览。再用键盘和窄屏分别走一遍。

这些案例是设计提案。浏览器测试可以核对操作结果。要了解用户是否理解这些变化，还需[观察用户完成任务](FRONTEND.zh-CN.md#如何验证体验假设)。

## 目录导航

| 需要解决的问题 | 从这里开始 |
| --- | --- |
| 查视觉依据和被舍弃的方案 | [方案目录](catalog.zh-CN.md) · [来源与致谢](../THIRD_PARTY_NOTICES.md) |
| 设计操作步骤、异常和返回路径 | [五套完整流程](FRONTEND.zh-CN.md#五套完整流程) · [体验设计与取舍](../ux/README.md) |
| 查看可运行的实现 | [案例图库](../examples/gallery/README.md) · [监测示例设计](../DESIGN.md) · [企业示例设计](../enterprise/DESIGN.md) |
| 维护案例库 | [项目边界](spec.md) · [Wiki 指南](wiki/README.md) · [贡献指南](../AGENTS.md) · [更新记录](../CHANGELOG.md) |

## 贡献者验证

在仓库根目录使用 Node.js 22 或更高版本和 npm。浏览器测试需要 Chromium 及其系统依赖。

```sh
npm ci
npm run check
npx playwright install chromium --only-shell
npm run test:pages -- shopify
```

单页修改只检查该页。公共组件变动时，一次传入所有受影响的 ID，例如 `npm run test:pages -- shopify nike`。同一命令复用 Chromium，各项检查隔离浏览器上下文。追加 `--capture` 后，所选检查全部通过才在当前工作区写入对应截图。完整回归 `npm test` 留到集成或发布阶段。

`npm run check` 检查交互模式链接、案例取舍重复情况、本地文档、双语目录和自动生成的企业文档。`npm test` 还覆盖[工作区导航](../tests/navigation.mjs)、[监测流程](../tests/queue.mjs)、[五套完整流程](../tests/journeys.mjs)、[任务路径](../tests/routes.mjs)、[图库](../tests/gallery.mjs)和[企业案例](../tests/enterprise.mjs)。

<details>
<summary>核对 Wiki 和上游来源</summary>

| 命令 | 前提 |
| --- | --- |
| `npm run wiki:check` | 同级目录 `../frontend-md.wiki` 存放 Wiki 仓库。详见 [Wiki 维护指南](wiki/README.md)。 |
| `npm run check:sources -- ../awesome-design-md` | 本地 [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 仓库包含 `990a5dc` 提交。按实际位置替换路径。 |
| `npm run enterprise:sources` | 需要联网读取指定版本的参考项目文件，核对文件哈希和标识符。 |

</details>

## 开源许可与致谢

原创内容采用 [MIT 许可证](../LICENSE)，版权归 Billy775326（2026）所有。感谢 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 及贡献者提供视觉参考。[第三方声明](../THIRD_PARTY_NOTICES.md)记录了上游版本、原始许可和企业项目来源。交互方案由本项目独立设计。
