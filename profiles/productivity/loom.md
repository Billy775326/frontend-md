# Loom · Comment on a recording

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md)

**录屏时间点评论** — 蓝色操作贴近视频，评论绑定起草时刻，拖动进度后时间锚点不漂移。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L541) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L92)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Loom · DESIGN.md](../../docs/gallery/loom-design.png)](../../docs/gallery/loom-design.png) | [![Loom · DESIGN.md + UX.md](../../docs/gallery/loom-design-ux.png)](../../docs/gallery/loom-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Seek to 01:10` → `Player · 01:10`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-loom)

<!-- gallery:end -->

## Visual evidence

Cobalt actions and generous rounded media surfaces make the video the primary object.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md?plain=1#L403) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md?plain=1#L469)

## Proposed interaction

Anchor comments to playback time. Pause when drafting and offer a link back to the exact frame.

## Trade-off

A general discussion below the video forces people to describe positions manually.

## Acceptance case

Start a comment, seek elsewhere and verify the draft keeps its original timestamp.
