# Oura · Review a daily trend

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md?plain=1#L418) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md?plain=1#L488)

**给参与者的任务**　周中有一天没有记录。你会把它解释为数值很低吗？说说这周覆盖了几天。

## 每日趋势回顾 · User decision

A wearer reviewing a week wants to tell a missing recording from a measured low point.

**体验目标**　大地色摘要联动日期，缺测保留断点并说明原因。

## Journey · 操作路径

**试走路径**　移除周三记录，查覆盖天数，恢复后检查空缺已填。

`Remove Wednesday` → `Check coverage` → `Restore reading`

After **Check coverage** look for `6 of 7` · After **Restore reading** look for `7 of 7`.

## Transfer and evaluation · 迁移与验证

Ask someone to compare the two Wednesdays. Record whether they call June 3 a low value and whether they exclude May 27 from the denominator. For sensor uptime, retain each expected interval even when the device sends nothing.

请参与者比较两个周三。观察是否把 6 月 3 日说成低值，或把 5 月 27 日排除在分母之外。迁移至传感器在线率时，没有上报的时段也要保留位置。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Keep the selected date on the chart while updating its summary. At a weekly scale every day can be a target. For a full year, group by month and provide a separate precise date selector. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/oura/DESIGN.md).

摘要随图表中的选中日期更新。周视图可逐日点击，全年视图应按月份分组并另设精确选日入口。

## Design preservation · 视觉保护

Cream and earth tones with a high-contrast serif support calm narrative summaries.

Link a short daily summary to its dated trend points. Show missing readings as gaps with an explanation.

**Trade-off** — A continuous line across missing days implies measurements that never happened.

## Keep gaps visible

Pair the visual week with a count of recorded days. Retain the missing day in the sequence and exclude it from coverage.

Give days full accessible names and announce missing readings in text. Never interpolate missing values into the recorded series. Recompute coverage after sync and retain the selected week.

**交互取舍**　用覆盖天数解释缺测，周三仍占原位置，缺失值不会按零计算。

## Weekly activity · 每周活动

1. Select any day by its column. Announce the full date and minutes or the absence of a reading. Left and Right step through the week. Home and End select Monday and Sunday.
2. Remove June 3 in the local sync simulation. Keep the selected day and all seven slots. June 3 now has no value. In UX, opening coverage shows 479 minutes across six days, or 79.8 minutes per recorded day.
3. Switch to the previous week without shifting the selected weekday. The zero on May 27 is recorded. Its week has 441 minutes across seven days, averaging 63.0 minutes. Returning to June preserves the gap.
4. Restore June 3. Its 84 minutes bring the total to 563 across seven days, averaging 80.4 minutes. An open coverage panel updates without a second request. Closing the panel retains the date.

### 中文操作规则

1. 选择日期柱，播报完整日期及分钟数或缺测状态。左右键逐日切换，Home 和 End 分别选择周一和周日。
2. 在本地同步模拟中移除 6 月 3 日，保留选中日期和七个位置。当天不再有数值。UX 版展开统计后，479 分钟按六天计算，日均 79.8 分钟。
3. 回看前一周时保留所选星期。5 月 27 日的零值属于有效记录，全周 441 分钟按七天计算，日均 63.0 分钟。返回六月仍保留缺测。
4. 恢复 6 月 3 日的 84 分钟，全周为 563 分钟，按七天计算，日均 80.4 分钟。已展开的统计直接更新，关闭后保留日期。

[Example · 示例实现](../../../examples/gallery/oura.js) · [Browser checks · 浏览器验证](../../../tests/oura.mjs)

## Acceptance

Remove one day from the fixture. The graph and text summary both identify the missing reading.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#oura`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Remove Wednesday** and check for **Wednesday missing**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check coverage**. Look for **7 of 7 days**.
3. Use **Close coverage** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-oura) · [Profile](../../../profiles/media/oura.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
