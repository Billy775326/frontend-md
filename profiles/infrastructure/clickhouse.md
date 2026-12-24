# ClickHouse · Inspect query performance

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md)

**查询性能排查** — 亮黄突出当前指标，按扫描量排序后仍用查询标识关联详情。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/infrastructure/clickhouse/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-clickhouse) · [Run locally · 离线试用](../../examples/gallery/README.md)

A query analyst needs to separate elapsed time from scan volume without switching the query under inspection.

**Same action · 同一步操作**　`Sort by rows` → `Largest scan first`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![ClickHouse · DESIGN.md](../../docs/gallery/clickhouse-design.png)](../../docs/gallery/clickhouse-design.png) | [![ClickHouse · DESIGN.md + UX.md](../../docs/gallery/clickhouse-design-ux.png)](../../docs/gallery/clickhouse-design-ux.png) |

Compare the largest scan with the longest duration by query ID. A pinned query must remain the reference when the sort changes. 固定 q71，排序变化时按 ID 比较扫描量与耗时，避免把新首行当成原查询。

### Try it · 试一试

**给参与者的任务**　最大扫描量对应的查询也最慢吗？改变排序后说明详情所属的查询。

**试走路径**　按扫描量重排，对比 q93 与 q71，再按耗时还原，核对选中项。

`Sort by rows` → `Compare with q93` → `Sort by time`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare with q93` → `67 M more rows`　·　Undo / 返回　`Close query comparison`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 06. Lists and tables](../../UX.md#06-lists-and-tables)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L357) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L27) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L32) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L19)

</details>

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
