# NerdWallet · Compare cost scenarios

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md?plain=1#L461) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md?plain=1#L543)

**给参与者的任务**　按同样的使用假设，两档方案全年相差多少？请说明它和单月差额的关系。

## 费用方案比较 · User decision

A reader comparing sample plans needs to tell a monthly gap from a full-year difference.

**体验目标**　薄荷色分区共享假设，调整周期后统一重算并展示明细。

## Journey · 操作路径

**试走路径**　展开月差额，切换十二个月，核对年差额后回到单月。

`Calculate difference` → `12 months` → `1 month`

After **12 months** look for `$48` · After **1 month** look for `$4`.

## Transfer and evaluation · 迁移与验证

For utility estimates fix usage and period together. Ask the reader to calculate the annual difference independently.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Place the period control above all mint comparison groups. Split the results when an offer cannot be calculated over that term.

周期统一控制比较组，不支持该期限的方案单列。

## Design preservation · 视觉保护

A green hierarchy and mint sections support a transition from explanation to comparison.

Share one set of assumptions across options and expose the cost breakdown under each total.

**Trade-off** — Separate calculators can silently compare different periods.

## Compare a common period

Compare the difference using the same term for both plans. Include the multiplier so switching periods cannot hide a change of units.

Label recurring and one-time costs separately. When a value is missing suspend comparisons that depend on it. Preserve plan order and period when switching to stacked results.

**交互取舍**　两方案按同一周期算差额，同时列出月差额和月份乘数。

## Acceptance

Change the period and verify all displayed totals use the same interval and units.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nerdwallet`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **12 months** and check for **12-month totals**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Calculate difference**. Look for **1 × $4 = $4**.
3. Use **Hide calculation** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nerdwallet) · [Profile](../../../profiles/finance/nerdwallet.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
