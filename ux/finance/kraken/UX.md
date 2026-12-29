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

Ask someone to predict the result at exactly 100 and one cent on either side. Then switch currencies while reviewing and ask which rule is currently saved. A mistaken answer about equality or delivery would call for clearer wording. 请参与者预测恰好 100 以及两侧各一分的结果，再在复核时切换币种，指出当前保存的规则。若误判等值或通知状态，需要重新检查文案。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Put a readable threshold sentence beneath the purple direction selector. Recompute its wording after a unit change before enabling save. See [draft, comparison and saved rule states](https://github.com/Billy775326/frontend-md/blob/main/ux/finance/kraken/DESIGN.md).

阈值方向写成完整语句，换单位后再核对。

## Design preservation · 视觉保护

Purple emphasis on white gives the active rule a clear focal point.

Group instrument, direction and threshold into a readable condition. Preview the alert sentence before saving.

**Trade-off** — An isolated numeric input leaves the comparison direction ambiguous.

## Check direction before activation

Test the direction with prices on either side of the threshold and at equality. Keep the test separate from enabling notifications.

Describe asset, direction, currency and threshold in one sentence. Reject invalid amounts inline. Previewing never enables delivery and changing direction resets any prior confirmation.

**交互取舍**　用低于、等于和高于阈值的三个样本验证方向，测试不会启用通知。

## Test strict comparisons · 测试严格比较

1. Keep a separate draft per quote currency. Change the currency label and preview together. The first EUR draft is blank. Switching back restores the USD amount without conversion.
2. Accept 0.01 through 999999.99 with up to two decimal places. Preserve invalid input, remove stale test results, explain the range at the field and block review until corrected.
3. Derive samples from the threshold in integer cents. Test one cent lower, one cent higher and exactly equal. Equality never triggers either direction. Sample selection and opening the boundary test leave the saved rule untouched.
4. Preview the instrument, direction, amount and currency together. Changing a condition ends the current confirmation. Cancel or Escape returns to review. Explicit save replaces the one local rule. Keep focus on the result.
5. Allow undo after removal until a new save. The example keeps the rule in page memory. It does not request notification permission, fetch quotes or deliver alerts.

### 中文操作规则

1. 每个报价币种分别保存草稿。币种标签和预览同步更新。首次切到欧元时金额为空，切回美元恢复原值，不做换算。
2. 金额范围为 0.01 至 999999.99，最多两位小数。输入无效时保留原文，清除旧测试结果，在字段旁说明范围，修正前暂停复核。
3. 按整数分生成低一分、高一分和相等的三个样本。两个方向在等值时都不触发。选择样本或展开边界测试不会改变已保存规则。
4. 同时预览标的、方向、金额和币种。改变条件后结束当前确认。取消或按 Escape 返回复核入口。明确保存后才替换唯一的本地规则，焦点移到保存结果。
5. 删除后在下一次保存之前允许撤销。规则只保留在页面内存中。示例不会请求通知权限、获取行情或发送提醒。

[Example · 示例实现](../../../examples/gallery/kraken.js) · [Browser checks · 浏览器验证](../../../tests/kraken.mjs)

## Acceptance

Change above to below and verify the preview and saved rule match.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#kraken`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Below** and check for **falls below**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Test threshold**. Look for **$100 · No alert**.
3. Use **Close test** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-kraken) · [Profile](../../../profiles/finance/kraken.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
