# Coinbase · Review asset activity

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md)

**资产变动核对** — 白底按资产分组，待处理与已完成分开，凭据随同一标识更新。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/finance/coinbase/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-coinbase) · [Run locally · 离线试用](../../examples/gallery/README.md)

A wallet owner wants to reconcile a pending transfer with the settled balance exactly once.

**Same action · 同一步操作**　`Complete transfer` → `Settled balance · 8`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Coinbase · DESIGN.md](../../docs/gallery/coinbase-design.png)](../../docs/gallery/coinbase-design.png) | [![Coinbase · DESIGN.md + UX.md](../../docs/gallery/coinbase-design-ux.png)](../../docs/gallery/coinbase-design-ux.png) |

Reconcile the balance by transaction ID. Move the transfer from pending to settled only once and show the arithmetic on the receipt. 打开同一流水凭据，待入账金额单列，完成后核对余额只增加一次。

### Try it · 试一试

**给参与者的任务**　待处理的三单位到账后，账面有多少？为什么不能把收据金额再加一次？

**试走路径**　先看待处理凭据，完成转账模拟，核对同一编号和余额，再重放。

`View TR-907 receipt` → `Complete transfer` → `Replay pending status`

**Reset for a separate trial · 重置后另试**

**UX.md**　`View TR-907 receipt` → `Pending · 3 AUR`　·　Undo / 返回　`Close receipt`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L693) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L27) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L35) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L19)

</details>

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
