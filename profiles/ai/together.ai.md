# Together AI · Estimate inference capacity

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md)

**推理资源估算** — 深色区介绍能力，浅色区并排显示负载假设和估算值，保留基线与单位。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L165) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L204)

[UX.md · 体验设计与取舍](../../ux/ai/together.ai/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L316)

A capacity planner wants to compare two concurrency levels without confusing minute and hour rates.

**给参与者的任务**　负责人问增加并发后每小时能多处理多少请求。请说明你使用的基准和单位。

**试走路径**　加倍并发，切为小时吞吐量，再重置场景并观察基线。

Both images follow **Double concurrency**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L182)　`Double concurrency` → `Use hourly rates` → `Reset scenario`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Together AI · DESIGN.md](../../docs/gallery/together.ai-design.png)](../../docs/gallery/together.ai-design.png) | [![Together AI · DESIGN.md + UX.md](../../docs/gallery/together.ai-design-ux.png)](../../docs/gallery/together.ai-design-ux.png) |

**UX.md**　`Use hourly rates` → `4,800 requests / h`　·　Undo / 返回　`Use minute rates`

Show the assumptions behind capacity alongside comparable time units. Recompute both estimates on every concurrency change. 切换分钟与小时口径，基线和方案一起换算。调整并发时只改变方案。

**Try · 试一试**　`Double concurrency` → `16 workers`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-together-ai)

<!-- gallery:end -->

## Visual evidence

Dark introductory bands with a multicolor accent alternate with lighter detail surfaces.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md?plain=1#L413) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/together.ai/DESIGN.md?plain=1#L494)

## Proposed interaction

Move workload assumptions and estimated throughput into the same light panel. Label units and preserve a baseline for comparison.

## Trade-off

A prominent headline estimate without its assumptions can be mistaken for measured performance.

## Acceptance case

Double concurrency and compare estimates. Both versions retain their assumptions, units and estimated status.
