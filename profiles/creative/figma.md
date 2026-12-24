# Figma · Review spatial annotations

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md)

**设计稿批注审阅** — 黑白框架突出彩色画布，批注绑定元素，缩放后仍能定位。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/creative/figma/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-figma) · [Run locally · 离线试用](../../examples/gallery/README.md)

A collaborator needs to resolve one comment on a heading at high zoom and find it again.

**Same action · 同一步操作**　`Zoom to pin 3` → `200% · Heading`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Figma · DESIGN.md](../../docs/gallery/figma-design.png)](../../docs/gallery/figma-design.png) | [![Figma · DESIGN.md + UX.md](../../docs/gallery/figma-design-ux.png)](../../docs/gallery/figma-design-ux.png) |

Bind resolution to pin 03 on the heading layer. Carry the state into close-up and allow reopening the discussion from the same pin. 把解决状态绑定到标题图层的 03 号批注，缩放后仍可重开该条讨论。

### Try it · 试一试

**给参与者的任务**　处理标题上的第三条批注。缩小画布后又想讨论，能否找到同一条意见？

**试走路径**　放大到第三条批注，解决后缩回画板，再打开同一条。

`Zoom to pin 3` → `Resolve pin 03` → `Fit artboard` → `Reopen pin 03`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Resolve pin 03` → `03 ✓`　·　Undo / 返回　`Reopen pin 03`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L637) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L47) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L42) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/creative.js#L28)

</details>

<!-- gallery:end -->

## Visual evidence

Black-and-white framing separates the interface from large irregular pastel regions.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md?plain=1#L359) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md?plain=1#L419)

## Proposed interaction

Anchor numbered comments to the selected element. Synchronize a side thread with the canvas marker.

## Trade-off

Absolute screen coordinates detach feedback when the viewport changes.

## Acceptance case

Zoom, pan and resize. Selecting the third comment still reveals its intended element.
