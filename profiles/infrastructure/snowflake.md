# Snowflake · Inspect compute usage

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md)

**计算用量核对** — 冷灰分区按时间对齐用量，跨日峰值展开时标明日期和时区。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L469) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L208)

[Task UX.md · 专属规范](../../ux/infrastructure/snowflake/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L262)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Snowflake · DESIGN.md](../../docs/gallery/snowflake-design.png)](../../docs/gallery/snowflake-design.png) | [![Snowflake · DESIGN.md + UX.md](../../docs/gallery/snowflake-design-ux.png)](../../docs/gallery/snowflake-design-ux.png) |

**UX.md**　`Use UTC+08` → `06:00`　·　Undo / 返回　`Return to UTC`

Translate the whole cross-midnight interval to a single explicit offset. Keep the job ID and usage fixed while labels roll to the next date. 对整段跨日数据统一换算时区，日期随偏移更新，任务号和用量不变。

**Try · 试一试**　`Inspect spike` → `May 03`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-snowflake)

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
