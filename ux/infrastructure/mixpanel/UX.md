# Mixpanel · Investigate funnel drop-off

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md?plain=1#L490) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md?plain=1#L554)

**漏斗流失分析**　浅色刻度对齐漏斗步骤，切换人群后同步核对分母与时间窗。

## Design fit

Fine pale rules and restrained gray pills support a sequence of analytical decisions.

Put cohort controls over aligned funnel steps. Selecting a drop reveals its denominator and time window.

**Trade-off** — An isolated percentage card hides the population being counted.

## Guard cohort comparisons

Show loss at each transition alongside overall conversion. Recalculate drop-offs from the selected cohort within the same seven days.

Show cohort size and time window above the first step. A zero denominator means conversion is unavailable. Keep raw counts alongside percentages even when steps stack.

**交互取舍**　按漏斗相邻步骤计算流失人数，切换访客群后分母和流失值一起变化。

## Acceptance

Change cohorts and verify both numerator and denominator refresh before comparison.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mixpanel`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Returning** and check for **96 / 120**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show drop-offs**. Look for **240 before start**.
3. Use **Hide drop-offs** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mixpanel) · [Profile](../../../profiles/infrastructure/mixpanel.md) · [All UX specs](../../README.md#infrastructure)
