# Starbucks · Customize a pickup order

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md)

**自取饮品定制** — 暖白分组定制饮品，绿色摘要保留门店与规格，切店只提示失效选项。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L829) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L79)

[Task UX.md · 专属规范](../../ux/commerce/starbucks/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L90)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Starbucks · DESIGN.md](../../docs/gallery/starbucks-design.png)](../../docs/gallery/starbucks-design.png) | [![Starbucks · DESIGN.md + UX.md](../../docs/gallery/starbucks-design-ux.png)](../../docs/gallery/starbucks-design-ux.png) |

**UX.md**　`Review drink` → `West end · Grande`　·　Undo / 返回　`Edit drink`

Summarize the drink separately from store availability. If the milk becomes unavailable, interrupt review while preserving the compatible choices. 切店后复核饮品，保留杯型和冰量，缺货时明确需要重新选奶或门店。

**Try · 试一试**　`Central station` → `Oat drink unavailable`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-starbucks)

<!-- gallery:end -->

## Visual evidence

Warm cream sections and a strong green identity give customization groups a consistent frame.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md?plain=1#L395) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md?plain=1#L130)

## Proposed interaction

Keep size, substitutions and selected store in a running order summary. Explain unavailable options after store changes.

## Trade-off

A linear wizard hides the combined impact of several customizations.

## Acceptance case

Change store after customization. Keep available choices and identify just the unavailable ones.
