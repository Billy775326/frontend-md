# Airbnb · Shortlist accommodation

[All profiles](../README.md#commerce) · [中文选型](../../docs/catalog.zh-CN.md#commerce) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airbnb/DESIGN.md)

**住宿候选比较** — 圆角房源卡联动地图，返回时保留日期、人数和总价。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/commerce/airbnb/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-airbnb) · [Run locally · 离线试用](../../examples/gallery/README.md)

Two guests comparing a short stay need to match a map pin to the total for their dates.

**Same action · 同一步操作**　`Map view` → `Pin 12 selected`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Airbnb · DESIGN.md](../../docs/gallery/airbnb-design.png)](../../docs/gallery/airbnb-design.png) | [![Airbnb · DESIGN.md + UX.md](../../docs/gallery/airbnb-design-ux.png)](../../docs/gallery/airbnb-design-ux.png) |

Give both listings the same nightly price basis. Keep the stay total, dates and selected pin together when moving to the map. 两晚总价旁可切换均价，打开地图后保留日期、人数、选中房源和总价。

### Try it · 试一试

**给参与者的任务**　两人住两晚。请从地图回到刚才的房源，并分清每晚均价和整次住宿费用。

**试走路径**　展开每晚均价，切地图找 12 号房源，再回列表核对人数与两晚总价。

`Show nightly average` → `Map view` → `Return to list`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show nightly average` → `$140 / night`　·　Undo / 返回　`Totals only`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L781) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/commerce.js#L1) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/commerce.js#L1) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/commerce.js#L1)

</details>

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
