# Gamma · Reorder presentation sections

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md)

**演示内容编排** — 渐变章节配大纲和预览，键盘整体移动章节时保留子页顺序。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/gamma/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-gamma) · [Run locally · 离线试用](../../examples/gallery/README.md)

A presenter moving a section needs its Timeline slide to remain second inside that section.

**Same action · 同一步操作**　`Move section up` → `02 · Market`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Gamma · DESIGN.md](../../docs/gallery/gamma-design.png)](../../docs/gallery/gamma-design.png) | [![Gamma · DESIGN.md + UX.md](../../docs/gallery/gamma-design-ux.png)](../../docs/gallery/gamma-design-ux.png) |

Show the selected page’s outline address outside the gradient preview. Recompute the parent section number after a move and keep the page order. 在预览上方标明选中页路径，章节移动后只更新父级编号，子页次序保持。

### Try it · 试一试

**给参与者的任务**　把发布章节提前，同时让时间线仍在该章第二页。恢复原顺序后它在哪里？

**试走路径**　先定位时间线，再上移整章并还原，观察章序改变而页序不变。

`Locate Timeline` → `Move section up` → `Move section down`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Locate Timeline` → `02 / Launch / 02`　·　Undo / 返回　`Hide location`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 14. Accessibility](../../UX.md#14-accessibility)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L509) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L39) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L50) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L27)

</details>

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
