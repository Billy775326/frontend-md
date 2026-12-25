# Arc · Publish a product transition letter

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md?plain=1#L384) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/arc/DESIGN.md?plain=1#L446)

**给参与者的任务**　读完迁移通知后，请告诉朋友最晚什么时候行动，以及从哪里开始导出资料。

## 产品迁移公告 · User decision

A subscriber reading a closure notice needs to find a deadline and leave with a usable export plan.

**体验目标**　署名信配时间轴，迁移入口紧邻生效日期，窄屏可直接定位。

## Journey · 操作路径

**试走路径**　跳到六月生效日，展开导出步骤，回到四月重读通知。

`Jump to June` → `Show export steps` → `Close steps` → `Back to April`

After **Show export steps** look for `Open Settings`.

## Transfer and evaluation · 迁移与验证

In a service migration separate the notice date from cutover. Ask when access ends and where export starts.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Place migration directly on the dated milestone below the signed letter. An expired route should lead to current instructions with its old date intact.

迁移入口紧邻生效时间，过期指引保留日期并转向现行说明。

## Design preservation · 视觉保护

A signature band and scalloped transition introduce a serif letter and timeline.

Place dated milestones in the reading path and a migration link beside the relevant deadline.

**Trade-off** — A feature carousel would obscure the effective date.

## Prepare for closure

Turn the migration paragraph into a small export checklist. Keep its progress visible while moving between notice and deadline.

Keep the effective date beside the export link. On failure retain the selected collection and offer another export. A request alone cannot be labeled as a completed backup.

**交互取舍**　把迁移步骤放在信件时间线里，切到截止日期时保留导出路径。

## Acceptance

Jump to a milestone on mobile and locate the next action without rereading the introduction.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#arc`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Jump to June** and check for **June 30**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show export steps**. Look for **1 · Open Settings**.
3. Use **Close steps** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-arc) · [Profile](../../../profiles/productivity/arc.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
