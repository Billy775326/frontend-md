# Nike · Find an available shoe size

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md)

**鞋款尺码筛选** — 中性商品区联动尺码和配色，组合缺货时阻止误加购。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L805) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L37)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Nike · DESIGN.md](../../docs/gallery/nike-design.png)](../../docs/gallery/nike-design.png) | [![Nike · DESIGN.md + UX.md](../../docs/gallery/nike-design-ux.png)](../../docs/gallery/nike-design-ux.png) |

Enlarge an image, then press Esc. Check that the current options and focus survive the preview. 点开商品图，按 Esc 关闭，核对当前选项和焦点是否保留。

**Try · 试一试**　`Sunset` → `Size 42 unavailable`

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-nike)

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
