# Supabase · Edit a database row

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md)

**数据库单行编辑** — 绿色保存只作用于当前主键，表格重新排序不改变编辑对象。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — One save for the entire grid · 整表保存可能误改其他行

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Supabase · One save for the entire grid](../../docs/gallery/supabase-before.png) | ![Supabase · Reverse sort](../../docs/gallery/supabase-ui.png) | ![Supabase · Descending](../../docs/gallery/supabase-ux.png) |

**Try · 试一试**　`Reverse sort` → `Descending`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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
