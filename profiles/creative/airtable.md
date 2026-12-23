# Airtable · Switch record views

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md)

**记录视图切换** — 色块区分视图，表格和画廊共享记录，切换后保留修改与选中项。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — View copies hide record identity · 各视图副本缺少统一记录标识

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Airtable · View copies hide record identity](../../docs/gallery/airtable-before.png) | ![Airtable · Gallery](../../docs/gallery/airtable-ui.png) | ![Airtable · Gallery view](../../docs/gallery/airtable-ux.png) |

**Try · 试一试**　`Gallery` → `Gallery view`

[UX.md · 11. State retention](../../UX.md#11-state-retention) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-creative)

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
