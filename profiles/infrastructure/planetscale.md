# PlanetScale · Compare schema branches

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md)

**数据库分支差异检查** — 等宽差异区固定源和目标，交换分支后对应列的增减方向翻转。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L429) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L148)

[Task UX.md · 专属规范](../../ux/infrastructure/planetscale/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L173)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![PlanetScale · DESIGN.md](../../docs/gallery/planetscale-design.png)](../../docs/gallery/planetscale-design.png) | [![PlanetScale · DESIGN.md + UX.md](../../docs/gallery/planetscale-design-ux.png)](../../docs/gallery/planetscale-design-ux.png) |

**UX.md**　`Compare schemas` → `region absent`　·　Undo / 返回　`Hide schemas`

Keep an explicit before and after schema beside the diff. Reversing branches must also reverse which side would lose values. 在差异下核对源和目标字段，交换分支时列的存在状态和数据风险同时翻转。

**Try · 试一试**　`Swap branches` → `DROP COLUMN`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-planetscale)

<!-- gallery:end -->

## Visual evidence

One-size monospace, dotted rules and ASCII diagrams favor line-by-line inspection.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md?plain=1#L458) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md?plain=1#L514)

## Proposed interaction

Keep source and target pinned above a schema diff. Group changed columns under their table.

## Trade-off

A count of changed tables alone hides destructive column changes.

## Acceptance case

Swap source and target and verify an added column becomes a removal.
