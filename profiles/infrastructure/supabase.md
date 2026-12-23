# Supabase · Edit a database row

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md)

**数据库单行编辑** — 绿色保存只作用于当前主键，表格重新排序不改变编辑对象。

## Visual evidence

White and near-black surfaces share a single emerald action color.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md?plain=1#L309) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md?plain=1#L353)

## Proposed interaction

Open a row editor with a pinned primary key and a diff of changed fields. Use one save action for that record.

## Trade-off

A global grid save can commit unrelated drafts.

## Acceptance case

Sort the table during editing and verify the change affects the original key only.
