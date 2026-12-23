# Coinbase · Review asset activity

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md)

**资产变动核对** — 白底按资产分组，待处理与已完成分开，凭据随同一标识更新。

## Visual evidence

White surfaces and a single blue accent leave room for transaction detail.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md?plain=1#L390) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md?plain=1#L437)

## Proposed interaction

Group activity by asset with unit and timestamp attached to every amount. Open a read-only receipt from the reference.

## Trade-off

Combining balances and pending changes into one number obscures status.

## Acceptance case

Open a pending item, then complete it in the fixture. The same reference updates once.
