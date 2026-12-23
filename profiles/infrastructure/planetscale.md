# PlanetScale · Compare schema branches

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md)

**数据库分支差异检查** — 等宽差异区固定源和目标，交换分支后对应列的增减方向翻转。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — No direction for a schema change · 缺少源分支和目标分支

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![PlanetScale · No direction for a schema change](../../docs/gallery/planetscale-before.png) | ![PlanetScale · Swap branches](../../docs/gallery/planetscale-ui.png) | ![PlanetScale · DROP COLUMN](../../docs/gallery/planetscale-ux.png) |

**Try · 试一试**　`Swap branches` → `DROP COLUMN`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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
