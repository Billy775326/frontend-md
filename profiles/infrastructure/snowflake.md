# Snowflake · Inspect compute usage

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md)

**计算用量核对** — 冷灰分区按时间对齐用量，跨日峰值展开时标明日期和时区。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/snowflake/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-snowflake) · [Run locally · 离线试用](../../examples/gallery/README.md)

A warehouse analyst reconciling overnight usage needs to place a spike on the right local day.

**Same action · 同一步操作**　`Inspect spike` → `May 03`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Snowflake · DESIGN.md](../../docs/gallery/snowflake-design.png)](../../docs/gallery/snowflake-design.png) | [![Snowflake · DESIGN.md + UX.md](../../docs/gallery/snowflake-design-ux.png)](../../docs/gallery/snowflake-design-ux.png) |

Translate the whole cross-midnight interval to a single explicit offset. Keep the job ID and usage fixed while labels roll to the next date. 对整段跨日数据统一换算时区，日期随偏移更新，任务号和用量不变。

### Try it · 试一试

**给参与者的任务**　这次导入跨了午夜。东八区的同事要查哪天、几点的记录？用量会改变吗？

**试走路径**　展开跨日峰值，切到东八区再切回，核对时间变动和用量不变。

`Inspect spike` → `Use UTC+08` → `Return to UTC`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Use UTC+08` → `06:00`　·　Undo / 返回　`Return to UTC`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L469) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L208) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L262) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L153)

</details>

<!-- gallery:end -->

## Visual evidence

Sky-blue actions on white and cool gray bands keep section boundaries clear.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md?plain=1#L604) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md?plain=1#L669)

## Proposed interaction

Align usage intervals with warehouse names. Let a selected interval reveal contributing queries and units.

## Trade-off

An aggregate chart alone cannot explain a short spike.

## Acceptance case

Select a spike across midnight and verify both dates and the time zone in detail.
