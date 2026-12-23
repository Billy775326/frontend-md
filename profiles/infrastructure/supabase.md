# Supabase · Edit a database row

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md)

**数据库单行编辑** — 绿色保存只作用于当前主键，表格重新排序不改变编辑对象。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L477) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L216)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Supabase · DESIGN.md](../../docs/gallery/supabase-design.png)](../../docs/gallery/supabase-design.png) | [![Supabase · DESIGN.md + UX.md](../../docs/gallery/supabase-design-ux.png)](../../docs/gallery/supabase-design-ux.png) |

Filter rows while keeping Table schema nearby. Clear an unmatched query to restore the table. 在表格中筛选记录，同时核对 Table schema。无匹配时可清除条件，恢复原列表。

**Try · 试一试**　`Reverse sort` → `Descending`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-supabase)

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
