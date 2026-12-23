# PostHog · Link a replay to an event

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/posthog/DESIGN.md)

**会话回放定位** — 暖色边栏承载事件说明，定位错误后从原时间继续回放。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — An event opens outside playback · 查看事件脱离回放位置

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![PostHog · An event opens outside playback](../../docs/gallery/posthog-before.png) | ![PostHog · Inspect error](../../docs/gallery/posthog-ui.png) | ![PostHog · 00:42 paused](../../docs/gallery/posthog-ux.png) |

**Try · 试一试**　`Inspect error` → `00:42 paused`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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
