# PayPal · Check a payment request

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/paypal/DESIGN.md)

**收款请求核对** — 大号金额紧邻币种和请求方，同额请求在窄屏也能区分。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Equal amounts lack identity · 相同金额缺少请求方

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![PayPal · Equal amounts lack identity](../../docs/gallery/paypal-before.png) | ![PayPal · Request 92](../../docs/gallery/paypal-ui.png) | ![PayPal · Rina Patel](../../docs/gallery/paypal-ux.png) |

**Try · 试一试**　`Request 92` → `Rina Patel`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-finance)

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
