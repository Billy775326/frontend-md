# Prisma · Inspect model relations

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md)

**数据模型关系查看** — 白色卡片只展开相邻关系，自引用可逐级返回，避免无限展开。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Relations hide traversal history · 关联视图不保留上级对象

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Prisma · Relations hide traversal history](../../docs/gallery/prisma-before.png) | ![Prisma · Follow manager](../../docs/gallery/prisma-ui.png) | ![Prisma · manager.manager](../../docs/gallery/prisma-ux.png) |

**Try · 试一试**　`Follow manager` → `manager.manager`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

<!-- gallery:end -->

## Visual evidence

Soft white cards on a subtle paper texture give related objects distinct boundaries.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md?plain=1#L586) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md?plain=1#L658)

## Proposed interaction

Show a selected model with its immediate relations. Follow a relation to the matching field and retain a breadcrumb.

## Trade-off

Rendering every relation at once obscures field names in a large schema.

## Acceptance case

Follow a self-reference twice and navigate back without growing an infinite tree.
