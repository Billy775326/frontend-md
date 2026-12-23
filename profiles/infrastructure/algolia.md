# Algolia · Tune search relevance

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md)

**搜索相关性调优** — 深色区固定查询，浅色双列对照排名，调权时保留原基线。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — A single ranking hides movement · 单一排序看不到排名变化

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Algolia · A single ranking hides movement](../../docs/gallery/algolia-before.png) | ![Algolia · Boost title](../../docs/gallery/algolia-ui.png) | ![Algolia · Moved up 2](../../docs/gallery/algolia-ux.png) |

**Try · 试一试**　`Boost title` → `Moved up 2`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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
