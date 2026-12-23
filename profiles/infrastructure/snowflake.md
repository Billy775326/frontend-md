# Snowflake · Inspect compute usage

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md)

**计算用量核对** — 冷灰分区按时间对齐用量，跨日峰值展开时标明日期和时区。

## Visual evidence

Sky-blue actions on white and cool gray bands keep section boundaries clear.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md?plain=1#L604) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md?plain=1#L669)

## Proposed interaction

Align usage intervals with warehouse names. Let a selected interval reveal contributing queries and units.

## Trade-off

An aggregate chart alone cannot explain a short spike.

## Acceptance case

Select a spike across midnight and verify both dates and the time zone in detail.
