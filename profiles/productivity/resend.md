# Resend · Trace an email delivery

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/resend/DESIGN.md)

**邮件投递追踪** — 深色事件流按邮件标识归组，重发前仅列失败收件人。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/resend/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-resend) · [Run locally · 离线试用](../../examples/gallery/README.md)

A sender must retry a failed address without sending a duplicate to the successful recipient.

**Same action · 同一步操作**　`Retry failed recipient` → `Attempt 2 queued`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Resend · DESIGN.md](../../docs/gallery/resend-design.png)](../../docs/gallery/resend-design.png) | [![Resend · DESIGN.md + UX.md](../../docs/gallery/resend-design-ux.png)](../../docs/gallery/resend-design-ux.png) |

Preview the retry envelope using the message ID. Remove delivered addresses and distinguish a queued attempt from a confirmed delivery. 按邮件编号预览实际重发名单，剔除已成功收件人，排队后仍待确认。

### Try it · 试一试

**给参与者的任务**　两位收件人中只有一位需要重发。现在他已经收到邮件了吗？另一位经历了几次投递？

**试走路径**　先预览重试名单，再重试失败地址，重放后核对成功地址的次数。

`Preview retry list` → `Retry failed recipient` → `Replay delivery`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Preview retry list` → `1 eligible · b@example.org`　·　Undo / 返回　`Close list`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 09. Errors and recovery](../../UX.md#09-errors-and-recovery)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L573) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L133) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L160) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L102)

</details>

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
