# Airbnb · Shortlist accommodation

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md)

**住宿候选比较** — 圆角房源卡联动地图，返回时保留日期、人数和总价。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L781) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L1)

[Task UX.md · 专属规范](../../ux/commerce/airbnb/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L1)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Airbnb · DESIGN.md](../../docs/gallery/airbnb-design.png)](../../docs/gallery/airbnb-design.png) | [![Airbnb · DESIGN.md + UX.md](../../docs/gallery/airbnb-design-ux.png)](../../docs/gallery/airbnb-design-ux.png) |

**UX.md**　`Show nightly average` → `$140 / night`　·　Undo / 返回　`Totals only`

Give both listings the same nightly price basis. Keep the stay total, dates and selected pin together when moving to the map. 两晚总价旁可切换均价，打开地图后保留日期、人数、选中房源和总价。

**Try · 试一试**　`Map view` → `Pin 12 selected`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-airbnb)

<!-- gallery:end -->

## Visual evidence

Soft image cards, a pill search bar and a warm accent put photos and search context together.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md?plain=1#L420) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md?plain=1#L448)

## Proposed interaction

Keep dates and guests visible above results. Link a saved card to its map marker and stay total.

## Trade-off

A map-only picker hides comparable totals and keyboard navigation.

## Acceptance case

Select a marker then return to the list. The same property, dates and total are still in context.
