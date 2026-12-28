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

Ask which key and city will change after reversing the table and filtering out the active member. A prediction based on row position or a second draft changing after save would invalidate the design. 反转列表并过滤掉当前成员后，请指出会修改哪个主键和城市。若按行号推断或保存时改变其他草稿，需要调整设计。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../../patterns/forms/draft.md)　Keep the green save action inside the keyed row editor. Recheck row version on a concurrent edit before replacing someone else’s value. See [keyed editor states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/supabase/DESIGN.md).

绿色保存绑定主键，并发修改时先检查版本。

## Design preservation · 视觉保护

White and near-black surfaces share a single emerald action color.

Open a row editor with a pinned primary key and a diff of changed fields. Use one save action for that record.

**Trade-off** — A global grid save can commit unrelated drafts.

## Review a keyed write

Review the draft against the row primary key before saving. Keep the pending value tied to #7 even when Tokyo becomes the first record.

Read and write by primary key and version. If another edit arrives, keep the pending city for comparison and require conflict resolution. Sorting must not retarget the save.

**交互取舍**　保存前按主键核对修改，倒序后草稿仍指向 7 号记录，返回可继续编辑。

## Keyed draft and version check · 草稿主键与版本检查

1. Keep a separate draft and source version per member. Sort or filter stored records without switching the editor. If the current row disappears from view, identify the hidden key below the grid.
2. Reject a blank city. Review shows the key and trimmed replacement. Changing input or selecting a different member cancels review while keeping both drafts. Escape clears an active search before closing review.
3. A simulated second editor increments the stored version. Block save on a mismatch. Compare with latest adopts the new base while retaining input. Use stored city accepts that value and offers Restore draft.
4. Recheck identity, version and value at save. In UX require a fresh review after conflict resolution. Update only that member, announce the saved key and version and disable repeat saves. The example writes only to memory.

### 中文操作规则

1. 每位成员单独保留草稿与来源版本。排序与筛选只改变已存记录的展示顺序与范围。当前行不可见时在表下指出仍在编辑的主键。
2. 拒绝空白城市。核对时列出主键与去除首尾空格后的新值。输入变化或切换成员时取消核对，保留两份草稿。搜索框内按 Escape 优先清除搜索，再按可关闭核对。
3. 模拟另一位编辑者更新已存版本。版本不匹配时阻止保存。选择比较最新值，会更新基准版本并保留输入。采用已存值后仍可恢复草稿。
4. 保存时再次检查主键、版本与新值。UX 版解决冲突后需重新核对。只更新该成员，反馈已保存主键与版本，并禁用重复保存。示例仅写入内存。

[Example · 示例实现](../../../examples/gallery/supabase.js) · [Browser checks · 浏览器验证](../../../tests/supabase.mjs)

## Acceptance

Sort the table during editing and verify the change affects the original key only.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#supabase`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Reverse sort** and check for **Descending**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review row #7**. Look for **Pending · #7**.
3. Use **Edit draft** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-supabase) · [Profile](../../../profiles/infrastructure/supabase.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
