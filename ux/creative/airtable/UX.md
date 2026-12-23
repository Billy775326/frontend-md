# Airtable · Switch record views

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md?plain=1#L370) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/airtable/DESIGN.md?plain=1#L420)

**记录视图切换**　色块区分视图，表格和画廊共享记录，切换后保留修改与选中项。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#airtable`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Gallery** and check for **Gallery view**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Approve Orbit**. Look for **Approved**.
3. Use **Undo approval** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-airtable) · [Profile](../../../profiles/creative/airtable.md) · [All UX specs](../../README.md#creative)
