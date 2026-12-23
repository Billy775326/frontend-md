# Arc · Publish a product transition letter

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md)

**产品迁移公告** — 署名信配时间轴，迁移入口紧邻生效日期，窄屏可直接定位。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L485) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L1)

[UX.md · 体验设计与取舍](../../ux/productivity/arc/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L1)

A subscriber reading a closure notice needs to find a deadline and leave with a usable export plan.

**给参与者的任务**　读完迁移通知后，请告诉朋友最晚什么时候行动，以及从哪里开始导出资料。

**试走路径**　跳到六月生效日，展开导出步骤，回到四月重读通知。

Both images follow **Jump to June**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L1)　`Jump to June` → `Show export steps` → `Close steps` → `Back to April`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Arc · DESIGN.md](../../docs/gallery/arc-design.png)](../../docs/gallery/arc-design.png) | [![Arc · DESIGN.md + UX.md](../../docs/gallery/arc-design-ux.png)](../../docs/gallery/arc-design-ux.png) |

**UX.md**　`Show export steps` → `1 · Open Settings`　·　Undo / 返回　`Close steps`

Turn the migration paragraph into a small export checklist. Keep its progress visible while moving between notice and deadline. 把迁移步骤放在信件时间线里，切到截止日期时保留导出路径。

**Try · 试一试**　`Jump to June` → `June 30`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-arc)

<!-- gallery:end -->

## Visual evidence

A signature band and scalloped transition introduce a serif letter and timeline.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md?plain=1#L384) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md?plain=1#L446)

## Proposed interaction

Place dated milestones in the reading path and a migration link beside the relevant deadline.

## Trade-off

A feature carousel would obscure the effective date.

## Acceptance case

Jump to a milestone on mobile and locate the next action without rereading the introduction.
