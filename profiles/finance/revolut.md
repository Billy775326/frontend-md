# Revolut · Switch account balances

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md)

**多账户余额切换** — 彩色账户选择器配名称和币种，快速切换时余额与流水保持同一归属。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Color alone distinguishes accounts · 账户仅靠颜色区分

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Revolut · Color alone distinguishes accounts](../../docs/gallery/revolut-before.png) | ![Revolut · Travel · EUR](../../docs/gallery/revolut-ui.png) | ![Revolut · €820.00](../../docs/gallery/revolut-ux.png) |

**Try · 试一试**　`Travel · EUR` → `€820.00`

[UX.md · 14. Accessibility](../../UX.md#14-accessibility) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-finance)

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
