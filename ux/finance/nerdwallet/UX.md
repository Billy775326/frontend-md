# NerdWallet · Compare cost scenarios

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md?plain=1#L461) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md?plain=1#L543)

**费用方案比较**　薄荷色分区共享假设，调整周期后统一重算并展示明细。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#nerdwallet`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **12 months** and check for **12-month totals**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Calculate difference**. Look for **1 × $4 = $4**.
3. Use **Hide calculation** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-nerdwallet) · [Profile](../../../profiles/finance/nerdwallet.md) · [All UX specs](../../README.md#finance)
