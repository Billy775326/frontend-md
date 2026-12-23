# Airtable · Switch record views

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md)

**记录视图切换** — 色块区分视图，表格和画廊共享记录，切换后保留修改与选中项。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L613) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L1)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Airtable · DESIGN.md](../../docs/gallery/airtable-design.png)](../../docs/gallery/airtable-design.png) | [![Airtable · DESIGN.md + UX.md](../../docs/gallery/airtable-design-ux.png)](../../docs/gallery/airtable-design-ux.png) |

Filter rows while keeping Publication notes nearby. Clear an unmatched query to restore the table. 在表格中筛选记录，同时核对 Publication notes。无匹配时可清除条件，恢复原列表。

**Try · 试一试**　`Gallery` → `Gallery view`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-airtable)

<!-- gallery:end -->

## Visual evidence

White editorial space supports dense content while bold colored cards distinguish groups.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md?plain=1#L370) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md?plain=1#L420)

## Proposed interaction

Use colored view selectors above a quiet grid. Keep one selected record when switching to a gallery.

## Trade-off

Separate record copies for each view make edits look inconsistent.

## Acceptance case

Edit a title in the gallery and open the grid. Verify the same identity and updated title.
