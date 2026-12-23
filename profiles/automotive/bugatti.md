# Bugatti · Inspect craftsmanship details

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bugatti/DESIGN.md)

**工艺细节鉴赏** — 黑底大图配编号索引，放大工艺细节后回到原角度和标记。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1029) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L26)

[Task UX.md · 专属规范](../../ux/automotive/bugatti/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L34)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Bugatti · DESIGN.md](../../docs/gallery/bugatti-design.png)](../../docs/gallery/bugatti-design.png) | [![Bugatti · DESIGN.md + UX.md](../../docs/gallery/bugatti-design-ux.png)](../../docs/gallery/bugatti-design-ux.png) |

**UX.md**　`Show inspection key` → `01 · Front alloy`　·　Undo / 返回　`Hide key`

Expose a numbered inspection key outside the photograph. Retain the camera number when moving between the silhouette and wheel. 在照片外按编号定位工艺细节，进出轮毂特写保留相机角度。

**Try · 试一试**　`Inspect wheel` → `Detail 01`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-bugatti)

<!-- gallery:end -->

## Visual evidence

Widely spaced uppercase text and restrained black framing reserve space for vehicle photographs.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bugatti/DESIGN.md?plain=1#L295) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bugatti/DESIGN.md?plain=1#L342)

## Proposed interaction

Offer a small numbered detail index and full-resolution inspection with a return to the same view.

## Trade-off

Permanent text overlays compete with surface finishes.

## Acceptance case

Open a detail, zoom and close. The original exterior angle and selected marker return.
