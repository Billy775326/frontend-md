# Oracle · Reconcile purchase records

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L512) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L588)

**采购单据核对**　暖灰分层并排核对订单、收货与发票，展开差异仍保留原值。

## Design fit

A ladder of warm grays separates nested records with minimal chromatic distraction.

Align order, receipt and invoice values. Expand a mismatch in place with its source document.

**Trade-off** — Separate tabs force operators to memorize amounts.

## Resolve partial receipts

Restrict reconciliation to rows with unequal quantities. Show the outstanding unit count beside each exception before inspecting its receipt.

Keep all three quantities labeled when rows reflow. If receipt lookup fails, preserve the mismatch and identifier. Return to the same order line after reviewing evidence.

**交互取舍**　只列出数量不一致的货品，带上差额再核对收货单，退出后恢复原清单。

## Acceptance

Expand a quantity mismatch and verify all three source values stay visible.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#oracle`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Inspect mismatch** and check for **Receipt R-12**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Only exceptions**. Look for **4 cables outstanding**.
3. Use **All items** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-oracle) · [Profile](../../../profiles/infrastructure/oracle.md) · [All UX specs](../../README.md#infrastructure)
