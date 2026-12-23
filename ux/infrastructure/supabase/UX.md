# Supabase · Edit a database row

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md?plain=1#L309) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md?plain=1#L353)

**数据库单行编辑**　绿色保存只作用于当前主键，表格重新排序不改变编辑对象。

## Design fit

White and near-black surfaces share a single emerald action color.

Open a row editor with a pinned primary key and a diff of changed fields. Use one save action for that record.

**Trade-off** — A global grid save can commit unrelated drafts.

## Review a keyed write

Review the draft against the row primary key before saving. Keep the pending value tied to #7 even when Tokyo becomes the first record.

Read and write by primary key and version. If another edit arrives, keep the pending city for comparison and require conflict resolution. Sorting must not retarget the save.

**交互取舍**　保存前按主键核对修改，倒序后草稿仍指向 7 号记录，返回可继续编辑。

## Acceptance

Sort the table during editing and verify the change affects the original key only.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#supabase`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Reverse sort** and check for **Descending**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review row #7**. Look for **Pending · #7**.
3. Use **Edit draft** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-supabase) · [Profile](../../../profiles/infrastructure/supabase.md) · [All UX specs](../../README.md#infrastructure)
