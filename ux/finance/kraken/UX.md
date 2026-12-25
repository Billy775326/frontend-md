# Kraken · Set a threshold alert

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md?plain=1#L92) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md?plain=1#L55)

**给参与者的任务**　只想在价格严格跌破阈值时收到提醒。刚好等于阈值会怎样？

## 阈值提醒设置 · User decision

A user drafting a simulated price alert needs to understand strict inequality at the threshold.

**体验目标**　紫色突出当前条件，保存前用完整语句复核方向和阈值。

## Journey · 操作路径

**试走路径**　切成低于条件，测试临界值，再切成高于，核对等于阈值时的结果。

`Below` → `Test threshold` → `Above`

After **Test threshold** look for `No alert` · After **Above** look for `No alert`.

## Transfer and evaluation · 迁移与验证

For inventory alarms state equality explicitly. Ask whether exactly 100 triggers either rule and watch for direction mistakes.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Put a readable threshold sentence beneath the purple direction selector. Recompute its wording after a unit change before enabling save.

阈值方向写成完整语句，换单位后再核对。

## Design preservation · 视觉保护

Purple emphasis on white gives the active rule a clear focal point.

Group instrument, direction and threshold into a readable condition. Preview the alert sentence before saving.

**Trade-off** — An isolated numeric input leaves the comparison direction ambiguous.

## Check direction before activation

Test the direction with prices on either side of the threshold and at equality. Keep the test separate from enabling notifications.

Describe asset, direction, currency and threshold in one sentence. Reject invalid amounts inline. Previewing never enables delivery and changing direction resets any prior confirmation.

**交互取舍**　用低于、等于和高于阈值的三个样本验证方向，测试不会启用通知。

## Acceptance

Change above to below and verify the preview and saved rule match.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#kraken`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Below** and check for **falls below**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Test threshold**. Look for **$100 · No alert**.
3. Use **Close test** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-kraken) · [Profile](../../../profiles/finance/kraken.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
