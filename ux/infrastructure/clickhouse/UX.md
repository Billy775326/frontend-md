# ClickHouse · Inspect query performance

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md?plain=1#L372) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/clickhouse/DESIGN.md?plain=1#L417)

**查询性能排查**　亮黄突出当前指标，按扫描量排序后仍用查询标识关联详情。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#clickhouse`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Sort by rows** and check for **Largest scan first**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare with q93**. Look for **67 M more rows**.
3. Use **Close query comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-clickhouse) · [Profile](../../../profiles/infrastructure/clickhouse.md) · [All UX specs](../../README.md#infrastructure)
