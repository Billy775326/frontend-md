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

Ask which product loses a position at +10 and which additional product loses one at +20. If the reviewer compares the second weight with the first, make the original rank more prominent. 请参与者指出加 10 分时谁被挤下去，加 20 分时又多了谁。若用上一次加分后的结果作为新基准，应加强原位次标记。

## Control choice and limits · 控件与适用边界

[Aligned comparison · 对齐比较](../../../patterns/tables/comparison.md)　Keep the query above both ranking columns while tuning weights. A new query resets the reference ranking before any rank movement is shown. See [ranking states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/algolia/DESIGN.md).

同一查询下调权，换查询先重设排名基线。

## Design preservation · 视觉保护

Midnight bands separate query context from pale, tightly headed result sections.

Pin a query above paired rankings. Mark moved results with their old and new ranks.

**Trade-off** — Reordering a single list hides regressions outside the top result.

## Inspect displacement

Keep the original ranks fixed and expose directional changes for all hits. A boost should reveal displaced products as well as the winner.

Freeze query and baseline while tuning. Ignore results for an older query. On a narrow screen keep product, old rank and new rank together even when hiding supplemental metrics.

**交互取舍**　按原排名对齐每项变化，调权后同时看出提升项和被挤下去的结果。

## Tune the bag catalog · 箱包搜索调优

1. Start with trail bag. A local fixture matches every search term against the product title and tags. Day pack, Soft case and Trail bag start at 95, 89 and 83 points. This illustrative scoring rule has no connection to a hosted index.
2. Boost title adds 20 points when every term appears in the title. In the enhanced edition try +10 first. Trail bag moves from third to second at +10 and from third to first at +20. Both comparisons keep the original order. Show movement names both losses and gains.
3. Open a score to check why the item matched. Keep that product open as weights change. Escape closes score details before hiding movement. The enhanced query heading stays in view when it and the gallery header together occupy less than a third of the viewport.
4. Typing changes the draft. Search or Enter commits the normalized query. A different query clears the bonus, movement and expanded score. Escape in a changed input recovers the submitted query. Empty input keeps the current comparison intact. No hits offers a way back to trail bag.
5. The example computes results synchronously. For a remote index associate every request with both the query revision and the weight revision. Ignore a response if either revision has changed.

### 中文操作规则

1. 初始查询为 trail bag。每个词都需命中商品标题或标签。Day pack、Soft case、Trail bag 基础分分别为 95、89、83。示例采用本地演示规则，未连接托管索引。
2. 所有词均命中标题时可加 20 分。增强版可先试加 10 分。Trail bag 加 10 分从第三升到第二，加 20 分从第三升到第一，两次对比均保留原位次。展开变化后同时标明上升和下降的商品。
3. 打开分数核对匹配原因。调权时保留展开的商品。Esc 先关闭分数详情，再隐藏位次变化。当结果标题和图库页首合计低于视口高度的三分之一时，增强版固定结果标题。
4. 输入只更新草稿，点击搜索或按回车提交规范化查询。换词重置加分、位次变化和分数详情。编辑时按 Esc 找回已提交查询。空输入保留原对比，无匹配时可返回 trail bag。
5. 示例在本地同步计算。接入远端索引时，每个请求需携带查询与权重两个版本，任一版本已改变就忽略迟到结果。

[Ranking implementation · 排名实现](../../../examples/gallery/algolia.js) · [Browser checks · 浏览器验证](../../../tests/algolia.mjs)

## Acceptance

Change a weight twice and verify both comparisons use the same baseline query.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#algolia`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Boost title** and check for **Moved up 2**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show movement**. Look for **No rank changes**.
3. Use **Hide movement** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-algolia) · [Profile](../../../profiles/infrastructure/algolia.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
