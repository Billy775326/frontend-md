# Coinbase · Review asset activity

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md)

**资产变动核对** — 白底按资产分组，待处理与已完成分开，凭据随同一标识更新。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L693) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L27)

[Task UX.md · 专属规范](../../ux/finance/coinbase/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L35)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Coinbase · DESIGN.md](../../docs/gallery/coinbase-design.png)](../../docs/gallery/coinbase-design.png) | [![Coinbase · DESIGN.md + UX.md](../../docs/gallery/coinbase-design-ux.png)](../../docs/gallery/coinbase-design-ux.png) |

**UX.md**　`View TR-907 receipt` → `Pending · 3 AUR`　·　Undo / 返回　`Close receipt`

Reconcile the balance by transaction ID. Move the transfer from pending to settled only once and show the arithmetic on the receipt. 打开同一流水凭据，待入账金额单列，完成后核对余额只增加一次。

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
