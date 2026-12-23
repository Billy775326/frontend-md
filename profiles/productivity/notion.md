# Notion · Organize a shared outline

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/notion/DESIGN.md)

**共享文档大纲整理** — 文档块聚焦后显示操作，移动时预览层级，撤销保留整棵子树。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Every block carries a toolbar · 每个段落都重复工具栏

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Notion · Every block carries a toolbar](../../docs/gallery/notion-before.png) | ![Notion · Indent launch](../../docs/gallery/notion-ui.png) | ![Notion · Nested under planning](../../docs/gallery/notion-ux.png) |

**Try · 试一试**　`Indent launch` → `Nested under planning`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

<!-- gallery:end -->

## Visual evidence

Illustrative note motifs and an assertive navy opening establish a hierarchy of blocks.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/notion/DESIGN.md?plain=1#L557) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/notion/DESIGN.md?plain=1#L604)

## Proposed interaction

Keep editing actions local to the focused block. Show indentation and a destination preview for moves.

## Trade-off

An always-visible toolbar on every block breaks reading continuity.

## Acceptance case

Indent a heading with children and undo. The subtree returns to its original position.
