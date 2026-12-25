# Stripe · Investigate webhook delivery

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md?plain=1#L332) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/stripe/DESIGN.md?plain=1#L376)

**给参与者的任务**　一个事件发往两个端点。只补发失败的那一路，说明各路目前的状态和次数。

## 事件投递排查 · User decision

An integrator needs to retry a single failed webhook without redelivering an accepted endpoint.

**体验目标**　靛色重试入口绑定具体端点，成功目标不重复投递。

## Journey · 操作路径

**试走路径**　核对重发范围，只重试账单端点，检查订单端点次数，再重放。

`Review retry scope` → `Retry /billing` → `Replay failure`

After **Retry /billing** look for `Billing retry queued`.

## Transfer and evaluation · 迁移与验证

For fan-out events distinguish queue acceptance from endpoint acknowledgment. Count duplicate deliveries by event and destination.

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Scope the indigo retry to an endpoint and event ID. Unknown delivery needs reconciliation before a second send, even after bulk filtering.

端点与事件共同限定重试，结果不明先核对投递记录。

## Design preservation · 视觉保护

Navy text and indigo actions provide technical contrast beneath an expressive gradient header.

Group attempts under one event identifier. Show response status and endpoint beside a scoped retry control.

**Trade-off** — A retry at the event-list level can target the wrong destination.

## Reconcile endpoint attempts

Preview the failed endpoint separately from delivered targets. Mark queued delivery as pending until a response arrives and preserve the event ID.

Track simultaneous attempts by event and destination. A queued endpoint cannot be retried again until its outcome is known. Retain the last response and timestamp for each destination.

**交互取舍**　只核对失败端点的重试范围，排队不能记作送达，成功的端点保持一次。

## Acceptance

Fail one of two endpoints and retry it. The successful endpoint receives no duplicate attempt.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#stripe`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Retry /billing** and check for **Billing retry queued**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review retry scope**. Look for **Excluded · /orders**.
3. Use **Close scope** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-stripe) · [Profile](../../../profiles/finance/stripe.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
