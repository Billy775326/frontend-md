# PostHog · Link a replay to an event

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md)

**会话回放定位** — 暖色边栏承载事件说明，定位错误后从原时间继续回放。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L437) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L156)

[UX.md · 体验设计与取舍](../../ux/infrastructure/posthog/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L200)

A researcher needs to inspect a checkout error without moving an earlier bookmark.

**给参与者的任务**　六秒处有个值得回看的动作。先查结账失败原因，再找回最初的位置。

**试走路径**　标记六秒处，定位四十二秒的错误，返回后核对标记仍属原时刻。

Both images follow **Inspect error**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L117)　`Bookmark 00:06` → `Inspect error` → `Return to start`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![PostHog · DESIGN.md](../../docs/gallery/posthog-design.png)](../../docs/gallery/posthog-design.png) | [![PostHog · DESIGN.md + UX.md](../../docs/gallery/posthog-design-ux.png)](../../docs/gallery/posthog-design-ux.png) |

**UX.md**　`Bookmark 00:06` → `Saved · 00:06`　·　Undo / 返回　`Clear bookmark`

Bookmark playback before seeking to the error. Offer a return to the captured time without forcing replay from the beginning. 查错前记下当前时间，定位错误后仍可回到刚才的播放点。

**Try · 试一试**　`Inspect error` → `00:42 paused`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-posthog)

<!-- gallery:end -->

## Visual evidence

A cream documentation surface and playful marginal illustrations invite exploration.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md?plain=1#L450) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md?plain=1#L507)

## Proposed interaction

Keep illustration outside the replay. Link timeline markers to an event list with precise times.

## Trade-off

A separate event browser breaks playback context.

## Acceptance case

Select a recorded error, inspect its properties and resume from the same timestamp.
