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

In an organizational chart distinguish role from person. Ask for both IDs and watch for repeated visits to the same node.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Expand one relation from a white model card. Self-relations need a breadcrumb back to the previous occurrence, even when labels repeat.

每次展开一层关系，自引用按访问层级返回。

## Design preservation · 视觉保护

Soft white cards on a subtle paper texture give related objects distinct boundaries.

Show a selected model with its immediate relations. Follow a relation to the matching field and retain a breadcrumb.

**Trade-off** — Rendering every relation at once obscures field names in a large schema.

## Bound graph expansion

Label every hop by record ID and depth. A self-reference should extend the breadcrumb by one level, with a direct return to Kai.

Track visited relation IDs and stop cycles with a link to the earlier node. A missing relation leaves its parent open. Provide Back even after the breadcrumb wraps.

**交互取舍**　自引用关系按深度和记录编号逐级展开，可直接回到上一级用户。

## Acceptance

Follow a self-reference twice and navigate back without growing an infinite tree.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#prisma`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Follow manager** and check for **manager.manager**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace record IDs**. Look for **Depth 1 · Kai**.
3. Use **Hide ID path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-prisma) · [Profile](../../../profiles/infrastructure/prisma.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
