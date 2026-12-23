# Wise · Review a transfer quote

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md)

**转账报价复核** — 粗体并列两端金额，过期保留输入，更新费用后重新核对。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Rate alone hides the amount received · 只显示汇率看不到实收金额

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Wise · Rate alone hides the amount received](../../docs/gallery/wise-before.png) | ![Wise · Refresh expired quote](../../docs/gallery/wise-ui.png) | ![Wise · €115.20](../../docs/gallery/wise-ux.png) |

**Try · 试一试**　`Refresh expired quote` → `€115.20`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-finance)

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
