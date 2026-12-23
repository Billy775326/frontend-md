# Nike · Find an available shoe size

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/nike/DESIGN.md)

**鞋款尺码筛选** — 中性商品区联动尺码和配色，组合缺货时阻止误加购。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Stock ignores size and finish · 库存未关联配色和尺码

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Nike · Stock ignores size and finish](../../docs/gallery/nike-before.png) | ![Nike · Sunset](../../docs/gallery/nike-ui.png) | ![Nike · Size 42 unavailable](../../docs/gallery/nike-ux.png) |

**Try · 试一试**　`Sunset` → `Size 42 unavailable`

[UX.md · 05. Forms and drafts](../../UX.md#05-forms-and-drafts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-commerce)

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
