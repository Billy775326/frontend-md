# Revolut · Switch account balances

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md?plain=1#L421) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md?plain=1#L476)

**给参与者的任务**　正在共享屏幕，请换到旅行账户但别露出任何金额。如何确认没有进错账户？

## 多账户余额切换 · User decision

A traveler sharing a screen needs to switch accounts without disclosing balances or line amounts.

**体验目标**　彩色账户选择器配名称和币种，快速切换时余额与流水保持同一归属。

## Journey · 操作路径

**试走路径**　隐藏金额，切换欧元旅行账户，回到英镑账户再显示金额。

`Hide amounts` → `Travel · EUR` → `Daily · GBP` → `Reveal amounts`

After **Travel · EUR** look for `••••`.

## Transfer and evaluation · 迁移与验证

For a family dashboard redact dependent totals too. Inspect account names, currency and each visible transaction for leakage.

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Bind the colored account switcher to one balance and activity snapshot. Withhold the prior balance if the new account loads in stages.

余额和流水同属所选账户，分段加载时移除旧余额。

## Design preservation · 视觉保护

Saturated product colors against black offer distinct account surfaces.

Pair each colored selector with a currency code and account label. Update history and balance as one view.

**Trade-off** — Color-only account navigation makes similar accounts hard to tell apart.

## Keep balances private

Offer a discreet balance view while retaining account and currency labels. Keep amounts masked during account changes and restore the active ledger only.

Apply masking to accessible names and transaction rows as well as the summary. During an account switch suppress the prior balance until currency and ledger share an account ID.

**交互取舍**　在公共场合隐藏余额和流水金额，切换账户时继续隐藏，恢复后显示当前币种。

## Acceptance

Switch rapidly between two accounts and delay the first response. Its history cannot replace the second.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#revolut`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Travel · EUR** and check for **€820.00**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Hide amounts**. Look for **••••**.
3. Use **Reveal amounts** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-revolut) · [Profile](../../../profiles/finance/revolut.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
