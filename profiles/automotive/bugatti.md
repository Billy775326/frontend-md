# Bugatti · Inspect craftsmanship details

[All profiles](../README.md#automotive) · [中文选型](../../docs/catalog.zh-CN.md#automotive) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bugatti/DESIGN.md)

**工艺细节鉴赏** — 黑底大图配编号索引，放大工艺细节后回到原角度和标记。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/automotive/bugatti/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-bugatti) · [Run locally · 离线试用](../../examples/gallery/README.md)

A collector inspecting an alloy detail wants to return to the same side view and marker.

**Same action · 同一步操作**　`Inspect wheel` → `Detail 01`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Bugatti · DESIGN.md](../../docs/gallery/bugatti-design.png)](../../docs/gallery/bugatti-design.png) | [![Bugatti · DESIGN.md + UX.md](../../docs/gallery/bugatti-design-ux.png)](../../docs/gallery/bugatti-design-ux.png) |

Expose a numbered inspection key outside the photograph. Retain the camera number when moving between the silhouette and wheel. 在照片外按编号定位工艺细节，进出轮毂特写保留相机角度。

### Try it · 试一试

**给参与者的任务**　放大前轮花纹，再回到侧面。哪一个视角和标记能把你带回同一处细节？

**试走路径**　显示部件索引，检查前轮花纹，回侧视图核对相机编号。

`Show inspection key` → `Inspect wheel` → `Return to side profile`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show inspection key` → `01 · Front alloy`　·　Undo / 返回　`Hide key`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L1029) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/automotive.js#L26) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/automotive.js#L34) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/automotive.js#L19)

</details>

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
