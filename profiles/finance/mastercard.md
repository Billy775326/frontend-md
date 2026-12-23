# Mastercard · Find a card benefit

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md)

**卡片权益查询** — 暖色分区突出权益，地区与卡种联动，适用条件和期限就近展示。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L709) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L53)

[UX.md · 体验设计与取舍](../../ux/finance/mastercard/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L74)

A traveler wants to check whether the same sample benefit applies in a different region.

**给参与者的任务**　旅客换地区后还能使用休息室吗？这能说明整张卡都失效了吗？

**试走路径**　切换到 B 区，查看地区差别，回到 A 区确认适用条件。

Both images follow **Region B**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L40)　`Region B` → `Compare regions` → `Region A`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mastercard · DESIGN.md](../../docs/gallery/mastercard-design.png)](../../docs/gallery/mastercard-design.png) | [![Mastercard · DESIGN.md + UX.md](../../docs/gallery/mastercard-design-ux.png)](../../docs/gallery/mastercard-design-ux.png) |

**UX.md**　`Compare regions` → `B · Excluded`　·　Undo / 返回　`Hide regions`

Compare regional restrictions against one fixed card. Show expiry with the eligible region and exclusion with the other region. 固定卡种对照两地权益，将有效期和排除条件分别绑定到地区。

**Try · 试一试**　`Region B` → `Unavailable in Region B`

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-mastercard)

<!-- gallery:end -->

## Visual evidence

Warm stone and orange accents give long editorial descriptions clear entry points.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md?plain=1#L230) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md?plain=1#L90)

## Proposed interaction

Let readers narrow benefits by region and card type. Keep eligibility and expiry beside the benefit name.

## Trade-off

A photo carousel hides exclusions on a separate screen.

## Acceptance case

Change region and verify an unavailable benefit is explained before opening details.
