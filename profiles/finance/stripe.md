# Stripe · Investigate webhook delivery

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md)

**事件投递排查** — 靛色重试入口绑定具体端点，成功目标不重复投递。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L765) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L146)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Stripe · DESIGN.md](../../docs/gallery/stripe-design.png)](../../docs/gallery/stripe-design.png) | [![Stripe · DESIGN.md + UX.md](../../docs/gallery/stripe-design-ux.png)](../../docs/gallery/stripe-design-ux.png) |

Filter rows while keeping Event payload nearby. Clear an unmatched query to restore the table. 在表格中筛选记录，同时核对 Event payload。无匹配时可清除条件，恢复原列表。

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
