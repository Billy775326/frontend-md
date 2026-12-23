# Wise · Review a transfer quote

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md)

**转账报价复核** — 粗体并列两端金额，过期保留输入，更新费用后重新核对。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L773) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L163)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Wise · DESIGN.md](../../docs/gallery/wise-design.png)](../../docs/gallery/wise-design.png) | [![Wise · DESIGN.md + UX.md](../../docs/gallery/wise-design-ux.png)](../../docs/gallery/wise-design-ux.png) |

Check conditions before acting. Show the result beside the same requirements. 先核对操作条件，执行后可回看相同条件。

**Try · 试一试**　`Refresh expired quote` → `€115.20`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-wise)

<!-- gallery:end -->

## Visual evidence

Heavy display numbers and lime accents create a hierarchy for paired amounts.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md?plain=1#L429)

## Proposed interaction

Show sending and receiving amounts together with labeled fees and expiry. Require review of changed terms.

## Trade-off

A single large rate can obscure the net amount.

## Acceptance case

Expire a quote during review. Preserve the entered amount and display revised terms before proceeding.
