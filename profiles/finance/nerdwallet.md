# NerdWallet · Compare cost scenarios

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nerdwallet/DESIGN.md)

**费用方案比较** — 薄荷色分区共享假设，调整周期后统一重算并展示明细。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Different periods share one comparison · 费用比较缺少统一周期

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![NerdWallet · Different periods share one comparison](../../docs/gallery/nerdwallet-before.png) | ![NerdWallet · 12 months](../../docs/gallery/nerdwallet-ui.png) | ![NerdWallet · 12-month totals](../../docs/gallery/nerdwallet-ux.png) |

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
