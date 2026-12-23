# SAP · Approve a purchase request

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md)

**采购审批** — 灰白审批区集中申请人、金额和例外，超出权限时解释限制。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L581) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L150)

[UX.md · 体验设计与取舍](../../ux/productivity/sap/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L179)

A delegated approver needs to determine the authority gap before routing a purchase.

**给参与者的任务**　这张采购申请是否在你的权限内？差额是多少，应由谁接手？

**试走路径**　进入申请，计算超出额度的部分，返回队列前说明由谁处理。

Both images follow **Review request**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L111)　`Review request` → `Check approval gap` → `Close calculation` → `Return to queue`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![SAP · DESIGN.md](../../docs/gallery/sap-design.png)](../../docs/gallery/sap-design.png) | [![SAP · DESIGN.md + UX.md](../../docs/gallery/sap-design-ux.png)](../../docs/gallery/sap-design-ux.png) |

**UX.md**　`Check approval gap` → `$1,620 over limit`　·　Undo / 返回　`Close calculation`

Show the approval gap on the request before opening review. Route the exception to finance and keep requester and amount together. 打开审批前先算出超额部分，列明申请方和财务转交路径，超限不允许直接批准。

**Try · 试一试**　`Review request` → `Outside your limit`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-sap)

<!-- gallery:end -->

## Visual evidence

Restrained white panels, gray chrome and a single blue accent favor structured review.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md?plain=1#L434) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/sap/DESIGN.md?plain=1#L503)

## Proposed interaction

Keep requester, amount and exceptions together. Enable the approval step only for an eligible reviewer.

## Trade-off

Immediate approvals in the list skip the exception context.

## Acceptance case

Open a request outside the reviewer's scope. Explain the restriction and verify no approval is offered.
