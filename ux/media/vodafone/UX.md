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

For storage and compute plans, ask which metric improved on the same day of each period. Check whether readers mistake a balance increase for extra usage or a delayed report for zero use.

在存储和算力套餐中比较两个周期同一天的指标，观察读者是否把余量增加当成用量增加，或把报告延迟当成零用量。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Align each balance with its own baseline and reset date. Compare at the same point in each cycle. Split family pools from individual balances before subtracting. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/vodafone/DESIGN.md).

各项余量对应自己的基准和重置日期。按相同周期进度比较，家庭共享池与个人额度分开计算。

## Design preservation · 视觉保护

Large photographic headlines transition to white content bands for practical details.

Use distinct labeled meters for data, minutes and roaming. Keep the reset date adjacent to each allowance.

**Trade-off** — An aggregate percentage mixes unrelated units and periods.

## Preserve distinct units

Compare cycles as signed changes in each allowance’s own unit. Reverse the signs when the selected period changes.

Keep domestic and roaming data separate. On cycle changes replace every allowance and reset date together. A missing reading must show unavailable without decrementing any balance.

**交互取舍**　按各自单位计算与另一周期的差值，切换月份后同步翻转差值方向。

## Read a billing snapshot · 核对账期快照

1. Both snapshots cover days 1–15. Switching month updates remaining amounts, included totals, breakdowns and reset dates together. Retain each open breakdown and focus on the selected month.
2. Subtract the other month’s remaining balance from the selected month’s balance. Reverse all signs when switching. Keep GB and minutes separate and never add domestic and roaming data.
3. Zero reported usage leaves the whole allowance available. Simulating a partner delay removes only the affected roaming meter, breakdown numbers and difference. The other month can still show its own verified reading.
4. Name the delayed month on retry. Recompute the affected values in place without changing the selected month, expanded details or comparison direction. The delay and recovery use local records.

### 中文操作规则

1. 两期快照均覆盖 1 至 15 日。切换月份时一起更新余量、总量、用量明细和重置日，保留展开项，焦点停在选中月份。
2. 当前月余量减去另一个月余量，切换月份后反转符号。GB 与分钟分别核算，本地和漫游流量不相加。
3. 已知用量为零时保留全部额度。模拟运营商延迟时只撤下受影响的漫游进度条、明细数字和差值。另一月份仍显示自己的已核实读数。
4. 重试入口指明延迟月份。原位重算受影响数值，不改变已选月份、明细展开状态和比较方向。延迟与恢复使用本地数据。

[Example · 示例实现](../../../examples/gallery/vodafone.js) · [Browser checks · 浏览器验证](../../../tests/vodafone.mjs)

## Acceptance

Change billing period and verify each meter shows the right unit, date and remaining allowance.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#vodafone`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **May cycle** and check for **Resets June 1**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare cycles**. Look for **−14 GB**.
3. Use **Single cycle** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-vodafone) · [Profile](../../../profiles/media/vodafone.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
