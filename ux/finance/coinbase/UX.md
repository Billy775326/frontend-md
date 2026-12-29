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

Ask a reader why two equal amounts belong to different receipts and whether a delayed event changes the confirmed total. Check for double counting after a duplicate completion and for confusion between unknown and pending states. 请参与者解释两笔相同金额对应的不同凭据，判断迟到通知会不会改变已确认总额。观察是否重复计入同一笔入账或混淆待处理与状态未知。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Update one pending asset receipt in place. A separate settlement identifier needs a linked history so duplicate-looking amounts stay distinguishable. See [balance, receipt and recovery states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/coinbase/DESIGN.md).

同一凭据原位更新，独立结算号需关联历史。

## Design preservation · 视觉保护

White surfaces and a single blue accent leave room for transaction detail.

Group activity by asset with unit and timestamp attached to every amount. Open a read-only receipt from the reference.

**Trade-off** — Combining balances and pending changes into one number obscures status.

## Reconcile pending activity

Reconcile the balance by transaction ID. Move the transfer from pending to settled only once and show the arithmetic on the receipt.

Key the receipt and balance adjustment to one transfer reference. A duplicate completion must have no second effect. An unknown status requires refresh before another action.

**交互取舍**　打开同一流水凭据，待入账金额单列，完成后核对余额只增加一次。

## Reconcile the receipt · 凭据核对

1. Start with 2 AUR and one confirmed incoming transfer of 3 AUR, TR-906. Keep the equal-sized TR-907 outside the 5 AUR balance until confirmed. The two receipts can open independently.
2. Update TR-907 in place. Include each confirmed ID once in chronological settlement order. Show the time, earlier balance, change and resulting balance on that receipt. Keep the earlier receipt unchanged.
3. Lose confirmation leaves the last known amount at 5 AUR. Show an unknown state and require Refresh status before another simulation action. In this fixture, refresh returns the confirmed transfer.
4. Count repeated completions as ignored events. Replaying the older pending notice records it in history and keeps TR-907 complete. Only Restart simulation returns the fixture to its initial state.
5. Closing a receipt with its control or Escape restores focus to the same reference. Wallet details preserve the open receipts and current status. All transfers are local fictional events.

### 中文操作规则

1. 初始 2 AUR 加已确认的 TR-906 入账 3 AUR。金额相同的 TR-907 在确认前不计入这 5 AUR。两张收据可独立展开。
2. 原位更新 TR-907，按结算顺序每个已确认编号只计一次。收据列出时间、原余额、变动与结果，早先收据保持不变。
3. 模拟确认丢失时保留最近已知的 5 AUR，显示状态未知，刷新前暂停其他模拟操作。本例刷新后得到已确认的流水。
4. 重复完成通知只累计忽略次数。重放早先的待处理通知时将其放入历史，TR-907 仍为已完成。只有重启模拟才恢复初始状态。
5. 通过按钮或 Escape 收起收据，焦点返回同一编号。查看钱包说明时保留已展开的收据和当前状态。所有流水都是本地虚构事件。

[Example · 示例实现](../../../examples/gallery/coinbase.js) · [Browser checks · 浏览器验证](../../../tests/coinbase.mjs)

## Acceptance

Open a pending item, then complete it in the fixture. The same reference updates once.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#coinbase`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Complete transfer** and check for **Settled balance · 8**.
2. Reset, select **DESIGN.md + UX.md**, then choose **View TR-907 receipt**. Look for **Pending · 3 AUR**.
3. Use **Close receipt** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-coinbase) · [Profile](../../../profiles/finance/coinbase.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
