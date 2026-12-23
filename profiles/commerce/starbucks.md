# Starbucks · Customize a pickup order

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md)

**自取饮品定制** — 暖白分组定制饮品，绿色摘要保留门店与规格，切店只提示失效选项。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Store choice hides substitutions · 更换门店时看不到已选配料

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Starbucks · Store choice hides substitutions](../../docs/gallery/starbucks-before.png) | ![Starbucks · Central station](../../docs/gallery/starbucks-ui.png) | ![Starbucks · Oat drink unavailable](../../docs/gallery/starbucks-ux.png) |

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
