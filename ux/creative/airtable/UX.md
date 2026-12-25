# Airtable · Switch record views

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md?plain=1#L370) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md?plain=1#L420)

**给参与者的任务**　在表格里批准 Orbit，再换一种视图撤回。另一个作品的状态有没有一起变化？

## 记录视图切换 · User decision

An editor moves between a grid and gallery while approving a single asset.

**体验目标**　色块区分视图，表格和画廊共享记录，切换后保留修改与选中项。

## Journey · 操作路径

**试走路径**　批准 Orbit，切为画廊，撤回批准，再回表格核对记录编号。

`Approve Orbit` → `Gallery` → `Undo approval` → `Grid`

After **Gallery** look for `#31 · Approved`.

## Transfer and evaluation · 迁移与验证

In an asset library use an immutable ID across views. Check whether Valley ever inherits the approval.

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Let the colored view switcher change presentation around the same record. If a gallery filter excludes an edited row, explain where to find it in the grid.

按记录切视图。被画廊过滤的行可回表格定位。

## Design preservation · 视觉保护

White editorial space supports dense content while bold colored cards distinguish groups.

Use colored view selectors above a quiet grid. Keep one selected record when switching to a gallery.

**Trade-off** — Separate record copies for each view make edits look inconsistent.

## Maintain one record

Edit the stage on record 31 itself. Both the row and the illustrated card must show that edit, even after switching views.

Use a shared ID and version across grid and gallery. A rejected stage edit must restore both representations and focus the original record. Preserve active filters through the switch.

**交互取舍**　直接改第 31 条的阶段，表格与画廊共享同一记录，切换后能撤回。

## Acceptance

Edit a title in the gallery and open the grid. Verify the same identity and updated title.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#airtable`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Gallery** and check for **Gallery view**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Approve Orbit**. Look for **Approved**.
3. Use **Undo approval** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-airtable) · [Profile](../../../profiles/creative/airtable.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
