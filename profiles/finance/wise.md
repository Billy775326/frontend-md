# Wise · Review a transfer quote

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md)

**转账报价复核** — 粗体并列两端金额，过期保留输入，更新费用后重新核对。

## Visual evidence

Heavy display numbers and lime accents create a hierarchy for paired amounts.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md?plain=1#L429)

## Proposed interaction

Show sending and receiving amounts together with labeled fees and expiry. Require review of changed terms.

## Trade-off

A single large rate can obscure the net amount.

## Acceptance case

Expire a quote during review. Preserve the entered amount and display revised terms before proceeding.
