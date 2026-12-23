# xAI · Read model release notes

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/x.ai/DESIGN.md)

**模型版本变更阅读** — 深色页面用描边选项切换版本，兼容性说明紧跟变化项，便于核对迁移影响。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L189) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L247)

[UX.md · 体验设计与取舍](../../ux/ai/x.ai/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L372)

A client maintainer needs to know whether a string parser can survive an API upgrade.

**给参与者的任务**　现有客户端只接受字符串。能否原样升级？请用返回内容解释判断。

**试走路径**　在旧版试跑字符串客户端，切换新版核对结构化返回，再切回旧版。

Both images follow **v2.1**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L212)　`Test string client` → `v2.1` → `v2.0`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![xAI · DESIGN.md](../../docs/gallery/x.ai-design.png)](../../docs/gallery/x.ai-design.png) | [![xAI · DESIGN.md + UX.md](../../docs/gallery/x.ai-design-ux.png)](../../docs/gallery/x.ai-design-ux.png) |

**UX.md**　`Test string client` → `String accepted`　·　Undo / 返回　`Close client check`

Put a parser check directly below the response sample. Re-evaluate the same string client on each release so a breaking shape is easy to spot. 切换版本时拿同一旧客户端检查返回值，指出从字符串变成对象的具体影响。

**Try · 试一试**　`v2.1` → `March 18`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-x-ai)

<!-- gallery:end -->

## Visual evidence

Outlined light pills sit on near-black pages with sparse dusk accents and geometric headings.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/x.ai/DESIGN.md?plain=1#L318) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/x.ai/DESIGN.md?plain=1#L365)

## Proposed interaction

Use a version selector above a compact change summary. Put compatibility notes beside the affected feature and link to the prior version.

## Trade-off

A separate promotional page per version obscures migration differences.

## Acceptance case

Switch versions on a narrow screen. The release date, selected version and relevant changes update together.
