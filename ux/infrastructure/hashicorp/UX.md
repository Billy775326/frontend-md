# HashiCorp · Review infrastructure changes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md?plain=1#L422)

**给参与者的任务**　这批变更里哪一项会删掉资源，影响哪个环境？只看这一项时还能说出整批规模吗？

## 基础设施变更审核 · User decision

An operator needs to isolate destructive plan entries while retaining the total scope of a staging change.

**体验目标**　产品色标识工具，文字区分增减，筛选删除项仍能看到整体变更量。

## Journey · 操作路径

**试走路径**　只看删除项，确认资源所属环境，再回到完整计划清点三类变更。

`Removals only` → `Review removal` → `All changes`

After **Review removal** look for `cache.legacy` · After **All changes** look for `1 add`.

## Transfer and evaluation · 迁移与验证

For a file sync preview label the destination. Ask whether reviewing a removal actually changed the resource.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep the complete change totals above the destruction filter. Changing workspaces invalidates that plan even if the resource names match.

筛删除项仍保留全量统计，换工作区后旧计划失效。

## Design preservation · 视觉保护

Product-specific accents divide a black canvas into recognizable tool contexts.

Show environment and affected resources above the plan. Use text and symbols for additions and removals.

**Trade-off** — Reusing product colors for severity creates ambiguous warnings.

## Inspect destructive changes

Keep the destructive resource name in a dedicated review line. Summarize the whole plan separately from the active filter.

Use words alongside diff signs. On stale plans require regeneration before applying. Keep the environment and total removal count visible while the plan scrolls.

**交互取舍**　单独核对将删除的资源，筛选仅删除项时依然可见整体增改删数量。

## Acceptance

Filter to removals and confirm the overall pending count remains visible.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#hashicorp`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Removals only** and check for **1 of 3 changes**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review removal**. Look for **1 add · 1 edit · 1 delete**.
3. Use **Close removal review** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-hashicorp) · [Profile](../../../profiles/infrastructure/hashicorp.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
