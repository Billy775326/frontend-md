# Square · Issue an itemized receipt

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L450) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/squareup/DESIGN.md?plain=1#L538)

**明细收据生成**　衬线店名与明细分层，预览后选择打印或电子送达，数量修改同步更新。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#squareup`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Add one coffee** and check for **$11.00**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Print preview**. Look for **2 items**.
3. Use **Back to register** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-squareup) · [Profile](../../../profiles/finance/squareup.md) · [All UX specs](../../README.md#finance)
