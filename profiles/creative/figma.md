# Figma · Review spatial annotations

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md)

**设计稿批注审阅** — 黑白框架突出彩色画布，批注绑定元素，缩放后仍能定位。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L637) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L47)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Figma · DESIGN.md](../../docs/gallery/figma-design.png)](../../docs/gallery/figma-design.png) | [![Figma · DESIGN.md + UX.md](../../docs/gallery/figma-design-ux.png)](../../docs/gallery/figma-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Zoom to pin 3` → `200% · Heading`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-figma)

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
