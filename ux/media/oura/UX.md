# Oura · Review a daily trend

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md?plain=1#L418) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md?plain=1#L488)

**每日趋势回顾**　大地色摘要联动日期，缺测保留断点并说明原因。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#oura`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Remove Wednesday** and check for **Wednesday missing**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check coverage**. Look for **7 of 7 days**.
3. Use **Close coverage** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-oura) · [Profile](../../../profiles/media/oura.md) · [All UX specs](../../README.md#media)
