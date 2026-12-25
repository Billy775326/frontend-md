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

For sensor uptime preserve gaps on the time axis. Ask whether Wednesday had a measured value or no sample.

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Let the selected date identify the earthy summary and chart point. Missing measurements need a gap and reason even when neighboring days have values.

日期联动摘要与图点，缺测处断开并说明。

## Design preservation · 视觉保护

Cream and earth tones with a high-contrast serif support calm narrative summaries.

Link a short daily summary to its dated trend points. Show missing readings as gaps with an explanation.

**Trade-off** — A continuous line across missing days implies measurements that never happened.

## Keep gaps visible

Pair the visual week with a count of recorded days. Retain the missing day in the sequence and exclude it from coverage.

Give days full accessible names and announce missing readings in text. Never interpolate missing values into the recorded series. Recompute coverage after sync and retain the selected week.

**交互取舍**　用覆盖天数解释缺测，周三仍占原位置，缺失值不会按零计算。

## Acceptance

Remove one day from the fixture. The graph and text summary both identify the missing reading.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#oura`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Remove Wednesday** and check for **Wednesday missing**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check coverage**. Look for **7 of 7 days**.
3. Use **Close coverage** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-oura) · [Profile](../../../profiles/media/oura.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
