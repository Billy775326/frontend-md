# Starbucks · Customize a pickup order

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/starbucks/DESIGN.md)

**自取饮品定制** — 暖白分组定制饮品，绿色摘要保留门店与规格，切店只提示失效选项。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/commerce/starbucks/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-starbucks) · [Run locally · 离线试用](../../examples/gallery/README.md)

A commuter changing pickup stores wants to retain the drink details while identifying the unavailable ingredient.

**Same action · 同一步操作**　`Central station` → `Oat drink unavailable`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Starbucks · DESIGN.md](../../docs/gallery/starbucks-design.png)](../../docs/gallery/starbucks-design.png) | [![Starbucks · DESIGN.md + UX.md](../../docs/gallery/starbucks-design-ux.png)](../../docs/gallery/starbucks-design-ux.png) |

Summarize the drink separately from store availability. If the milk becomes unavailable, interrupt review while preserving the compatible choices. 切店后复核饮品，保留杯型和冰量，缺货时明确需要重新选奶或门店。

### Try it · 试一试

**给参与者的任务**　到另一家门店取同一杯饮料。哪些要求还能沿用，哪项要重新向顾客确认？

**试走路径**　打开饮品摘要，更换到车站门店，核对规格与冰量，返回原店。

`Review drink` → `Central station` → `West end`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Review drink` → `West end · Grande`　·　Undo / 返回　`Edit drink`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L829) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L79) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L90) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/commerce.js#L58)

</details>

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
