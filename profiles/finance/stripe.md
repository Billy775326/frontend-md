# Stripe · Investigate webhook delivery

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md)

**事件投递排查** — 靛色重试入口绑定具体端点，成功目标不重复投递。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L765) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L146)

[UX.md · 体验设计与取舍](../../ux/finance/stripe/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L206)

An integrator needs to retry a single failed webhook without redelivering an accepted endpoint.

**给参与者的任务**　一个事件发往两个端点。只补发失败的那一路，说明各路目前的状态和次数。

**试走路径**　核对重发范围，只重试账单端点，检查订单端点次数，再重放。

Both images follow **Retry /billing**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L107)　`Review retry scope` → `Retry /billing` → `Replay failure`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Stripe · DESIGN.md](../../docs/gallery/stripe-design.png)](../../docs/gallery/stripe-design.png) | [![Stripe · DESIGN.md + UX.md](../../docs/gallery/stripe-design-ux.png)](../../docs/gallery/stripe-design-ux.png) |

**UX.md**　`Review retry scope` → `Excluded · /orders`　·　Undo / 返回　`Close scope`

Preview the failed endpoint separately from delivered targets. Mark queued delivery as pending until a response arrives and preserve the event ID. 只核对失败端点的重试范围，排队不能记作送达，成功的端点保持一次。

**Try · 试一试**　`Retry /billing` → `Billing retry queued`

[UX.md · 09. Errors and recovery](../../UX.md#09-errors-and-recovery) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-stripe)

<!-- gallery:end -->

## Visual evidence

Navy text and indigo actions provide technical contrast beneath an expressive gradient header.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md?plain=1#L332) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md?plain=1#L376)

## Proposed interaction

Group attempts under one event identifier. Show response status and endpoint beside a scoped retry control.

## Trade-off

A retry at the event-list level can target the wrong destination.

## Acceptance case

Fail one of two endpoints and retry it. The successful endpoint receives no duplicate attempt.
