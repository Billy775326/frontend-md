# PayPal · Check a payment request

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md)

**收款请求核对** — 大号金额紧邻币种和请求方，同额请求在窄屏也能区分。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/finance/paypal/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-paypal) · [Run locally · 离线试用](../../examples/gallery/README.md)

A recipient has two equal requests and must find the one for train tickets by requester and ID.

**Same action · 同一步操作**　`Request 92` → `Rina Patel`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![PayPal · DESIGN.md](../../docs/gallery/paypal-design.png)](../../docs/gallery/paypal-design.png) | [![PayPal · DESIGN.md + UX.md](../../docs/gallery/paypal-design-ux.png)](../../docs/gallery/paypal-design-ux.png) |

Resolve equal amounts by requester and purpose. Show the selected request ID with the currency in the review step, including on phones. 同额请求在复核时把姓名、用途、请求号和币种一起展示，避免选错人。

### Try it · 试一试

**给参与者的任务**　两个请求金额相同。找出那笔车票请求，核对请求人和编号，先不付款。

**试走路径**　先核对 91 的请求人，切到 92 找出车票，再回到原请求。

`Verify requester` → `Request 92` → `Request 91`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Verify requester` → `Evan Park · #91`　·　Undo / 返回　`Close verification`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L733) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L91) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L127) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L71)

</details>

<!-- gallery:end -->

## Visual evidence

Bold black type on white makes a single amount prominent against occasional colored sections.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md?plain=1#L442)

## Proposed interaction

Keep requester identity, currency and purpose adjacent to the amount. Separate declining from continuing.

## Trade-off

An oversize amount alone can hide a mistaken recipient.

## Acceptance case

Review two requests for the same amount. Their identities and references remain distinguishable at mobile width.
