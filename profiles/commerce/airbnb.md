# Airbnb · Shortlist accommodation

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md)

**住宿候选比较** — 圆角房源卡联动地图，返回时保留日期、人数和总价。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — A map hides trip totals · 地图缺少入住范围与总价

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Airbnb · A map hides trip totals](../../docs/gallery/airbnb-before.png) | ![Airbnb · Map view](../../docs/gallery/airbnb-ui.png) | ![Airbnb · Pin 12 selected](../../docs/gallery/airbnb-ux.png) |

**Try · 试一试**　`Map view` → `Pin 12 selected`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-commerce)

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
