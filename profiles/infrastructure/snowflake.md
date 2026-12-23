# Snowflake · Inspect compute usage

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md)

**计算用量核对** — 冷灰分区按时间对齐用量，跨日峰值展开时标明日期和时区。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Usage total hides the spike · 汇总用量掩盖短期峰值

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Snowflake · Usage total hides the spike](../../docs/gallery/snowflake-before.png) | ![Snowflake · Inspect spike](../../docs/gallery/snowflake-ui.png) | ![Snowflake · May 03](../../docs/gallery/snowflake-ux.png) |

**Try · 试一试**　`Inspect spike` → `May 03`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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
