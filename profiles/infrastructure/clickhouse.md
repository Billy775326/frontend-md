# ClickHouse · Inspect query performance

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md)

**查询性能排查** — 亮黄突出当前指标，按扫描量排序后仍用查询标识关联详情。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Metric values lose their keys · 数值与查询标识分离

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![ClickHouse · Metric values lose their keys](../../docs/gallery/clickhouse-before.png) | ![ClickHouse · Sort by rows](../../docs/gallery/clickhouse-ui.png) | ![ClickHouse · Largest scan first](../../docs/gallery/clickhouse-ux.png) |

**Try · 试一试**　`Sort by rows` → `Largest scan first`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

<!-- gallery:end -->

## Visual evidence

Bright yellow statistics command attention on near-black surfaces.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md?plain=1#L372) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md?plain=1#L417)

## Proposed interaction

Highlight one selected metric. Align execution time, scanned rows and query ID for comparison.

## Trade-off

Turning every metric yellow gives outliers no visual priority.

## Acceptance case

Sort by scanned rows and open the longest query. Verify its identifier still matches.
