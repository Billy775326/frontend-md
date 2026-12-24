# Airtable · Switch record views

[All profiles](../README.md#creative) · [中文选型](../../docs/catalog.zh-CN.md#creative) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md)

**记录视图切换** — 色块区分视图，表格和画廊共享记录，切换后保留修改与选中项。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/creative/airtable/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-airtable) · [Run locally · 离线试用](../../examples/gallery/README.md)

An editor moves between a grid and gallery while approving a single asset.

**Same action · 同一步操作**　`Gallery` → `Gallery view`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Airtable · DESIGN.md](../../docs/gallery/airtable-design.png)](../../docs/gallery/airtable-design.png) | [![Airtable · DESIGN.md + UX.md](../../docs/gallery/airtable-design-ux.png)](../../docs/gallery/airtable-design-ux.png) |

Edit the stage on record 31 itself. Both the row and the illustrated card must show that edit, even after switching views. 直接改第 31 条的阶段，表格与画廊共享同一记录，切换后能撤回。

### Try it · 试一试

**给参与者的任务**　在表格里批准 Orbit，再换一种视图撤回。另一个作品的状态有没有一起变化？

**试走路径**　批准 Orbit，切为画廊，撤回批准，再回表格核对记录编号。

`Approve Orbit` → `Gallery` → `Undo approval` → `Grid`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Approve Orbit` → `Approved`　·　Undo / 返回　`Undo approval`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 11. State retention](../../UX.md#11-state-retention)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L613) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/creative.js#L1) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/creative.js#L1) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/creative.js#L1)

</details>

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
