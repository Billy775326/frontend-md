# Revolut · Switch account balances

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md)

**多账户余额切换** — 彩色账户选择器配名称和币种，快速切换时余额与流水保持同一归属。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L749) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L117)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Revolut · DESIGN.md](../../docs/gallery/revolut-design.png)](../../docs/gallery/revolut-design.png) | [![Revolut · DESIGN.md + UX.md](../../docs/gallery/revolut-design-ux.png)](../../docs/gallery/revolut-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Travel · EUR` → `€820.00`

[UX.md · 14. Accessibility](../../UX.md#14-accessibility) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-revolut)

<!-- gallery:end -->

## Visual evidence

Saturated product colors against black offer distinct account surfaces.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md?plain=1#L421) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md?plain=1#L476)

## Proposed interaction

Pair each colored selector with a currency code and account label. Update history and balance as one view.

## Trade-off

Color-only account navigation makes similar accounts hard to tell apart.

## Acceptance case

Switch rapidly between two accounts and delay the first response. Its history cannot replace the second.
