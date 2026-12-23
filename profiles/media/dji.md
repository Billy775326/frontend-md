# DJI · Match a camera to a shot

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dji/DESIGN.md)

**摄影设备选型** — 方形样片紧邻拍摄参数，切换场景后设备与镜头同步变化。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L861) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L26)

[Task UX.md · 专属规范](../../ux/media/dji/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L29)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![DJI · DESIGN.md](../../docs/gallery/dji-design.png)](../../docs/gallery/dji-design.png) | [![DJI · DESIGN.md + UX.md](../../docs/gallery/dji-design-ux.png)](../../docs/gallery/dji-design-ux.png) |

**UX.md**　`Compare shots` → `Coast · Air 2`　·　Undo / 返回　`Single frame`

Keep the frame and its capture settings together. Use a contact sheet to compare focal lengths without losing which camera took each shot. 对照样片时把机身和镜头参数固定在各自照片下，当前场景单独标记。

**Try · 试一试**　`Coast` → `24 mm`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-dji)

<!-- gallery:end -->

## Visual evidence

Square photographic tiles with clear gutters separate hardware families while rounded actions invite inspection.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dji/DESIGN.md?plain=1#L612) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dji/DESIGN.md?plain=1#L682)

## Proposed interaction

Pair a sample shot with its capture settings and link to the matching hardware configuration.

## Trade-off

A gallery without settings makes visually similar examples hard to reproduce.

## Acceptance case

Switch sample scenes and verify the device, lens and settings follow the selected image.
