# Mastercard · Find a card benefit

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/mastercard/DESIGN.md)

**卡片权益查询** — 暖色分区突出权益，地区与卡种联动，适用条件和期限就近展示。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/finance/mastercard/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-mastercard) · [Run locally · 离线试用](../../examples/gallery/README.md)

A traveler wants to check whether the same sample benefit applies in a different region.

**Same action · 同一步操作**　`Region B` → `Unavailable in Region B`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Mastercard · DESIGN.md](../../docs/gallery/mastercard-design.png)](../../docs/gallery/mastercard-design.png) | [![Mastercard · DESIGN.md + UX.md](../../docs/gallery/mastercard-design-ux.png)](../../docs/gallery/mastercard-design-ux.png) |

Compare regional restrictions against one fixed card. Show expiry with the eligible region and exclusion with the other region. 固定卡种对照两地权益，将有效期和排除条件分别绑定到地区。

### Try it · 试一试

**给参与者的任务**　旅客换地区后还能使用休息室吗？这能说明整张卡都失效了吗？

**试走路径**　切换到 B 区，查看地区差别，回到 A 区确认适用条件。

`Region B` → `Compare regions` → `Region A`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare regions` → `B · Excluded`　·　Undo / 返回　`Hide regions`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 15. Cognitive load](../../UX.md#15-cognitive-load)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L709) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L53) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L74) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L40)

</details>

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
