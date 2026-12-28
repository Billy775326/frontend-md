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

Ask the analyst which read took longest, which scanned most rows and whose SQL remains open. Then remove q71 from the window and bring it back. Check whether anyone mistakes historical SQL for a current selection. 请分析者说出耗时最长、扫描量最大以及当前显示 SQL 的查询编号。缩短时间范围排除 q71 后再恢复，观察是否会把历史详情误认为已重新选中。

## Control choice and limits · 控件与适用边界

[Selection and detail · 选中与详情](../../../patterns/layout/inspector.md)　Anchor details to the query ID in the yellow metric view. Aggregate rows need a drill-down to a single execution before exposing its text. See [query log states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/clickhouse/DESIGN.md).

按查询标识打开明细，汇总行先选单次执行。

## Design preservation · 视觉保护

Bright yellow statistics command attention on near-black surfaces.

Highlight one selected metric. Align execution time, scanned rows and query ID for comparison.

**Trade-off** — Turning every metric yellow gives outliers no visual priority.

## Anchor by query ID

Compare the largest scan with the longest duration by query ID. A pinned query must remain the reference when the sort changes.

Preserve the inspected query through sorting. If it leaves the time window, mark its details as historical and require explicit reselection. Never use a row index as identity.

**交互取舍**　固定 q71，排序变化时按 ID 比较扫描量与耗时，避免把新首行当成原查询。

## Inspect one execution · 核对单次执行

1. Both editions use four fictional reads from a fixed snapshot. Sort descending by elapsed seconds or millions of rows. The top statistic follows the first visible result. Keep SQL, time and volume bound to the selected ID.
2. In the enhanced edition, scale the two list columns independently to their visible maxima. Compare with the largest other scan, or the longest other read when inspecting q93. Show direction and units relative to the selected query. Sorting preserves the pair. Escape or Close query comparison returns focus to the comparison control.
3. Selecting a row, changing the interval or editing the ID filter closes comparison. Match ID fragments without case sensitivity. Keep focus in the input while typing. Clear or Escape in a populated field removes the filter.
4. When the selected ID leaves the results, preserve its SQL as historical. Restoring the interval or clearing the filter cannot reactivate it. Require an explicit row selection. Disable comparison for a historical selection or a single result.
5. The one-minute window is empty. Show all reads restores the full hour and clears the filter while keeping the sort. The prototype never submits SQL or connects to a database.

### 中文操作规则

1. 两版使用同一固定时点的四条虚构查询。按秒数或百万行数降序排列。顶部统计值跟随可见首行，SQL、耗时和扫描量跟随所选编号。
2. 增强版两列分别按可见最大值缩放。与其他查询中扫描量最大的记录比较，选中 q93 时改与其他记录中耗时最长者比较。相对所选项标明差值方向和单位。排序保留比较对象。按 Esc 或关闭比较后焦点回到比较按钮。
3. 选择查询、改变区间或编辑编号筛选时关闭比较。编号支持片段匹配，忽略大小写。输入时保留焦点。在非空输入框中按 Esc 或点清除可移除筛选。
4. 所选编号离开结果集后，保留原 SQL 并标为历史。扩大时间范围或清空筛选后须重新选择。历史状态或仅一条结果时禁用比较。
5. 最近一分钟无记录。恢复全部查询会恢复一小时范围并清空筛选，排序保持不变。示例不提交 SQL，也不连接数据库。

[Query log · 示例实现](../../../examples/gallery/clickhouse.js) · [Browser checks · 浏览器验证](../../../tests/clickhouse.mjs)

## Acceptance

Sort by scanned rows and open the longest query. Verify its identifier still matches.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#clickhouse`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sort by rows** and check for **Largest scan first**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Compare with q93**. Look for **67 M more rows**.
3. Use **Close query comparison** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-clickhouse) · [Profile](../../../profiles/infrastructure/clickhouse.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
