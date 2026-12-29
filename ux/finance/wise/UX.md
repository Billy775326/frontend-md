# Wise · Review a transfer quote

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md?plain=1#L376) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/wise/DESIGN.md?plain=1#L429)

**给参与者的任务**　原报价失效后收款额变了。请解释变动来自哪里，以及是否已经转出资金。

## 转账报价复核 · User decision

A sender reviewing a fictional quote wants to identify why a refresh changes the recipient amount.

**体验目标**　粗体并列两端金额，过期保留输入，更新费用后重新核对。

## Journey · 操作路径

**试走路径**　核对过期报价的算式，刷新后检查费用与到账额，再查看原报价。

`Show conversion math` → `Refresh expired quote` → `View expired quote`

After **Refresh expired quote** look for `€115.20` · After **View expired quote** look for `£97`.

## Transfer and evaluation · 迁移与验证

Ask what changed between the two fictional offers and whether funds moved. If someone attributes the difference to the unchanged rate or treats a review as a transfer, revise the fee explanation and the final message. 询问两次虚构报价发生了什么变化、是否已经汇款。若用户误以为汇率变动或复核等于转账，应调整费用说明与结果提示。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep quote expiry between the two bold amounts. Preserve the entered side while a replacement rate changes the other side and fee. See [amount, expiry and review states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/wise/DESIGN.md).

汇率过期保留原输入端，另端金额和费用重新复核。

## Design preservation · 视觉保护

Heavy display numbers and lime accents create a hierarchy for paired amounts.

Show sending and receiving amounts together with labeled fees and expiry. Require review of changed terms.

**Trade-off** — A single large rate can obscure the net amount.

## Review new terms

Break out the fee before exchange. After refresh, show the recipient delta against the expired quote and retain the send amount.

When a quote expires disable confirmation and retain the entered amount. A failed refresh leaves the expired status visible. Reconfirm any fee or exchange change with both currencies named.

**交互取舍**　先扣费再换算，更新报价后对照旧值标出到账差额，汇出金额不变。

## Expiry during review · 复核途中到期

1. Accept £5 through £9,999.99 with up to two decimal places and no grouping separators. Editing starts a fresh sample and clears earlier approval. Invalid input removes the computed result and review actions while preserving the draft.
2. Keep the sender amount unchanged on refresh. The local fixture alternates fees of £3 and £4 at a fixed 1.20 EUR per GBP. Subtract in pence first and round the recipient amount to euro cents. The UX comparison names the fee change and signed recipient difference.
3. An expired quote cannot be reviewed. A failed refresh retains the amount and expired status. Viewing an older quote is read-only for review purposes. Return to the latest quote before opening the review dialog.
4. Simulating expiry during review closes the dialog and focuses refresh. Review the next terms separately. Cancel or Escape returns to the review trigger. Mark reviewed records a local acknowledgment and never sends funds.

### 中文操作规则

1. 允许输入 5 至 9999.99 英镑，最多两位小数，不使用千位分隔符。编辑后重新开始样例并清除旧复核结果。输入无效时保留草稿，移除计算结果和复核操作。
2. 刷新时保留汇出金额。样例手续费在 3 和 4 英镑之间交替，每英镑固定兑换 1.20 欧元。先以便士为单位扣费，再将到账金额四舍五入至欧分。体验版说明费用变化及带正负号的到账差额。
3. 过期报价不可复核。刷新失败保留输入和过期状态。旧报价仅供对照，需返回最新报价才能打开复核弹窗。
4. 复核途中模拟到期会关闭弹窗并回焦刷新按钮。新条件需重新核对。取消或按 Escape 返回复核入口。标记已复核仅记录本地确认，不会转出资金。

[Example · 示例实现](../../../examples/gallery/wise.js) · [Browser checks · 浏览器验证](../../../tests/wise.mjs)

## Acceptance

Expire a quote during review. Preserve the entered amount and display revised terms before proceeding.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#wise`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Refresh expired quote** and check for **€115.20**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show conversion math**. Look for **£97 × 1.20**.
3. Use **Hide conversion** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-wise) · [Profile](../../../profiles/finance/wise.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
