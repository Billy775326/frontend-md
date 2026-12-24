# Wise · Review a transfer quote

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md)

**转账报价复核** — 粗体并列两端金额，过期保留输入，更新费用后重新核对。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/finance/wise/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-wise) · [Run locally · 离线试用](../../examples/gallery/README.md)

A sender reviewing a fictional quote wants to identify why a refresh changes the recipient amount.

**Same action · 同一步操作**　`Refresh expired quote` → `€115.20`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Wise · DESIGN.md](../../docs/gallery/wise-design.png)](../../docs/gallery/wise-design.png) | [![Wise · DESIGN.md + UX.md](../../docs/gallery/wise-design-ux.png)](../../docs/gallery/wise-design-ux.png) |

Break out the fee before exchange. After refresh, show the recipient delta against the expired quote and retain the send amount. 先扣费再换算，更新报价后对照旧值标出到账差额，汇出金额不变。

### Try it · 试一试

**给参与者的任务**　原报价失效后收款额变了。请解释变动来自哪里，以及是否已经转出资金。

**试走路径**　核对过期报价的算式，刷新后检查费用与到账额，再查看原报价。

`Show conversion math` → `Refresh expired quote` → `View expired quote`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show conversion math` → `£97 × 1.20`　·　Undo / 返回　`Hide conversion`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L773) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L163) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L226) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L116)

</details>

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
