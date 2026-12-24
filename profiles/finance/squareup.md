# Square · Issue an itemized receipt

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md)

**明细收据生成** — 衬线店名与明细分层，预览后选择打印或电子送达，数量修改同步更新。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/finance/squareup/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-squareup) · [Run locally · 离线试用](../../examples/gallery/README.md)

A cashier changing the quantity needs the receipt preview to match the current basket.

**Same action · 同一步操作**　`Add one coffee` → `$11.00`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Square · DESIGN.md](../../docs/gallery/squareup-design.png)](../../docs/gallery/squareup-design.png) | [![Square · DESIGN.md + UX.md](../../docs/gallery/squareup-design-ux.png)](../../docs/gallery/squareup-design-ux.png) |

Let the cashier check the print copy before handoff. Update line extensions, item count and total on each quantity change. 预览打印小票，修改咖啡数量后件数、小计和总额同步重算。

### Try it · 试一试

**给参与者的任务**　客人又加一杯咖啡。小票应有几件商品、几行明细、合计多少？

**试走路径**　先预览小票，加一杯咖啡，核对数量与金额，再减回。

`Print preview` → `Add one coffee` → `Remove extra coffee`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Print preview` → `2 items`　·　Undo / 返回　`Back to register`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L757) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L131) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L181) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L98)

</details>

<!-- gallery:end -->

## Visual evidence

A display serif and geometric labels distinguish shop identity from line-item information.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L450) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L538)

## Proposed interaction

Keep quantity, adjustments and totals aligned. Offer print and digital delivery after preview.

## Trade-off

A separate receipt wizard repeats information already present in checkout.

## Acceptance case

Adjust a quantity and compare the preview with the printed fixture. Line totals match.
