# Figma · Review spatial annotations

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/figma/DESIGN.md)

**设计稿批注审阅** — 黑白框架突出彩色画布，批注绑定元素，缩放后仍能定位。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Detached comments have no anchor · 评论没有关联画布元素

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Figma · Detached comments have no anchor](../../docs/gallery/figma-before.png) | ![Figma · Zoom to pin 3](../../docs/gallery/figma-ui.png) | ![Figma · 200% · Heading](../../docs/gallery/figma-ux.png) |

**Try · 试一试**　`Zoom to pin 3` → `200% · Heading`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-creative)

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
