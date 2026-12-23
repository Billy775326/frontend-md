# PlanetScale · Compare schema branches

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md?plain=1#L458) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md?plain=1#L514)

**数据库分支差异检查**　等宽差异区固定源和目标，交换分支后对应列的增减方向翻转。

## Design fit

One-size monospace, dotted rules and ASCII diagrams favor line-by-line inspection.

Keep source and target pinned above a schema diff. Group changed columns under their table.

**Trade-off** — A count of changed tables alone hides destructive column changes.

## Reverse safely

Keep an explicit before and after schema beside the diff. Reversing branches must also reverse which side would lose values.

Name source and destination in text. When swapping invalidate any prior approval. If a column disappears, surface affected values before enabling a destructive migration.

**交互取舍**　在差异下核对源和目标字段，交换分支时列的存在状态和数据风险同时翻转。

## Acceptance

Swap source and target and verify an added column becomes a removal.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#planetscale`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Swap branches** and check for **DROP COLUMN**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare schemas**. Look for **region absent**.
3. Use **Hide schemas** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-planetscale) · [Profile](../../../profiles/infrastructure/planetscale.md) · [All UX specs](../../README.md#infrastructure)
