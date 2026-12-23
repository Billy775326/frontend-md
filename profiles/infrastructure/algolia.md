# Algolia · Tune search relevance

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md)

**搜索相关性调优** — 深色区固定查询，浅色双列对照排名，调权时保留原基线。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L341) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L1)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Algolia · DESIGN.md](../../docs/gallery/algolia-design.png)](../../docs/gallery/algolia-design.png) | [![Algolia · DESIGN.md + UX.md](../../docs/gallery/algolia-design-ux.png)](../../docs/gallery/algolia-design-ux.png) |

Filter rows while keeping Query settings nearby. Clear an unmatched query to restore the table. 在表格中筛选记录，同时核对 Query settings。无匹配时可清除条件，恢复原列表。

**Try · 试一试**　`Boost title` → `Moved up 2`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-algolia)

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
