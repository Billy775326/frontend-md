# SpaceX · Track a mission timeline

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md)

**任务时间线跟踪** — 黑色影像下保留独立时间线，暂停视频后仍可查看延期状态和时区。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L925) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L152)

[Task UX.md · 专属规范](../../ux/media/spacex/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L182)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![SpaceX · DESIGN.md](../../docs/gallery/spacex-design.png)](../../docs/gallery/spacex-design.png) | [![SpaceX · DESIGN.md + UX.md](../../docs/gallery/spacex-design-ux.png)](../../docs/gallery/spacex-design-ux.png) |

**UX.md**　`Add Beijing time` → `22:00`　·　Undo / 返回　`UTC only`

Attach a time conversion to the mission clock independently of video. Propagate schedule changes to both zones together. 在暂停视频时也能查看北京时间，延期后两地时钟同步更新。

**Try · 试一试**　`Delay 30 min` → `14:30 UTC`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-spacex)

<!-- gallery:end -->

## Visual evidence

White uppercase headings and full-bleed imagery stand out against black.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md?plain=1#L225) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md?plain=1#L267)

## Proposed interaction

Give the current milestone a text timeline below the media. Pair countdowns with an absolute time and zone.

## Trade-off

A video-only status page hides changes when playback is unavailable.

## Acceptance case

Pause media and delay the scheduled event. The new time and status remain readable.
