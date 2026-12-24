# Mixpanel · Investigate funnel drop-off

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mixpanel/DESIGN.md)

**漏斗流失分析** — 浅色刻度对齐漏斗步骤，切换人群后同步核对分母与时间窗。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/mixpanel/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-mixpanel) · [Run locally · 离线试用](../../examples/gallery/README.md)

A growth analyst needs to compare abandonment across cohorts of unequal sizes.

**Same action · 同一步操作**　`Returning` → `96 / 120`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mixpanel · DESIGN.md](../../docs/gallery/mixpanel-design.png)](../../docs/gallery/mixpanel-design.png) | [![Mixpanel · DESIGN.md + UX.md](../../docs/gallery/mixpanel-design-ux.png)](../../docs/gallery/mixpanel-design-ux.png) |

Show loss at each transition alongside overall conversion. Recalculate drop-offs from the selected cohort within the same seven days. 按漏斗相邻步骤计算流失人数，切换访客群后分母和流失值一起变化。

### Try it · 试一试

**给参与者的任务**　回访人群的完成率基于多少访客？请解释分母和时间窗，再对比新访客。

**试走路径**　看流失人数，切换到回访用户，核对七天窗口和分母，再切回。

`Show drop-offs` → `Returning` → `New visitors`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show drop-offs` → `240 before start`　·　Undo / 返回　`Hide drop-offs`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L397) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L95) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L115) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L67)

</details>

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
