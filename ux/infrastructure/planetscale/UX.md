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

Ask which branch loses data and how many orders lose a value. If reviewers answer main, count all four rows, or treat an unavailable snapshot as zero, revise the comparison. 请指出哪条分支会丢失数据、多少订单会丢失值。若答成 main、把四行全算进去或把未知当成零，需要调整比较方式。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Place swap between the two branch headings above the monospace diff. Clear pending decisions whose source and destination just reversed. See [schema comparison states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/planetscale/DESIGN.md).

交换分支时重算增减，清除依赖旧方向的决定。

## Design preservation · 视觉保护

One-size monospace, dotted rules and ASCII diagrams favor line-by-line inspection.

Keep source and target pinned above a schema diff. Group changed columns under their table.

**Trade-off** — A count of changed tables alone hides destructive column changes.

## Reverse safely

Keep an explicit before and after schema beside the diff. Reversing branches must also reverse which side would lose values.

Name source and destination in text. When swapping invalidate any prior approval. If a column disappears, surface affected values before enabling a destructive migration.

**交互取舍**　在差异下核对源和目标字段，交换分支时列的存在状态和数据风险同时翻转。

## Direction of comparison · 比较方向

1. Read Source as the schema to change and Target as the desired shape. Keep both names visible above the diff. Compare schemas discloses the two trees independently of swapping.
2. Recompute the sign, branch names and field lists together. A swap clears the previous review, row lookup and simulated failure. Keep an open schema comparison open.
3. For feature → main show the count of populated region values alongside the sample size. Require the rows to be visible before marking the removal reviewed. Let the reviewer undo even with the rows collapsed.
4. An unavailable snapshot invalidates review and replaces all counts with unknown. Retry in the same direction. Escape closes affected rows before the schema trees and restores focus to the corresponding control.
5. Store the review only in the current example. No database is connected and no migration runs.

### 中文操作规则

1. 源分支是要修改的结构，目标分支提供期望结构。差异上方保留两端名称。展开两棵结构树无需交换方向。
2. 同步重算符号、分支名和字段列表。交换时清除旧审核标记、样本查询和模拟故障，保留已展开的结构对比。
3. 从 feature 对齐到 main 时，同时列出地区非空值数和样本总数。展开受影响行后才可将删除标为已审核，收起后仍可撤销。
4. 快照不可用时清除审核标记，所有计数改为未知。重试保留方向。按 Escape 先收起样本，再收起结构树，焦点回到相应按钮。
5. 审核标记仅保存在当前示例中。页面未连接数据库，也不会执行迁移。

[Example · 示例实现](../../../examples/gallery/planetscale.js) · [Browser checks · 浏览器验证](../../../tests/planetscale.mjs)

## Acceptance

Swap source and target and verify an added column becomes a removal.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#planetscale`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Swap branches** and check for **DROP COLUMN**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare schemas**. Look for **region absent**.
3. Use **Hide schemas** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-planetscale) · [Profile](../../../profiles/infrastructure/planetscale.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
