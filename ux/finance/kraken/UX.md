# Kraken · Set a threshold alert

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md?plain=1#L92) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md?plain=1#L55)

**阈值提醒设置**　紫色突出当前条件，保存前用完整语句复核方向和阈值。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#kraken`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Below** and check for **falls below**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Test threshold**. Look for **$100 · No alert**.
3. Use **Close test** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-kraken) · [Profile](../../../profiles/finance/kraken.md) · [All UX specs](../../README.md#finance)
