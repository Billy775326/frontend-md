# Square · Issue an itemized receipt

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L450) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L538)

**给参与者的任务**　客人又加一杯咖啡。小票应有几件商品、几行明细、合计多少？

## 明细收据生成 · User decision

A cashier changing the quantity needs the receipt preview to match the current basket.

**体验目标**　衬线店名与明细分层，预览后选择打印或电子送达，数量修改同步更新。

## Journey · 操作路径

**试走路径**　先预览小票，加一杯咖啡，核对数量与金额，再减回。

`Print preview` → `Add one coffee` → `Remove extra coffee`

After **Add one coffee** look for `3 items` · After **Remove extra coffee** look for `2 items`.

## Transfer and evaluation · 迁移与验证

For a kitchen ticket distinguish line count and unit count. Ask for the number of physical items to prepare.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Let the receipt preview own delivery options beneath the serif shop name. Changing quantity invalidates the previous delivery preview.

收据预览内选送达方式，改数量后更新待发内容。

## Design preservation · 视觉保护

A display serif and geometric labels distinguish shop identity from line-item information.

Keep quantity, adjustments and totals aligned. Offer print and digital delivery after preview.

**Trade-off** — A separate receipt wizard repeats information already present in checkout.

## Verify receipt updates

Let the cashier check the print copy before handoff. Update line extensions, item count and total on each quantity change.

Recompute quantities and totals before offering delivery. If printing fails, keep the receipt ID and offer a reprint without creating another purchase. Keep amounts aligned at narrow widths.

**交互取舍**　预览打印小票，修改咖啡数量后件数、小计和总额同步重算。

## Acceptance

Adjust a quantity and compare the preview with the printed fixture. Line totals match.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#squareup`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Add one coffee** and check for **$11.00**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Print preview**. Look for **2 items**.
3. Use **Back to register** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-squareup) · [Profile](../../../profiles/finance/squareup.md) · [All UX specs](../../README.md#finance)

[Interaction path](../../../examples/gallery/routes/finance.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
