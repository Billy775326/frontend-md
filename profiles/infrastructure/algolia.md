# Algolia · Tune search relevance

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md)

**搜索相关性调优** — 深色区固定查询，浅色双列对照排名，调权时保留原基线。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/algolia/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-algolia) · [Run locally · 离线试用](../../examples/gallery/README.md)

A merchandiser needs to know who loses visibility when a title boost promotes one product.

**Same action · 同一步操作**　`Boost title` → `Moved up 2`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Algolia · DESIGN.md](../../docs/gallery/algolia-design.png)](../../docs/gallery/algolia-design.png) | [![Algolia · DESIGN.md + UX.md](../../docs/gallery/algolia-design-ux.png)](../../docs/gallery/algolia-design-ux.png) |

Keep the original ranks fixed and expose directional changes for all hits. A boost should reveal displaced products as well as the winner. 按原排名对齐每项变化，调权后同时看出提升项和被挤下去的结果。

### Try it · 试一试

**给参与者的任务**　提高标题权重后，哪件商品受益，谁往后移了？这是否已经改变了线上排序？

**试走路径**　显示位次变化，调高标题权重，找出上升两位的结果，再恢复原排序。

`Show movement` → `Boost title` → `Use baseline`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Show movement` → `No rank changes`　·　Undo / 返回　`Hide movement`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L341) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L1) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L1) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L1)

</details>

<!-- gallery:end -->

## Visual evidence

Midnight bands separate query context from pale, tightly headed result sections.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md?plain=1#L544) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md?plain=1#L605)

## Proposed interaction

Pin a query above paired rankings. Mark moved results with their old and new ranks.

## Trade-off

Reordering a single list hides regressions outside the top result.

## Acceptance case

Change a weight twice and verify both comparisons use the same baseline query.
