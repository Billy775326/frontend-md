# Vodafone · Check mobile plan allowances

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md)

**通信套餐余量核对** — 白底分列流量、分钟与漫游额度，各自显示单位和重置日期。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/vodafone/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-vodafone) · [Run locally · 离线试用](../../examples/gallery/README.md)

A subscriber comparing cycles wants to distinguish remaining roaming data from domestic allowance.

**Same action · 同一步操作**　`May cycle` → `Resets June 1`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Vodafone · DESIGN.md](../../docs/gallery/vodafone-design.png)](../../docs/gallery/vodafone-design.png) | [![Vodafone · DESIGN.md + UX.md](../../docs/gallery/vodafone-design-ux.png)](../../docs/gallery/vodafone-design-ux.png) |

Compare cycles as signed changes in each allowance’s own unit. Reverse the signs when the selected period changes. 按各自单位计算与另一周期的差值，切换月份后同步翻转差值方向。

### Try it · 试一试

**给参与者的任务**　查五月可用的漫游流量。它与本地流量、通话额度各用什么单位，何时重置？

**试走路径**　切到五月，查看两期差异，再回四月核对变化方向和单位。

`May cycle` → `Compare cycles` → `April cycle`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare cycles` → `−14 GB`　·　Undo / 返回　`Single cycle`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L973) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L187) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L229) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L141)

</details>

<!-- gallery:end -->

## Visual evidence

Large photographic headlines transition to white content bands for practical details.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/vodafone/DESIGN.md?plain=1#L427)

## Proposed interaction

Use distinct labeled meters for data, minutes and roaming. Keep the reset date adjacent to each allowance.

## Trade-off

An aggregate percentage mixes unrelated units and periods.

## Acceptance case

Change billing period and verify each meter shows the right unit, date and remaining allowance.
