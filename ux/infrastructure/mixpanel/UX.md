# Mixpanel · Investigate funnel drop-off

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md?plain=1#L490) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md?plain=1#L554)

**给参与者的任务**　回访人群的完成率基于多少访客？请解释分母和时间窗，再对比新访客。

## 漏斗流失分析 · User decision

A growth analyst needs to compare abandonment across cohorts of unequal sizes.

**体验目标**　浅色刻度对齐漏斗步骤，切换人群后同步核对分母与时间窗。

## Journey · 操作路径

**试走路径**　看流失人数，切换到回访用户，核对七天窗口和分母，再切回。

`Show drop-offs` → `Returning` → `New visitors`

After **Returning** look for `96 / 120` · After **New visitors** look for `240 before start`.

## Transfer and evaluation · 迁移与验证

For enrollment funnels separate visitors and sessions. Ask for the count behind the rate and note any inherited denominator.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Bind cohort and time window to the full funnel. If a step uses a different denominator, annotate that step before comparing conversion.

人群和时间窗控制整条漏斗，异分母在步骤处说明。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#mixpanel`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Returning** and check for **96 / 120**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show drop-offs**. Look for **240 before start**.
3. Use **Hide drop-offs** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-mixpanel) · [Profile](../../../profiles/infrastructure/mixpanel.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
