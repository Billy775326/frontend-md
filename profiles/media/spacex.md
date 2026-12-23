# SpaceX · Track a mission timeline

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md)

**任务时间线跟踪** — 黑色影像下保留独立时间线，暂停视频后仍可查看延期状态和时区。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Status depends on video playback · 时间依赖视频播放

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![SpaceX · Status depends on video playback](../../docs/gallery/spacex-before.png) | ![SpaceX · Delay 30 min](../../docs/gallery/spacex-ui.png) | ![SpaceX · 14:30 UTC](../../docs/gallery/spacex-ux.png) |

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
