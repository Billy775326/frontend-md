# Meta · Compare device compatibility

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md)

**硬件兼容性比较** — 产品大图下对齐兼容规格，切换代际后解释配件适用性。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L789) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L13)

[UX.md · 体验设计与取舍](../../ux/commerce/meta/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L19)

A customer with an existing dock needs to check a second-generation device before choosing an accessory.

**给参与者的任务**　老底座配新一代设备还能直接用吗？把两代接口条件分别说清楚。

**试走路径**　对照接口再切第二代，找出转接需求，切回第一代复核。

Both images follow **Generation 2**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/commerce.js#L10)　`Compare connectors` → `Generation 2` → `Generation 1`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Meta · DESIGN.md](../../docs/gallery/meta-design.png)](../../docs/gallery/meta-design.png) | [![Meta · DESIGN.md + UX.md](../../docs/gallery/meta-design-ux.png)](../../docs/gallery/meta-design-ux.png) |

**UX.md**　`Compare connectors` → `Studio II · Adapter`　·　Undo / 返回　`Close matrix`

Place a connector matrix under the product image. Highlight the selected generation while leaving the alternative visible for comparison. 在产品图下按代际对齐充电底座接口，换代时高亮当前行并提示所需转接件。

**Try · 试一试**　`Generation 2` → `Adapter required`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-meta)

<!-- gallery:end -->

## Visual evidence

Large photographs alternate with white specification tables and feature icons.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md?plain=1#L431) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/meta/DESIGN.md?plain=1#L485)

## Proposed interaction

Start from a device family and expose compatibility fields in a shared grid. Keep the selected accessory visible.

## Trade-off

Photography alone cannot establish connector or generation support.

## Acceptance case

Switch device generation and confirm affected accessories update with a reason.
