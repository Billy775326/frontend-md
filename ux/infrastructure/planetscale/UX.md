# PlanetScale · Compare schema branches

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md?plain=1#L458) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/planetscale/DESIGN.md?plain=1#L514)

**给参与者的任务**　调换两条分支的比较方向，哪个方向可能丢失已有地区数据？

## 数据库分支差异检查 · User decision

A schema reviewer needs to catch a change that becomes destructive when branch direction reverses.

**体验目标**　等宽差异区固定源和目标，交换分支后对应列的增减方向翻转。

## Journey · 操作路径

**试走路径**　查看两侧字段，交换源与目标，解释删除风险，再恢复方向。

`Compare schemas` → `Swap branches` → `Reset branches`

After **Swap branches** look for `DROP COLUMN` · After **Reset branches** look for `region absent`.

## Transfer and evaluation · 迁移与验证

For folder reconciliation name both endpoints. A prediction of an addition when values would be dropped invalidates the layout.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Place swap between the two branch headings above the monospace diff. Clear pending decisions whose source and destination just reversed.

交换分支时重算增减，清除依赖旧方向的决定。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#planetscale`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Swap branches** and check for **DROP COLUMN**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare schemas**. Look for **region absent**.
3. Use **Hide schemas** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-planetscale) · [Profile](../../../profiles/infrastructure/planetscale.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
