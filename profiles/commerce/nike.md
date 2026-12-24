# Nike · Find an available shoe size

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md)

**鞋款尺码筛选** — 中性商品区联动尺码和配色，组合缺货时阻止误加购。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/commerce/nike/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-nike) · [Run locally · 离线试用](../../examples/gallery/README.md)

A runner committed to EU 42 wants a color change without silently changing shoe size.

**Same action · 同一步操作**　`Sunset` → `Size 42 unavailable`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Nike · DESIGN.md](../../docs/gallery/nike-design.png)](../../docs/gallery/nike-design.png) | [![Nike · DESIGN.md + UX.md](../../docs/gallery/nike-design-ux.png)](../../docs/gallery/nike-design-ux.png) |

Let shoppers pin their size before exploring colors. Show the exact in-stock combination and a direct way back from the unavailable finish. 先锁定尺码，再对比两种配色的库存。选到缺货组合时可直接回到同尺码有货款。

### Try it · 试一试

**给参与者的任务**　保留 42 码的前提下换一个颜色。哪种组合有货？是否需要换尺码？

**试走路径**　查 42 码库存，换到日落色，找到有货配色并切回。

`Find EU 42 colors` → `Sunset` → `Slate`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Find EU 42 colors` → `Slate · Available`　·　Undo / 返回　`Hide stock by color`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L805) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L37) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L57) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/commerce.js#L27)

</details>

<!-- gallery:end -->

## Visual evidence

Oversized campaign photography gives way to a neutral retail grid and filter rail.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md?plain=1#L351) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md?plain=1#L402)

## Proposed interaction

Show size availability beside each selected color. Keep the size guide within reach of the selector.

## Trade-off

A product-wide stock badge hides unavailable combinations.

## Acceptance case

Select a size and change to a color without it. Explain the conflict before adding to the bag.
