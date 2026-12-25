# ClickHouse · Inspect query performance

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md?plain=1#L372) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md?plain=1#L417)

**给参与者的任务**　最大扫描量对应的查询也最慢吗？改变排序后说明详情所属的查询。

## 查询性能排查 · User decision

A query analyst needs to separate elapsed time from scan volume without switching the query under inspection.

**体验目标**　亮黄突出当前指标，按扫描量排序后仍用查询标识关联详情。

## Journey · 操作路径

**试走路径**　按扫描量重排，对比 q93 与 q71，再按耗时还原，核对选中项。

`Sort by rows` → `Compare with q93` → `Sort by time`

After **Compare with q93** look for `67 M more` · After **Sort by time** look for `Selected q71`.

## Transfer and evaluation · 迁移与验证

For slow requests keep duration separate from payload size. Ask which query remained selected after the largest scan moved up.

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Anchor details to the query ID in the yellow metric view. Aggregate rows need a drill-down to a single execution before exposing its text.

按查询标识打开明细，汇总行先选单次执行。

## Design preservation · 视觉保护

Bright yellow statistics command attention on near-black surfaces.

Highlight one selected metric. Align execution time, scanned rows and query ID for comparison.

**Trade-off** — Turning every metric yellow gives outliers no visual priority.

## Anchor by query ID

Compare the largest scan with the longest duration by query ID. A pinned query must remain the reference when the sort changes.

Preserve the inspected query through sorting. If it leaves the time window, mark its details as historical and require explicit reselection. Never use a row index as identity.

**交互取舍**　固定 q71，排序变化时按 ID 比较扫描量与耗时，避免把新首行当成原查询。

## Acceptance

Sort by scanned rows and open the longest query. Verify its identifier still matches.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#clickhouse`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sort by rows** and check for **Largest scan first**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare with q93**. Look for **67 M more rows**.
3. Use **Close query comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-clickhouse) · [Profile](../../../profiles/infrastructure/clickhouse.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
