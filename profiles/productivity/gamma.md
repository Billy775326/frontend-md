# Gamma · Reorder presentation sections

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/gamma/DESIGN.md)

**演示内容编排** — 渐变章节配大纲和预览，键盘整体移动章节时保留子页顺序。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Thumbnails lack section boundaries · 缩略图没有章节归属

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Gamma · Thumbnails lack section boundaries](../../docs/gallery/gamma-before.png) | ![Gamma · Move section up](../../docs/gallery/gamma-ui.png) | ![Gamma · 02 · Market](../../docs/gallery/gamma-ux.png) |

**Try · 试一试**　`Move section up` → `02 · Market`

[UX.md · 14. Accessibility](../../UX.md#14-accessibility) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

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
