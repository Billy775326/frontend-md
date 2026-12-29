# NerdWallet · Compare cost scenarios

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md?plain=1#L461) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md?plain=1#L543)

**给参与者的任务**　按同样的使用假设，两档方案全年相差多少？请说明它和单月差额的关系。

## 费用方案比较 · User decision

A reader comparing sample plans needs to tell a monthly gap from a full-year difference.

**体验目标**　薄荷色分区共享假设，调整周期后统一重算并展示明细。

## Journey · 操作路径

**试走路径**　展开月差额，切换十二个月，核对年差额后回到单月。

`Show calculation` → `12 months` → `1 month`

After **12 months** look for `$48` · After **1 month** look for `$4`.

## Transfer and evaluation · 迁移与验证

Ask which sample plan costs less for one seat with an export after one month and after a year. If a reader multiplies the export charge by twelve or misses the reversal, make the one-time term more prominent. 请读者判断单人含导出时，单月和全年哪一档费用更低。若读者把导出费乘以十二或没发现结果反转，就需进一步突出一次性费用。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Place the period control above all mint comparison groups. Split the results when an offer cannot be calculated over that term. See [rate, disclosure and net cost states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/nerdwallet/DESIGN.md).

周期统一控制比较组，不支持该期限的方案单列。

## Design preservation · 视觉保护

A green hierarchy and mint sections support a transition from explanation to comparison.

Share one set of assumptions across options and expose the cost breakdown under each total.

**Trade-off** — Separate calculators can silently compare different periods.

## Compare a common period

Compare the difference using the same term for both plans. Include the multiplier so switching periods cannot hide a change of units.

Label recurring and one-time costs separately. When a value is missing suspend comparisons that depend on it. Preserve plan order and period when switching to stacked results.

**交互取舍**　两方案按同一周期算差额，同时列出月差额和月份乘数。

## Team subscriptions · 团队订阅

1. Apply one period, seat count and export choice to both plans. The first seat costs $12 per month on A and $16 on B. Each extra seat costs $6 or $4, respectively. Charge A $18 once for a requested export. B includes it.
2. Keep A above B. Allow both breakdowns to remain open. Update all values together when an assumption changes. Preserve the open rows and selections when returning from Assumptions.
3. In the UX edition show the lower cost or a tie beside the assumptions. Show calculation separates monthly B minus A, the recurring difference times the month count and the one-time difference. A negative net means B costs less.
4. If the B base rate is missing, keep the known charges and A total. Remove the B total, previous comparison and all dependent arithmetic. Restoring the rate uses the current choices. Escape closes the focused disclosure and preserves its focus.

### 中文操作规则

1. 两档共用一个周期、人数和导出选项。A、B 首个席位的月费分别为 12 和 16 美元，每个额外席位月费分别为 6 和 4 美元。需要导出时 A 只收一次 18 美元，B 已包含导出。
2. A 始终在 B 上方。两档明细可同时展开。修改共同条件后一起更新数值，从假设说明返回时保留选项和展开内容。
3. 体验版在共同条件旁显示费用较低的一档或同价结果。展开算式后分列 B 减 A 的月差额、乘以月数的经常性差额与一次性差额。净差额为负表示 B 费用更低。
4. B 基础费率缺失时保留已知费用及 A 总额，移除 B 总额、上次比较结论及依赖缺失值的计算。恢复费率时按当前选择重算。按 Escape 收起焦点所在的明细并保留焦点。

[Example · 示例实现](../../../examples/gallery/nerdwallet.js) · [Browser checks · 浏览器验证](../../../tests/nerdwallet.mjs)

## Acceptance

Change the period and verify all displayed totals use the same interval and units.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nerdwallet`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **12 months** and check for **12-month totals**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show calculation**. Look for **1 × $4 = $4**.
3. Use **Hide calculation** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nerdwallet) · [Profile](../../../profiles/finance/nerdwallet.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
