# Oracle · Reconcile purchase records

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md)

**采购单据核对** — 暖灰分层并排核对订单、收货与发票，展开差异仍保留原值。

## Visual evidence

A ladder of warm grays separates nested records with minimal chromatic distraction.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L512) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oracle/DESIGN.md?plain=1#L588)

## Proposed interaction

Align order, receipt and invoice values. Expand a mismatch in place with its source document.

## Trade-off

Separate tabs force operators to memorize amounts.

## Acceptance case

Expand a quantity mismatch and verify all three source values stay visible.
