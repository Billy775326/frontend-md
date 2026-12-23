# Kraken · Set a threshold alert

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md)

**阈值提醒设置** — 紫色突出当前条件，保存前用完整语句复核方向和阈值。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L701) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L42)

[UX.md · 体验设计与取舍](../../ux/finance/kraken/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L54)

A user drafting a simulated price alert needs to understand strict inequality at the threshold.

**给参与者的任务**　只想在价格严格跌破阈值时收到提醒。刚好等于阈值会怎样？

**试走路径**　切成低于条件，测试临界值，再切成高于，核对等于阈值时的结果。

Both images follow **Below**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L32)　`Below` → `Test threshold` → `Above`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Kraken · DESIGN.md](../../docs/gallery/kraken-design.png)](../../docs/gallery/kraken-design.png) | [![Kraken · DESIGN.md + UX.md](../../docs/gallery/kraken-design-ux.png)](../../docs/gallery/kraken-design-ux.png) |

**UX.md**　`Test threshold` → `$100 · No alert`　·　Undo / 返回　`Close test`

Test the direction with prices on either side of the threshold and at equality. Keep the test separate from enabling notifications. 用低于、等于和高于阈值的三个样本验证方向，测试不会启用通知。

**Try · 试一试**　`Below` → `falls below`

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-kraken)

<!-- gallery:end -->

## Visual evidence

Purple emphasis on white gives the active rule a clear focal point.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md?plain=1#L92) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/kraken/DESIGN.md?plain=1#L55)

## Proposed interaction

Group instrument, direction and threshold into a readable condition. Preview the alert sentence before saving.

## Trade-off

An isolated numeric input leaves the comparison direction ambiguous.

## Acceptance case

Change above to below and verify the preview and saved rule match.
