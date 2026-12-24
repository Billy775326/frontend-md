# SpaceX · Track a mission timeline

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md)

**任务时间线跟踪** — 黑色影像下保留独立时间线，暂停视频后仍可查看延期状态和时区。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/spacex/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-spacex) · [Run locally · 离线试用](../../examples/gallery/README.md)

A viewer following a delayed launch needs to update a local reminder without resuming video.

**Same action · 同一步操作**　`Delay 30 min` → `14:30 UTC`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![SpaceX · DESIGN.md](../../docs/gallery/spacex-design.png)](../../docs/gallery/spacex-design.png) | [![SpaceX · DESIGN.md + UX.md](../../docs/gallery/spacex-design-ux.png)](../../docs/gallery/spacex-design-ux.png) |

Attach a time conversion to the mission clock independently of video. Propagate schedule changes to both zones together. 在暂停视频时也能查看北京时间，延期后两地时钟同步更新。

### Try it · 试一试

**给参与者的任务**　发射推迟后，北京的提醒应调到几点？保持视频暂停也能找到答案吗？

**试走路径**　显示北京时间，模拟延后半小时，再查看原时间并核对两个时区。

`Add Beijing time` → `Delay 30 min` → `View original time`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Add Beijing time` → `22:00`　·　Undo / 返回　`UTC only`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L925) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L116) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L140) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L85)

</details>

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
