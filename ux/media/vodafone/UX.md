# Vodafone · Check mobile plan allowances

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md?plain=1#L427)

**通信套餐余量核对**　白底分列流量、分钟与漫游额度，各自显示单位和重置日期。

## Design fit

Large photographic headlines transition to white content bands for practical details.

Use distinct labeled meters for data, minutes and roaming. Keep the reset date adjacent to each allowance.

**Trade-off** — An aggregate percentage mixes unrelated units and periods.

## Preserve distinct units

Compare cycles as signed changes in each allowance’s own unit. Reverse the signs when the selected period changes.

Keep domestic and roaming data separate. On cycle changes replace every allowance and reset date together. A missing reading must show unavailable without decrementing any balance.

**交互取舍**　按各自单位计算与另一周期的差值，切换月份后同步翻转差值方向。

## Acceptance

Change billing period and verify each meter shows the right unit, date and remaining allowance.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vodafone`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **May cycle** and check for **Resets June 1**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare cycles**. Look for **−14 GB**.
3. Use **Single cycle** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vodafone) · [Profile](../../../profiles/media/vodafone.md) · [All UX specs](../../README.md#media)
