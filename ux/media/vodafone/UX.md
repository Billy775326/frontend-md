# Vodafone · Check mobile plan allowances

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md?plain=1#L427)

**给参与者的任务**　查五月可用的漫游流量。它与本地流量、通话额度各用什么单位，何时重置？

## 通信套餐余量核对 · User decision

A subscriber comparing cycles wants to distinguish remaining roaming data from domestic allowance.

**体验目标**　白底分列流量、分钟与漫游额度，各自显示单位和重置日期。

## Journey · 操作路径

**试走路径**　切到五月，查看两期差异，再回四月核对变化方向和单位。

`May cycle` → `Compare cycles` → `April cycle`

After **Compare cycles** look for `+14 GB` · After **April cycle** look for `−14 GB`.

## Transfer and evaluation · 迁移与验证

For cloud quotas keep units and renewal dates with each meter. Ask for roaming only and listen for the domestic value.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep each allowance beside its own unit and renewal date. Shared family limits need a separate group before individual totals can be read.

各额度独立标明单位和重置日期，家庭共享额度另列。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vodafone`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **May cycle** and check for **Resets June 1**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare cycles**. Look for **−14 GB**.
3. Use **Single cycle** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vodafone) · [Profile](../../../profiles/media/vodafone.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
