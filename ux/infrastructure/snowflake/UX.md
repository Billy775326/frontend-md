# Snowflake · Inspect compute usage

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md?plain=1#L604) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/snowflake/DESIGN.md?plain=1#L669)

**给参与者的任务**　这次导入跨了午夜。东八区的同事要查哪天、几点的记录？用量会改变吗？

## 计算用量核对 · User decision

A warehouse analyst reconciling overnight usage needs to place a spike on the right local day.

**体验目标**　冷灰分区按时间对齐用量，跨日峰值展开时标明日期和时区。

## Journey · 操作路径

**试走路径**　展开跨日峰值，切到东八区再切回，核对时间变动和用量不变。

`Inspect spike` → `Use UTC+08` → `Return to UTC`

After **Use UTC+08** look for `07:45` · After **Return to UTC** look for `May 03`.

## Transfer and evaluation · 迁移与验证

For shift logs preserve the underlying instant. Ask which reporting day receives the peak in each zone.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Label the peak interval on the cool usage axis. A range crossing midnight needs both dates and the reporting zone in the detail.

峰值绑定时间区间，跨日同时标明两端日期和时区。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#snowflake`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect spike** and check for **May 03**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use UTC+08**. Look for **06:00**.
3. Use **Return to UTC** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-snowflake) · [Profile](../../../profiles/infrastructure/snowflake.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
