# Resend · Trace an email delivery

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/resend/DESIGN.md)

**邮件投递追踪** — 深色事件流按邮件标识归组，重发前仅列失败收件人。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Resend includes delivered mail · 失败重发包含成功收件人

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Resend · Resend includes delivered mail](../../docs/gallery/resend-before.png) | ![Resend · Retry failed recipient](../../docs/gallery/resend-ui.png) | ![Resend · Attempt 2 queued](../../docs/gallery/resend-ux.png) |

**Try · 试一试**　`Retry failed recipient` → `Attempt 2 queued`

[UX.md · 09. Errors and recovery](../../UX.md#09-errors-and-recovery) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

<!-- gallery:end -->

## Visual evidence

Off-white text on black separates compact technical records from a restrained editorial heading.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/resend/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/resend/DESIGN.md?plain=1#L432)

## Proposed interaction

Show an ordered event trail under the message ID. Put a deliberate resend decision beside the recipient list.

## Trade-off

A repeated send icon beside every event suggests each event is a separate email.

## Acceptance case

Inspect a bounced recipient among delivered recipients and verify the retry scope excludes delivered addresses.
