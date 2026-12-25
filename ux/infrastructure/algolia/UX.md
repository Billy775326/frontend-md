# Algolia · Tune search relevance

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md?plain=1#L544) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md?plain=1#L605)

**给参与者的任务**　提高标题权重后，哪件商品受益，谁往后移了？这是否已经改变了线上排序？

## 搜索相关性调优 · User decision

A merchandiser needs to know who loses visibility when a title boost promotes one product.

**体验目标**　深色区固定查询，浅色双列对照排名，调权时保留原基线。

## Journey · 操作路径

**试走路径**　显示位次变化，调高标题权重，找出上升两位的结果，再恢复原排序。

`Show movement` → `Boost title` → `Use baseline`

After **Boost title** look for `Moved up 2` · After **Use baseline** look for `No rank changes`.

## Transfer and evaluation · 迁移与验证

For store search freeze the query and inventory. Ask for both a winner and a displaced result to expose one-sided readings.

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep the query above both ranking columns while tuning weights. A new query resets the reference ranking before any rank movement is shown.

同一查询下调权，换查询先重设排名基线。

## Design preservation · 视觉保护

Midnight bands separate query context from pale, tightly headed result sections.

Pin a query above paired rankings. Mark moved results with their old and new ranks.

**Trade-off** — Reordering a single list hides regressions outside the top result.

## Inspect displacement

Keep the original ranks fixed and expose directional changes for all hits. A boost should reveal displaced products as well as the winner.

Freeze query and baseline while tuning. Ignore results for an older query. On a narrow screen keep product, old rank and new rank together even when hiding supplemental metrics.

**交互取舍**　按原排名对齐每项变化，调权后同时看出提升项和被挤下去的结果。

## Acceptance

Change a weight twice and verify both comparisons use the same baseline query.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#algolia`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Boost title** and check for **Moved up 2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show movement**. Look for **No rank changes**.
3. Use **Hide movement** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-algolia) · [Profile](../../../profiles/infrastructure/algolia.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
