# Revolut · Switch account balances

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/revolut/DESIGN.md)

**多账户余额切换** — 彩色账户选择器配名称和币种，快速切换时余额与流水保持同一归属。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L749) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L117)

[UX.md · 体验设计与取舍](../../ux/finance/revolut/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L171)

A traveler sharing a screen needs to switch accounts without disclosing balances or line amounts.

**给参与者的任务**　正在共享屏幕，请换到旅行账户但别露出任何金额。如何确认没有进错账户？

**试走路径**　隐藏金额，切换欧元旅行账户，回到英镑账户再显示金额。

Both images follow **Travel · EUR**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L88)　`Hide amounts` → `Travel · EUR` → `Daily · GBP` → `Reveal amounts`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Revolut · DESIGN.md](../../docs/gallery/revolut-design.png)](../../docs/gallery/revolut-design.png) | [![Revolut · DESIGN.md + UX.md](../../docs/gallery/revolut-design-ux.png)](../../docs/gallery/revolut-design-ux.png) |

**UX.md**　`Hide amounts` → `••••`　·　Undo / 返回　`Reveal amounts`

Offer a discreet balance view while retaining account and currency labels. Keep amounts masked during account changes and restore the active ledger only. 在公共场合隐藏余额和流水金额，切换账户时继续隐藏，恢复后显示当前币种。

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
