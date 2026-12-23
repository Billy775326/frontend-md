# Prisma · Inspect model relations

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md)

**数据模型关系查看** — 白色卡片只展开相邻关系，自引用可逐级返回，避免无限展开。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L445) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L165)

[Task UX.md · 专属规范](../../ux/infrastructure/prisma/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L214)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Prisma · DESIGN.md](../../docs/gallery/prisma-design.png)](../../docs/gallery/prisma-design.png) | [![Prisma · DESIGN.md + UX.md](../../docs/gallery/prisma-design-ux.png)](../../docs/gallery/prisma-design-ux.png) |

**UX.md**　`Trace record IDs` → `Depth 1 · Kai`　·　Undo / 返回　`Hide ID path`

Label every hop by record ID and depth. A self-reference should extend the breadcrumb by one level, with a direct return to Kai. 自引用关系按深度和记录编号逐级展开，可直接回到上一级用户。

**Try · 试一试**　`Follow manager` → `manager.manager`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-prisma)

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
