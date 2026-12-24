# Supabase · Edit a database row

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md)

**数据库单行编辑** — 绿色保存只作用于当前主键，表格重新排序不改变编辑对象。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/supabase/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-supabase) · [Run locally · 离线试用](../../examples/gallery/README.md)

An administrator editing a city must keep the draft on its original row after the grid reverses.

**Same action · 同一步操作**　`Reverse sort` → `Descending`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Supabase · DESIGN.md](../../docs/gallery/supabase-design.png)](../../docs/gallery/supabase-design.png) | [![Supabase · DESIGN.md + UX.md](../../docs/gallery/supabase-design-ux.png)](../../docs/gallery/supabase-design-ux.png) |

Review the draft against the row primary key before saving. Keep the pending value tied to #7 even when Tokyo becomes the first record. 保存前按主键核对修改，倒序后草稿仍指向 7 号记录，返回可继续编辑。

### Try it · 试一试

**给参与者的任务**　想把 Oslo 改成另一个城市。调整记录顺序后指出会写到哪个主键，哪些值依旧没保存。

**试走路径**　检查第七行草稿，倒序排列再恢复，核对待保存的城市与主键。

`Review row #7` → `Reverse sort` → `Ascending order`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Review row #7` → `Pending · #7`　·　Undo / 返回　`Edit draft`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L477) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L216) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L283) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L175)

</details>

<!-- gallery:end -->

## Visual evidence

White and near-black surfaces share a single emerald action color.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md?plain=1#L309) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md?plain=1#L353)

## Proposed interaction

Open a row editor with a pinned primary key and a diff of changed fields. Use one save action for that record.

## Trade-off

A global grid save can commit unrelated drafts.

## Acceptance case

Sort the table during editing and verify the change affects the original key only.
