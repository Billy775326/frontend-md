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

Ask which day receives job 918 in UTC+08 and how much usage belongs to it. Counting the full hourly peak or losing the second interval would invalidate the chart. 请指出任务 918 在东八区归入哪一天、用量多少。若把整小时峰值算给它，或遗漏第二个区间，需要调整图表。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Label the peak interval on the cool usage axis. A range crossing midnight needs both dates and the reporting zone in the detail. See [usage and time-zone states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/snowflake/DESIGN.md).

峰值绑定时间区间，跨日同时标明两端日期和时区。

## Design preservation · 视觉保护

Sky-blue actions on white and cool gray bands keep section boundaries clear.

Align usage intervals with warehouse names. Let a selected interval reveal contributing queries and units.

**Trade-off** — An aggregate chart alone cannot explain a short spike.

## Disambiguate dates

Translate the whole cross-midnight interval to a single explicit offset. Keep the job ID and usage fixed while labels roll to the next date.

Show start and end dates when a job crosses midnight. Display offsets with repeated local times. If the selected timezone cannot resolve, use labeled UTC and retain the job ID.

**交互取舍**　对整段跨日数据统一换算时区，日期随偏移更新，任务号和用量不变。

## Metering across midnight · 跨日计量

1. Inspect spike opens import 918. Selecting a job changes its contribution in all three hours. Overview or Escape closes the detail and restores focus.
2. Compute the axis, endpoints and daily groups from the original UTC instants. Apply one fixed offset throughout. Preserve the open job and the 18-unit window total.
3. In this fictional meter each job accrues units uniformly. The import from 23:45 to 00:15 contributes three units on each UTC date. At UTC+08 the same six units fall on May 3 between 07:45 and 08:15.
4. When the simulated offset is unavailable, label every interval UTC and state why. Retry UTC+08 without resetting the selected job. These sample units do not represent a bill.

### 中文操作规则

1. 检查峰值时展开导入任务 918。选择其他任务时更新其在三个小时内的贡献。返回概览或按 Escape 关闭明细并恢复焦点。
2. 以原始 UTC 时间戳计算横轴、起止时刻和每日小计，整页使用同一固定偏移。保持所选任务和窗口总用量 18 不变。
3. 模拟计量按任务时间均匀分摊。23:45 至次日 00:15 的导入在两个 UTC 日期各占 3 单位。切到东八区后，同样的 6 单位归入 5 月 3 日 07:45 至 08:15。
4. 模拟偏移不可用时整页标明 UTC 并说明原因。重试东八区时保留所选任务。示例单位不代表真实账单。

[Example · 示例实现](../../../examples/gallery/snowflake.js) · [Browser checks · 浏览器验证](../../../tests/snowflake.mjs)

## Acceptance

Select a spike across midnight and verify both dates and the time zone in detail.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#snowflake`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect spike** and check for **May 03**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Use UTC+08**. Look for **06:00**.
3. Use **Return to UTC** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-snowflake) · [Profile](../../../profiles/infrastructure/snowflake.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
