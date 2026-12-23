# PlanetScale · Compare schema branches

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md)

**数据库分支差异检查** — 等宽差异区固定源和目标，交换分支后对应列的增减方向翻转。

## Visual evidence

One-size monospace, dotted rules and ASCII diagrams favor line-by-line inspection.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md?plain=1#L458) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md?plain=1#L514)

## Proposed interaction

Keep source and target pinned above a schema diff. Group changed columns under their table.

## Trade-off

A count of changed tables alone hides destructive column changes.

## Acceptance case

Swap source and target and verify an added column becomes a removal.
