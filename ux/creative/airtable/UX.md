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

Rename Valley to Orbit. Ask the editor to approve #31, switch layouts and undo. Verify #32 remains a draft. If a filter makes the editor believe the story was deleted, revisit the missing-record cue. 将 Valley 改名为 Orbit。请编辑批准 #31，切换视图后撤销。确认 #32 仍为草稿。若筛选导致编辑误以为作品已删除，应调整隐藏记录提示。

## Control choice and limits · 控件与适用边界

[Switching views · 同级视图切换](../../../patterns/navigation/tabs.md)　Let the colored view switcher change presentation around the same record. If a gallery filter excludes an edited row, explain where to find it in the grid. See [record and layout states](https://github.com/Billy775326/frontend-md/blob/main/ux/creative/airtable/DESIGN.md).

按记录切视图。被画廊过滤的行可回表格定位。

## Design preservation · 视觉保护

White editorial space supports dense content while bold colored cards distinguish groups.

Use colored view selectors above a quiet grid. Keep one selected record when switching to a gallery.

**Trade-off** — Separate record copies for each view make edits look inconsistent.

## Maintain one record

Edit the stage on record 31 itself. Both the row and the illustrated card must show that edit, even after switching views.

Use a shared ID and version across grid and gallery. A rejected stage edit must restore both representations and focus the original record. Preserve active filters through the switch.

**交互取舍**　直接改第 31 条的阶段，表格与画廊共享同一记录，切换后能撤回。

## Track the selected record · 跟踪选中记录

1. Share one record per ID across Grid and Gallery. Arrow keys, Home and End move the active layout. Switching preserves selection, the review filter and each title draft without saving.
2. Keep drafts separate from saved titles. Disable save for blank input. Enter saves and Escape cancels. Resume edit focuses the selected draft. When names match, identify the approval target by number.
3. Approve or undo only on #31. A rejected change leaves the stage intact in both layouts, returns focus to its action and allows retry. In a connected product check the record version and authority before writing.
4. If a filter hides the selection, keep its ID and draft. Reveal clears the filter in the current layout. Locate in grid clears it and focuses the corresponding row. Reset restores both sample records.

### 中文操作规则

1. 表格和画廊按编号共享记录。用方向键、Home 和 End 切换布局。切换时保留选中项、审核筛选和各条标题草稿，不自动保存。
2. 分开保存草稿和已提交标题。空白标题禁用保存。Enter 保存，Escape 取消。继续编辑聚焦当前草稿。同名时审批按钮显示记录编号。
3. 批准和撤销仅改变 #31。变更被拒后两种布局都保留原状态，焦点回到操作处并允许重试。接入真实业务时应先校验记录版本和权限。
4. 筛选隐藏当前记录时保留编号和草稿。显示选中项会在当前布局清除筛选，回表格定位则清除筛选并聚焦对应行。重置恢复两条示例记录。

[Example · 示例实现](../../../examples/gallery/airtable.js) · [Browser checks · 浏览器验证](../../../tests/airtable.mjs)

## Acceptance

Edit a title in the gallery and open the grid. Verify the same identity and updated title.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#airtable`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Gallery** and check for **Gallery view**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Approve Orbit**. Look for **Approved**.
3. Use **Undo approval** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-airtable) · [Profile](../../../profiles/creative/airtable.md) · [All UX specs](../../README.md#creative)

[Interaction path](../../../examples/gallery/routes/creative.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
