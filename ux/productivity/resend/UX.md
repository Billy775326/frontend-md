# Resend · Trace an email delivery

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/resend/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/resend/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/resend/DESIGN.md?plain=1#L432)

**给参与者的任务**　两位收件人中只有一位需要重发。现在他已经收到邮件了吗？另一位经历了几次投递？

## 邮件投递追踪 · User decision

A sender must retry a failed address without sending a duplicate to the successful recipient.

**体验目标**　深色事件流按邮件标识归组，重发前仅列失败收件人。

## Journey · 操作路径

**试走路径**　先预览重试名单，再重试失败地址，重放后核对成功地址的次数。

`Preview retry list` → `Retry failed recipient` → `Replay delivery`

After **Retry failed recipient** look for `Attempt 2 queued`.

## Transfer and evaluation · 迁移与验证

For notification delivery key attempts by recipient. Ask whether queued means delivered and who received a second attempt.

## Control choice and limits · 控件与适用边界

[Retry boundary · 重试范围](../../../patterns/feedback/retry.md)　Place resend beside failed recipients inside the dark message trail. A revised body needs a new send review even for that same subset.

重发限失败收件人，正文有变则重新复核发送。

## Design preservation · 视觉保护

Off-white text on black separates compact technical records from a restrained editorial heading.

Show an ordered event trail under the message ID. Put a deliberate resend decision beside the recipient list.

**Trade-off** — A repeated send icon beside every event suggests each event is a separate email.

## Prevent duplicate deliveries

Preview the retry envelope using the message ID. Remove delivered addresses and distinguish a queued attempt from a confirmed delivery.

Recheck recipient status at retry time and exclude newly delivered recipients. Keep ambiguous results pending until reconciled. Show each address and attempt number together.

**交互取舍**　按邮件编号预览实际重发名单，剔除已成功收件人，排队后仍待确认。

## Acceptance

Inspect a bounced recipient among delivered recipients and verify the retry scope excludes delivered addresses.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#resend`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Retry failed recipient** and check for **Attempt 2 queued**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview retry list**. Look for **1 eligible · b@example.org**.
3. Use **Close list** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-resend) · [Profile](../../../profiles/productivity/resend.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
