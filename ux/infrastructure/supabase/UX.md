# Supabase · Edit a database row

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md?plain=1#L309) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/supabase/DESIGN.md?plain=1#L353)

**给参与者的任务**　想把 Oslo 改成另一个城市。调整记录顺序后指出会写到哪个主键，哪些值依旧没保存。

## 数据库单行编辑 · User decision

An administrator editing a city must keep the draft on its original row after the grid reverses.

**体验目标**　绿色保存只作用于当前主键，表格重新排序不改变编辑对象。

## Journey · 操作路径

**试走路径**　检查第七行草稿，倒序排列再恢复，核对待保存的城市与主键。

`Review row #7` → `Reverse sort` → `Ascending order`

After **Reverse sort** look for `Pending · #7` · After **Ascending order** look for `Oslo`.

## Transfer and evaluation · 迁移与验证

For a price book anchor edits to SKU. Ask which value would be overwritten and count incorrect row predictions.

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Keep the green save action inside the keyed row editor. Recheck row version on a concurrent edit before replacing someone else’s value.

绿色保存绑定主键，并发修改时先检查版本。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#supabase`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reverse sort** and check for **Descending**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review row #7**. Look for **Pending · #7**.
3. Use **Edit draft** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-supabase) · [Profile](../../../profiles/infrastructure/supabase.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
