# Prisma · Inspect model relations

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md?plain=1#L586) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/prisma/DESIGN.md?plain=1#L658)

**数据模型关系查看**　白色卡片只展开相邻关系，自引用可逐级返回，避免无限展开。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#prisma`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Follow manager** and check for **manager.manager**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Trace record IDs**. Look for **Depth 1 · Kai**.
3. Use **Hide ID path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-prisma) · [Profile](../../../profiles/infrastructure/prisma.md) · [All UX specs](../../README.md#infrastructure)
