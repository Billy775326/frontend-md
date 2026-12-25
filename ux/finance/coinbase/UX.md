# Coinbase · Review asset activity

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md?plain=1#L390) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/coinbase/DESIGN.md?plain=1#L437)

**给参与者的任务**　待处理的三单位到账后，账面有多少？为什么不能把收据金额再加一次？

## 资产变动核对 · User decision

A wallet owner wants to reconcile a pending transfer with the settled balance exactly once.

**体验目标**　白底按资产分组，待处理与已完成分开，凭据随同一标识更新。

## Journey · 操作路径

**试走路径**　先看待处理凭据，完成转账模拟，核对同一编号和余额，再重放。

`View TR-907 receipt` → `Complete transfer` → `Replay pending status`

After **Complete transfer** look for `Settled balance · 8` · After **Replay pending status** look for `Pending · 3 AUR`.

## Transfer and evaluation · 迁移与验证

For reward credits reconcile by transaction ID. Ask whether the same three units should be added again.

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Update one pending asset receipt in place. A separate settlement identifier needs a linked history so duplicate-looking amounts stay distinguishable.

同一凭据原位更新，独立结算号需关联历史。

## Design preservation · 视觉保护

White surfaces and a single blue accent leave room for transaction detail.

Group activity by asset with unit and timestamp attached to every amount. Open a read-only receipt from the reference.

**Trade-off** — Combining balances and pending changes into one number obscures status.

## Reconcile pending activity

Reconcile the balance by transaction ID. Move the transfer from pending to settled only once and show the arithmetic on the receipt.

Key the receipt and balance adjustment to one transfer reference. A duplicate completion must have no second effect. An unknown status requires refresh before another action.

**交互取舍**　打开同一流水凭据，待入账金额单列，完成后核对余额只增加一次。

## Acceptance

Open a pending item, then complete it in the fixture. The same reference updates once.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#coinbase`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Complete transfer** and check for **Settled balance · 8**.
2. Reset, select **DESIGN.md + UX.md**, then choose **View TR-907 receipt**. Look for **Pending · 3 AUR**.
3. Use **Close receipt** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-coinbase) · [Profile](../../../profiles/finance/coinbase.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
