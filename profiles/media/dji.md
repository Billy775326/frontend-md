# DJI · Match a camera to a shot

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/dji/DESIGN.md)

**摄影设备选型** — 方形样片紧邻拍摄参数，切换场景后设备与镜头同步变化。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/dji/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-dji) · [Run locally · 离线试用](../../examples/gallery/README.md)

A videographer choosing a coastal shot needs the lens details that belong to that frame.

**Same action · 同一步操作**　`Coast` → `24 mm`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![DJI · DESIGN.md](../../docs/gallery/dji-design.png)](../../docs/gallery/dji-design.png) | [![DJI · DESIGN.md + UX.md](../../docs/gallery/dji-design-ux.png)](../../docs/gallery/dji-design-ux.png) |

Keep the frame and its capture settings together. Use a contact sheet to compare focal lengths without losing which camera took each shot. 对照样片时把机身和镜头参数固定在各自照片下，当前场景单独标记。

### Try it · 试一试

**给参与者的任务**　同事想重拍海岸那一帧。告诉他对应的设备和镜头参数，避免拿到山顶照片的设置。

**试走路径**　切到海岸画面，对照两台设备，回到山顶检查镜头和曝光值。

`Coast` → `Compare shots` → `Summit`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare shots` → `Coast · Air 2`　·　Undo / 返回　`Single frame`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L861) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L26) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L29) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L19)

</details>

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
