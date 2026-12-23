# NerdWallet · Compare cost scenarios

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md)

**费用方案比较** — 薄荷色分区共享假设，调整周期后统一重算并展示明细。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L725) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L80)

[Task UX.md · 专属规范](../../ux/finance/nerdwallet/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L112)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![NerdWallet · DESIGN.md](../../docs/gallery/nerdwallet-design.png)](../../docs/gallery/nerdwallet-design.png) | [![NerdWallet · DESIGN.md + UX.md](../../docs/gallery/nerdwallet-design-ux.png)](../../docs/gallery/nerdwallet-design-ux.png) |

**UX.md**　`Calculate difference` → `1 × $4 = $4`　·　Undo / 返回　`Hide calculation`

Compare the difference using the same term for both plans. Include the multiplier so switching periods cannot hide a change of units. 两方案按同一周期算差额，同时列出月差额和月份乘数。

**Try · 试一试**　`12 months` → `12-month totals`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-nerdwallet)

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
