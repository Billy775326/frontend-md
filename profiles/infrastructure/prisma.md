# Prisma · Inspect model relations

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md)

**数据模型关系查看** — 白色卡片只展开相邻关系，自引用可逐级返回，避免无限展开。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/prisma/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-prisma) · [Run locally · 离线试用](../../examples/gallery/README.md)

A developer following a self-referencing manager relation needs to return by record identity.

**Same action · 同一步操作**　`Follow manager` → `manager.manager`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Prisma · DESIGN.md](../../docs/gallery/prisma-design.png)](../../docs/gallery/prisma-design.png) | [![Prisma · DESIGN.md + UX.md](../../docs/gallery/prisma-design-ux.png)](../../docs/gallery/prisma-design-ux.png) |

Label every hop by record ID and depth. A self-reference should extend the breadcrumb by one level, with a direct return to Kai. 自引用关系按深度和记录编号逐级展开，可直接回到上一级用户。

### Try it · 试一试

**给参与者的任务**　沿经理关系再走一层。遇到相同的模型名时，怎样判断自己是否回到了同一个人？

**试走路径**　展示记录编号，向上跟随一次，再回到 Kai，确认重复模型没有混淆层级。

`Trace record IDs` → `Follow manager` → `Back to Kai`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Trace record IDs` → `Depth 1 · Kai`　·　Undo / 返回　`Hide ID path`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 02. Navigation](../../UX.md#02-navigation)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L445) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L165) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L214) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L126)

</details>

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
