# frontend-md

[134 套体验设计与取舍](../ux/README.md) · [English](../README.md) · [中文 Wiki](https://github.com/Billy775326/frontend-md/wiki/Home-zh-CN) · [快速入门](https://github.com/Billy775326/frontend-md/wiki/Getting-Started-zh-CN) · [按交互问题查找](https://github.com/Billy775326/frontend-md/wiki/UX-Questions) · [全部交互对照](https://github.com/Billy775326/frontend-md/wiki/Gallery) · [六个设计问题](FRONTEND.zh-CN.md) · [中文交互规范](UX.zh-CN.md)

**面向 AI 辅助前端开发的设计决策指南。** 从用户要完成的事出发，辨认产品应保留的视觉语言，选择交互方式，验证用户能否完成任务、发现错误并恢复。

每份 UX.md 都说明用户目标、连续操作、恢复方式和验证问题。两版使用同一批虚构数据，在同一步截图。可以先看[五套精选](FRONTEND.zh-CN.md#五套完整流程)，也可以从 [全部分类](https://github.com/Billy775326/frontend-md/wiki/Gallery#user-content-categories)选择业务场景。在 Wiki 中点任一缩略图就能原位展开两版截图，再点一次收起。设计假设仍需真实用户验证。

**编辑入口放在哪里？** [高频状态更新](../profiles/productivity/monday.md)可以直接放在单元格里。[采购审批](../profiles/productivity/sap.md)需要先核对金额和例外。监测列表要跨行对比数据，低频修改可以放到详情。同一个动作在不同任务里有不同安排。

## 企业应用与管理员端

[按角色选型](../enterprise/README.zh-CN.md) · [Wiki 交互对照](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN) · [管理员角色映射](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN#user-content-example-admin)

在[统一索引](https://github.com/Billy775326/frontend-md/wiki/Gallery-Index)按任务查找。解压后打开 `enterprise/index.html`，组合筛选参考项目、岗位、业务流程与设计语言。切换中英文时会保留草稿。可对照[批次分配](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN#user-content-example-wms)与[扫码拣货](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN#user-content-example-scan)，或试用[批量休假审批](https://github.com/Billy775326/frontend-md/wiki/Enterprise-zh-CN#user-content-example-days)。

每套均提供 DESIGN.md、UX.md 和 WORKFLOW.md。两版使用相同的模拟数据，项目仅作设计参考。输入只保留在本地内存，刷新后重置。执行 `npm run enterprise:sources` 可联网核对参考项目文件和标识符。

## 按业务任务选型

[完整目录](catalog.zh-CN.md)覆盖固定版本中的全部 134 套视觉参考。根目录 UX.md 负责通用规则。按任务挑一份[体验设计与取舍](../ux/README.md)，配对文首的 DESIGN.md，再按自己的业务调整验收条件。

同属 [AI](../ux/README.md#ai)，[Claude](../ux/ai/claude/UX.md) 在采纳前提供段落连读，[Gemini](../ux/ai/gemini/UX.md) 允许单独重试一个失败附件，[Midjourney](../ux/ai/midjourney/UX.md) 让参考图和候选图同步缩放。每套包含中文场景摘要、英文分析、设计来源、建议交互、取舍理由和验收用例。每套均提供[两版整页对照](https://github.com/Billy775326/frontend-md/wiki/Gallery)和[本地可操作示例](../examples/gallery/README.md)。两套监测布局另有完整编辑与恢复流程。

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![IBM · DESIGN.md](gallery/ibm-design.png)](gallery/ibm-design.png) | [![IBM · DESIGN.md + UX.md](gallery/ibm-design-ux.png)](gallery/ibm-design-ux.png) |

两图均为点击 **Search visibility** 后的任务 #2。第二版在详情中显示剩余题数和样题。第二版点击 **Show remaining questions** 可直接比较剩余题数，也可以按模型筛选并清空无结果的搜索。点击图片查看大图，下载后可在同一页面切换版本。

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

## 同一批数据，两种任务

| 跨行比较最近批次 | 连续审阅监测计划 |
| --- | --- |
| [![按列对齐的监测表格](table.png)](../profiles/media/ibm.md) | [![列表和常驻详情面板](split.png)](../profiles/productivity/linear.app.md) |
| [IBM 风格表格](../profiles/media/ibm.md)让完成数对齐，点任务名查看详情。 | [Linear 风格队列](../profiles/productivity/linear.app.md)保留详情区，切换选中项即可继续审阅。 |

任务名已经能打开结果，重复的“进入任务”会挤占比较空间。示例把重命名和移至回收站放在详情里。若用户的主要任务变成连续修改多条记录，应验证行内编辑是否更顺手。增删查改放在规范附录，最后检查遗漏。

## 如何接入

1. 先阅读项目的 DESIGN.md、共享组件和相邻流程。把[中文版规范](UX.zh-CN.md)复制为项目根目录的 UX.md，或将适用规则合入现有规范。保留项目已有决策。
2. 根据[流程模板](../templates/ui.md)记录用户要做的判断、设计依据、操作对象、入口位置和放弃另一种布局的原因。可参考[完整示例](ui.md)。
3. 把[协作规则](../templates/AGENTS.md)合入已有 AGENTS.md，在真实浏览器验证主要路径和异常恢复。

可直接给编程助手的任务示例

> 阅读 DESIGN.md、UX.md 和 docs/ui.md。走一遍运营人员找到异常批次、检查结果并返回原筛选列表的路径。解释哪些操作要保留在列表上及原因。复用现有组件实现，并验证键盘操作和窄屏布局。

### 把设计选择写成验收用例

假设任务列表用侧栏显示详情。修改任务 A 的标题，先不保存，直接选择任务 B。此时草稿应该怎么处理？

- 如果侧栏保留草稿，打开 B 时应显示 B 自己的标题。回到 A，检查刚才的修改是否还在。
- 如果放弃修改前需要确认，取消切换后，检查列表是否仍选中 A，标题能否继续编辑。

实现前把选定的行为填进工作表。再用键盘走一遍，核对焦点落在哪个任务上。

## 体验和验证

下载并解压仓库，用浏览器打开 [examples/gallery/index.html](../examples/gallery/index.html)，可以搜索和操作全部 134 套示例。要体验完整的监测流程，打开 [examples/queue/index.html](../examples/queue/index.html)。无需构建或启动服务。可切换中英文和布局，搜索“移动端”，查看任务、模拟保存失败、移至回收站并恢复。刷新后重置全部示例数据。

贡献者使用 Node.js 22 或更高版本和 npm，在仓库根目录执行以下命令。浏览器测试需要 Playwright Chromium 及其系统依赖。

```sh
npm ci
npx playwright install chromium --only-shell
npm test
```

维护 Wiki 时，请将 Wiki 仓库放在同级目录 `../frontend-md.wiki`，运行 `npm run wiki:check` 比对生成页面和本地 Wiki。详见 [Wiki 编写指南](wiki/README.md)。

运行 `npm run check` 检查本地链接、双语目录和方案结构。[图库检查](../tests/gallery.mjs)对照全部 134 套的两种版本。[任务路径](../tests/routes.mjs)与[独立流程](../tests/journeys.mjs)在额外宽度下验证连续操作、状态保持与恢复。[监测测试](../tests/queue.mjs)另行覆盖完整管理示例。服务端保障和真实偏好需要另行验证。

核对上游时，把示例路径替换为包含 `990a5dc` 提交的 [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 本地 Git 仓库。检查只读取 Git 对象，保留两边工作区。

```sh
npm run check:sources -- ../awesome-design-md
```

## 目录导航

| 路径 | 用途 |
| --- | --- |
| [FRONTEND.md](FRONTEND.zh-CN.md) | 从设计依据到验收的六个问题 |
| [UX.md](UX.zh-CN.md) | 可独立使用的交互规则 |
| [profiles/](catalog.zh-CN.md) | 按 11 类检索具体业务场景 |
| [templates/](../templates) | 业务流程与编程助手接入模板 |
| [examples/](../examples/queue) 和 [tests/](../tests) | 134 套交互图库、监测示例及验证 |
| [DESIGN.md](../DESIGN.md) 和 [docs/](spec.md) | 示例视觉规范与项目边界 |

[贡献指南](../AGENTS.md) · [更新记录](../CHANGELOG.md)

## 开源许可与致谢

原创内容采用 [MIT 许可证](../LICENSE)，版权归 Billy775326（2026）所有。感谢 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) 及贡献者提供视觉参考。[第三方声明](../THIRD_PARTY_NOTICES.md)保留了上游版本、原始版权与 MIT 许可全文。交互方案由本项目独立设计，与涉及的品牌无隶属关系。
