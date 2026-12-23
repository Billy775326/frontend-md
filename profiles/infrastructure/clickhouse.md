# ClickHouse · Inspect query performance

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md)

**查询性能排查** — 亮黄突出当前指标，按扫描量排序后仍用查询标识关联详情。

## Visual evidence

Bright yellow statistics command attention on near-black surfaces.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md?plain=1#L372) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md?plain=1#L417)

## Proposed interaction

Highlight one selected metric. Align execution time, scanned rows and query ID for comparison.

## Trade-off

Turning every metric yellow gives outliers no visual priority.

## Acceptance case

Sort by scanned rows and open the longest query. Verify its identifier still matches.
