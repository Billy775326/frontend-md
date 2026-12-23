# Coinbase · Review asset activity

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md)

**资产变动核对** — 白底按资产分组，待处理与已完成分开，凭据随同一标识更新。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Pending and settled are combined · 待入账金额混入余额

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Coinbase · Pending and settled are combined](../../docs/gallery/coinbase-before.png) | ![Coinbase · Complete transfer](../../docs/gallery/coinbase-ui.png) | ![Coinbase · Settled balance · 8](../../docs/gallery/coinbase-ux.png) |

**Try · 试一试**　`Complete transfer` → `Settled balance · 8`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-coinbase)

<!-- gallery:end -->

## Visual evidence

White surfaces and a single blue accent leave room for transaction detail.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md?plain=1#L390) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md?plain=1#L437)

## Proposed interaction

Group activity by asset with unit and timestamp attached to every amount. Open a read-only receipt from the reference.

## Trade-off

Combining balances and pending changes into one number obscures status.

## Acceptance case

Open a pending item, then complete it in the fixture. The same reference updates once.
