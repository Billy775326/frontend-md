# Snowflake · Inspect compute usage

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md?plain=1#L604) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md?plain=1#L669)

**计算用量核对**　冷灰分区按时间对齐用量，跨日峰值展开时标明日期和时区。

## Design fit

Sky-blue actions on white and cool gray bands keep section boundaries clear.

Align usage intervals with warehouse names. Let a selected interval reveal contributing queries and units.

**Trade-off** — An aggregate chart alone cannot explain a short spike.

## Disambiguate dates

Translate the whole cross-midnight interval to a single explicit offset. Keep the job ID and usage fixed while labels roll to the next date.

Show start and end dates when a job crosses midnight. Display offsets with repeated local times. If the selected timezone cannot resolve, use labeled UTC and retain the job ID.

**交互取舍**　对整段跨日数据统一换算时区，日期随偏移更新，任务号和用量不变。

## Acceptance

Select a spike across midnight and verify both dates and the time zone in detail.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#snowflake`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Inspect spike** and check for **May 03**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use UTC+08**. Look for **06:00**.
3. Use **Return to UTC** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-snowflake) · [Profile](../../../profiles/infrastructure/snowflake.md) · [All UX specs](../../README.md#infrastructure)
