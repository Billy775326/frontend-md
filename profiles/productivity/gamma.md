# Gamma · Reorder presentation sections

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md)

**演示内容编排** — 渐变章节配大纲和预览，键盘整体移动章节时保留子页顺序。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L509) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L39)

[Task UX.md · 专属规范](../../ux/productivity/gamma/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L50)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Gamma · DESIGN.md](../../docs/gallery/gamma-design.png)](../../docs/gallery/gamma-design.png) | [![Gamma · DESIGN.md + UX.md](../../docs/gallery/gamma-design-ux.png)](../../docs/gallery/gamma-design-ux.png) |

**UX.md**　`Locate Timeline` → `02 / Launch / 02`　·　Undo / 返回　`Hide location`

Show the selected page’s outline address outside the gradient preview. Recompute the parent section number after a move and keep the page order. 在预览上方标明选中页路径，章节移动后只更新父级编号，子页次序保持。

**Try · 试一试**　`Move section up` → `02 · Market`

[UX.md · 14. Accessibility](../../UX.md#14-accessibility) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-gamma)

<!-- gallery:end -->

## Visual evidence

A progression of sky gradients and rounded headings reinforces a sequence of sections.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md?plain=1#L568) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md?plain=1#L631)

## Proposed interaction

Provide an outline next to the slide preview. Move a section together with its child slides using keyboard controls.

## Trade-off

Thumbnail-only dragging makes section boundaries hard to preserve.

## Acceptance case

Move a three-slide section and verify its internal order and selected slide remain intact.
