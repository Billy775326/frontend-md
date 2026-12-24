# NerdWallet · Compare cost scenarios

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md)

**费用方案比较** — 薄荷色分区共享假设，调整周期后统一重算并展示明细。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/finance/nerdwallet/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-nerdwallet) · [Run locally · 离线试用](../../examples/gallery/README.md)

A reader comparing sample plans needs to tell a monthly gap from a full-year difference.

**Same action · 同一步操作**　`12 months` → `12-month totals`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![NerdWallet · DESIGN.md](../../docs/gallery/nerdwallet-design.png)](../../docs/gallery/nerdwallet-design.png) | [![NerdWallet · DESIGN.md + UX.md](../../docs/gallery/nerdwallet-design-ux.png)](../../docs/gallery/nerdwallet-design-ux.png) |

Compare the difference using the same term for both plans. Include the multiplier so switching periods cannot hide a change of units. 两方案按同一周期算差额，同时列出月差额和月份乘数。

### Try it · 试一试

**给参与者的任务**　按同样的使用假设，两档方案全年相差多少？请说明它和单月差额的关系。

**试走路径**　展开月差额，切换十二个月，核对年差额后回到单月。

`Calculate difference` → `12 months` → `1 month`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Calculate difference` → `1 × $4 = $4`　·　Undo / 返回　`Hide calculation`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L725) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L80) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L112) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L62)

</details>

<!-- gallery:end -->

## Visual evidence

A green hierarchy and mint sections support a transition from explanation to comparison.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md?plain=1#L461) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md?plain=1#L543)

## Proposed interaction

Share one set of assumptions across options and expose the cost breakdown under each total.

## Trade-off

Separate calculators can silently compare different periods.

## Acceptance case

Change the period and verify all displayed totals use the same interval and units.
