# Mixpanel · Investigate funnel drop-off

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md)

**漏斗流失分析** — 浅色刻度对齐漏斗步骤，切换人群后同步核对分母与时间窗。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L397) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L95)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mixpanel · DESIGN.md](../../docs/gallery/mixpanel-design.png)](../../docs/gallery/mixpanel-design.png) | [![Mixpanel · DESIGN.md + UX.md](../../docs/gallery/mixpanel-design-ux.png)](../../docs/gallery/mixpanel-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Returning` → `96 / 120`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-mixpanel)

<!-- gallery:end -->

## Visual evidence

Fine pale rules and restrained gray pills support a sequence of analytical decisions.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md?plain=1#L490) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md?plain=1#L554)

## Proposed interaction

Put cohort controls over aligned funnel steps. Selecting a drop reveals its denominator and time window.

## Trade-off

An isolated percentage card hides the population being counted.

## Acceptance case

Change cohorts and verify both numerator and denominator refresh before comparison.
