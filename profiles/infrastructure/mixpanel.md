# Mixpanel · Investigate funnel drop-off

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md)

**漏斗流失分析** — 浅色刻度对齐漏斗步骤，切换人群后同步核对分母与时间窗。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Percentage without population · 百分比缺少人数与口径

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Mixpanel · Percentage without population](../../docs/gallery/mixpanel-before.png) | ![Mixpanel · Returning](../../docs/gallery/mixpanel-ui.png) | ![Mixpanel · 96 / 120](../../docs/gallery/mixpanel-ux.png) |

**Try · 试一试**　`Returning` → `96 / 120`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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
