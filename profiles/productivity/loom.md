# Loom · Comment on a recording

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/loom/DESIGN.md)

**录屏时间点评论** — 蓝色操作贴近视频，评论绑定起草时刻，拖动进度后时间锚点不漂移。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L541) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L92)

[Task UX.md · 专属规范](../../ux/productivity/loom/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L112)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Loom · DESIGN.md](../../docs/gallery/loom-design.png)](../../docs/gallery/loom-design.png) | [![Loom · DESIGN.md + UX.md](../../docs/gallery/loom-design-ux.png)](../../docs/gallery/loom-design-ux.png) |

**UX.md**　`Pin comment time` → `Pinned · 00:16`　·　Undo / 返回　`Unpin time`

Let reviewers return from a seek to the original comment time. Leave the editable comment pinned to its creation instant. 时间戳可直接定位评论起点，拖动播放器后返回原时间继续输入。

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
