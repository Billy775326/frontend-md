# Loom · Comment on a recording

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md)

**录屏时间点评论** — 蓝色操作贴近视频，评论绑定起草时刻，拖动进度后时间锚点不漂移。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Comment has no playback anchor · 评论缺少播放时间锚点

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Loom · Comment has no playback anchor](../../docs/gallery/loom-before.png) | ![Loom · Seek to 01:10](../../docs/gallery/loom-ui.png) | ![Loom · Player · 01:10](../../docs/gallery/loom-ux.png) |

**Try · 试一试**　`Seek to 01:10` → `Player · 01:10`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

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
