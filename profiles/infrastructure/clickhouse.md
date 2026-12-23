# ClickHouse · Inspect query performance

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md)

**查询性能排查** — 亮黄突出当前指标，按扫描量排序后仍用查询标识关联详情。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L357) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L27)

[UX.md · 体验设计与取舍](../../ux/infrastructure/clickhouse/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L32)

A query analyst needs to separate elapsed time from scan volume without switching the query under inspection.

**给参与者的任务**　最大扫描量对应的查询也最慢吗？改变排序后说明详情所属的查询。

**试走路径**　按扫描量重排，对比 q93 与 q71，再按耗时还原，核对选中项。

Both images follow **Sort by rows**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L19)　`Sort by rows` → `Compare with q93` → `Sort by time`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![ClickHouse · DESIGN.md](../../docs/gallery/clickhouse-design.png)](../../docs/gallery/clickhouse-design.png) | [![ClickHouse · DESIGN.md + UX.md](../../docs/gallery/clickhouse-design-ux.png)](../../docs/gallery/clickhouse-design-ux.png) |

**UX.md**　`Compare with q93` → `67 M more rows`　·　Undo / 返回　`Close query comparison`

Compare the largest scan with the longest duration by query ID. A pinned query must remain the reference when the sort changes. 固定 q71，排序变化时按 ID 比较扫描量与耗时，避免把新首行当成原查询。

**Try · 试一试**　`Sort by rows` → `Largest scan first`

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-clickhouse)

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
