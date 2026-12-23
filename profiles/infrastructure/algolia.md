# Algolia · Tune search relevance

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md)

**搜索相关性调优** — 深色区固定查询，浅色双列对照排名，调权时保留原基线。

## Visual evidence

Midnight bands separate query context from pale, tightly headed result sections.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md?plain=1#L544) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/algolia/DESIGN.md?plain=1#L605)

## Proposed interaction

Pin a query above paired rankings. Mark moved results with their old and new ranks.

## Trade-off

Reordering a single list hides regressions outside the top result.

## Acceptance case

Change a weight twice and verify both comparisons use the same baseline query.
