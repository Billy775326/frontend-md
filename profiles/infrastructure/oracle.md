# Oracle · Reconcile purchase records

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md)

**采购单据核对** — 暖灰分层并排核对订单、收货与发票，展开差异仍保留原值。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L421) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L133)

[UX.md · 体验设计与取舍](../../ux/infrastructure/oracle/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L159)

An accounts clerk wants to reconcile a cable invoice with the quantity actually received.

**给参与者的任务**　账单数量能否由收货凭证支持？请指出有争议的物品、数量和对应凭证。

**试走路径**　只看例外，查看收货凭证，再关闭凭证核对缺口是否仍有四件。

Both images follow **Inspect mismatch**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L99)　`Only exceptions` → `Inspect mismatch` → `Close receipt`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Oracle · DESIGN.md](../../docs/gallery/oracle-design.png)](../../docs/gallery/oracle-design.png) | [![Oracle · DESIGN.md + UX.md](../../docs/gallery/oracle-design-ux.png)](../../docs/gallery/oracle-design-ux.png) |

**UX.md**　`Only exceptions` → `4 cables outstanding`　·　Undo / 返回　`All items`

Restrict reconciliation to rows with unequal quantities. Show the outstanding unit count beside each exception before inspecting its receipt. 只列出数量不一致的货品，带上差额再核对收货单，退出后恢复原清单。

**Try · 试一试**　`Inspect mismatch` → `Receipt R-12`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-oracle)

<!-- gallery:end -->

## Visual evidence

A ladder of warm grays separates nested records with minimal chromatic distraction.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L512) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L588)

## Proposed interaction

Align order, receipt and invoice values. Expand a mismatch in place with its source document.

## Trade-off

Separate tabs force operators to memorize amounts.

## Acceptance case

Expand a quantity mismatch and verify all three source values stay visible.
