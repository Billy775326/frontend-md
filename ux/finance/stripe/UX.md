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

Ask whether the 503 beside queued attempt 2 belongs to that attempt. If a reader treats the earlier HTTP code as a new result, revise the attempt labels and log order. 请读者判断第二次排队时旁边的 503 属于哪次尝试。若读者将旧响应理解为本次结果，需调整序号说明和日志顺序。

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Scope the indigo retry to an endpoint and event ID. Unknown delivery needs reconciliation before a second send, even after bulk filtering. See [attempt, scope and response states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/stripe/DESIGN.md).

端点与事件共同限定重试，结果不明先核对投递记录。

## Design preservation · 视觉保护

Navy text and indigo actions provide technical contrast beneath an expressive gradient header.

Group attempts under one event identifier. Show response status and endpoint beside a scoped retry control.

**Trade-off** — A retry at the event-list level can target the wrong destination.

## Reconcile endpoint attempts

Preview the failed endpoint separately from delivered targets. Mark queued delivery as pending until a response arrives and preserve the event ID.

Track simultaneous attempts by event and destination. A queued endpoint cannot be retried again until its outcome is known. Retain the last response and timestamp for each destination.

**交互取舍**　只核对失败端点的重试范围，排队不能记作送达，成功的端点保持一次。

## Attempts for one invoice event · 单个发票事件的投递尝试

1. Keep evt_demo_412 fixed. The first /orders delivery returned 200. Only the failed /billing destination can queue another attempt. The UX edition previews the exclusion and expands the billing log when queued.
2. Keep the last HTTP response and its attempt number while the next attempt waits. Suppress retry and ignore a replayed response from an earlier attempt. A new 503 permits a fresh attempt. A 200 ends delivery for this destination.
3. Timeout moves the current attempt to Unconfirmed. Check delivery log resolves the simulated acknowledgment against that attempt number. Keep the count unchanged. The simulator makes no external calls.
4. Keep scope and history through a payload visit. Escape closes the focused disclosure and restores focus to its button. Replay failure restores the initial billing failure while keeping the order destination at one delivery.

### 中文操作规则

1. 固定事件 evt_demo_412。订单端点 /orders 首次投递返回 200，仅失败的账单端点 /billing 可再次排队。体验版预览排除范围，排队后展开账单日志。
2. 新尝试等待期间保留上次 HTTP 响应和对应序号。暂停重试，忽略重放的旧响应。新收到 503 才允许再次尝试，收到 200 后结束该端点投递。
3. 超时后将本次尝试标为未确认。核查投递日志时按当前序号确认模拟响应，尝试次数不变。模拟器不发出外部请求。
4. 查看载荷后保留范围与日志。按 Escape 收起当前展开项并回焦按钮。重放失败恢复账单端点首次失败状态，订单端点始终只投递一次。

[Example · 示例实现](../../../examples/gallery/stripe.js) · [Browser checks · 浏览器验证](../../../tests/stripe.mjs)

## Acceptance

Fail one of two endpoints and retry it. The successful endpoint receives no duplicate attempt.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#stripe`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Retry /billing** and check for **Billing retry queued**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review retry scope**. Look for **Excluded · /orders**.
3. Use **Close scope** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-stripe) · [Profile](../../../profiles/finance/stripe.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
