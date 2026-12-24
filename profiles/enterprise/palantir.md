# Palantir · Investigate an operations exception

[All profiles](../README.md#enterprise) · [中文选型](../../docs/catalog.zh-CN.md#enterprise) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md)

**运营异常研判** — 标题直述异常，证据链接到时间线，转交后保留原案例与依据。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/enterprise/palantir/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-palantir) · [Run locally · 离线试用](../../examples/gallery/README.md)

An intake analyst needs to transfer an inventory discrepancy with its evidence attached.

**Same action · 同一步操作**　`Assign to operations` → `Owner · Operations`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Palantir · DESIGN.md](../../docs/gallery/palantir-design.png)](../../docs/gallery/palantir-design.png) | [![Palantir · DESIGN.md + UX.md](../../docs/gallery/palantir-design-ux.png)](../../docs/gallery/palantir-design-ux.png) |

Prepare an evidence summary tied to the case number. Update the handoff owner independently of the two original scan events. 转交时用案例号绑定两次扫描与差额，只变更责任人，保留原证据。

### Try it · 试一试

**给参与者的任务**　把库存差异交给运营。接手的人要查哪两条证据？移交是否意味着数量已对上？

**试走路径**　准备交接，分派给运营，再退回受理，检查案例编号和差额。

`Prepare handoff` → `Assign to operations` → `Return to intake`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Prepare handoff` → `80 − 68 = 12`　·　Undo / 返回　`Close summary`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 01. Information architecture](../../UX.md#01-information-architecture)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1005) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/enterprise.js#L33) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/enterprise.js#L26) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/enterprise.js#L19)

</details>

<!-- gallery:end -->

## Visual evidence

Declarative editorial headings and compact demonstration links make a clear assertion prominent.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md?plain=1#L453) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/palantir/DESIGN.md?plain=1#L512)

## Proposed interaction

Lead with a concise exception statement and link its evidence to a timeline. Show ownership before reassignment.

## Trade-off

A dashboard of equal-sized counters gives no indication which evidence needs review.

## Acceptance case

Reassign a synthetic exception and verify the evidence trail remains attached to the same case.
