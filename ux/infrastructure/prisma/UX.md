# Prisma · Inspect model relations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md?plain=1#L586) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md?plain=1#L658)

**给参与者的任务**　沿经理关系再走一层。遇到相同的模型名时，怎样判断自己是否回到了同一个人？

## 数据模型关系查看 · User decision

A developer following a self-referencing manager relation needs to return by record identity.

**体验目标**　白色卡片只展开相邻关系，自引用可逐级返回，避免无限展开。

## Journey · 操作路径

**试走路径**　展示记录编号，向上跟随一次，再回到 Kai，确认重复模型没有混淆层级。

`Trace record IDs` → `Follow manager` → `Back to Kai`

After **Follow manager** look for `Morgan #302` · After **Back to Kai** look for `Kai #117`.

## Transfer and evaluation · 迁移与验证

Ask which Kai reports to Morgan, then request a return to the first Kai. Stopping at the shared name or appending a second visit to #117 would invalidate the path treatment. 请指出哪位 Kai 向 Morgan 汇报，再回到第一位 Kai。若因同名而停止，或再次将 #117 追加到路径，需要调整导航。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Expand one relation from a white model card. Self-relations need a breadcrumb back to the previous occurrence, even when labels repeat. See [relation states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/prisma/DESIGN.md).

每次展开一层关系，自引用按访问层级返回。

## Design preservation · 视觉保护

Soft white cards on a subtle paper texture give related objects distinct boundaries.

Show a selected model with its immediate relations. Follow a relation to the matching field and retain a breadcrumb.

**Trade-off** — Rendering every relation at once obscures field names in a large schema.

## Bound graph expansion

Label every hop by record ID and depth. A self-reference should extend the breadcrumb by one level, with a direct return to Kai.

Track visited relation IDs and stop cycles with a link to the earlier node. A missing relation leaves its parent open. Provide Back even after the breadcrumb wraps.

**交互取舍**　自引用关系按深度和记录编号逐级展开，可直接回到上一级用户。

## Record identity and cycles · 记录身份与循环

1. Start at the first manager of Billy #24. Each hop follows managerId and changes the query path, current user and adjacent card together. Move focus to the new current heading.
2. Let Kai #117 and Kai #541 coexist. Show both IDs before following a same-name record. At depth three the next key points to #117 again. Replace Follow with a return to depth one. Back still goes to Morgan #302.
3. Trace record IDs exposes ancestor buttons. Choosing one trims the path to that exact record. Closing the trace preserves the selected user. Show direct reports without changing the manager path.
4. When a lookup fails, keep the current card, remove the target fields and show the missing key. Restore that lookup or go back. Do not carry a failed lookup to another record.
5. Escape closes the reports list before the path. Return focus to the control that opened each disclosure. The example uses a fictional in-memory directory.

### 中文操作规则

1. 从 Billy #24 的第一层经理开始。每一步按 managerId 同步更新查询、当前用户和相邻卡片，焦点移到新的当前记录标题。
2. 允许 Kai #117 和 Kai #541 同时出现在路径中。进入同名记录前显示两个编号。第三层再次指向 #117 时，用返回第一层替代继续展开，返回上一级仍通往 Morgan #302。
3. 展开编号路径可选择祖先，选择后截断到对应记录。收起路径保留当前用户。展开直属下属不改变经理路径。
4. 查找失败时保留当前卡，移除目标字段并显示缺失键。可恢复本次查找或返回。失败状态不带到其他记录。
5. Escape 先收起下属列表，再收起路径，焦点分别回到展开按钮。示例使用内存中的虚构人员目录。

[Example · 示例实现](../../../examples/gallery/prisma.js) · [Browser checks · 浏览器验证](../../../tests/prisma.mjs)

## Acceptance

Follow a self-reference twice and navigate back without growing an infinite tree.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#prisma`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Follow manager** and check for **manager.manager**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace record IDs**. Look for **Depth 1 · Kai**.
3. Use **Hide ID path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-prisma) · [Profile](../../../profiles/infrastructure/prisma.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
