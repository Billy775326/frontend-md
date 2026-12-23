# Notion · Organize a shared outline

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/notion/DESIGN.md)

**共享文档大纲整理** — 文档块聚焦后显示操作，移动时预览层级，撤销保留整棵子树。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L565) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L120)

[UX.md · 体验设计与取舍](../../ux/productivity/notion/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L145)

A document owner nesting a launch plan needs to move its children as one subtree.

**给参与者的任务**　将发布计划放到规划之下，再移回来。哪两项内容应该始终跟着发布计划？

**试走路径**　先预览层级，缩进发布计划，再撤销，核对子项顺序。

Both images follow **Indent launch**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L93)　`Preview hierarchy` → `Indent launch` → `Undo indent`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Notion · DESIGN.md](../../docs/gallery/notion-design.png)](../../docs/gallery/notion-design.png) | [![Notion · DESIGN.md + UX.md](../../docs/gallery/notion-design-ux.png)](../../docs/gallery/notion-design-ux.png) |

**UX.md**　`Preview hierarchy` → `Planning / Launch`　·　Undo / 返回　`Close hierarchy`

Preview the entire subtree before changing indentation. Show the resulting path and keep both child blocks in their original order on undo. 缩进前预览整棵子树，改变层级时保留两个子块，撤销后回原位置。

**Try · 试一试**　`Indent launch` → `Nested under planning`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-notion)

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
