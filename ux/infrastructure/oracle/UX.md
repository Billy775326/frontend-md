# Oracle · Reconcile purchase records

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L512) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L588)

**给参与者的任务**　账单数量能否由收货凭证支持？请指出有争议的物品、数量和对应凭证。

## 采购单据核对 · User decision

An accounts clerk wants to reconcile a cable invoice with the quantity actually received.

**体验目标**　暖灰分层并排核对订单、收货与发票，展开差异仍保留原值。

## Journey · 操作路径

**试走路径**　只看例外，查看收货凭证，再关闭凭证核对缺口是否仍有四件。

`Only exceptions` → `Inspect mismatch` → `Close receipt`

After **Inspect mismatch** look for `Receipt R-12` · After **Close receipt** look for `4 cables`.

## Transfer and evaluation · 迁移与验证

For returns compare item units before summing exceptions. Have the clerk cite the receipt and the quantity requiring review.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Align source values by purchase line across the warm panels. One invoice spanning several receipts needs a receipt breakdown before showing a variance.

三单按采购行对齐，多次收货先展开构成再判差异。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#oracle`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Inspect mismatch** and check for **Receipt R-12**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Only exceptions**. Look for **4 cables outstanding**.
3. Use **All items** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-oracle) · [Profile](../../../profiles/infrastructure/oracle.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
