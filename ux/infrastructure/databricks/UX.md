# Databricks · Trace a dataset upstream

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md?plain=1#L550) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md?plain=1#L611)

**给参与者的任务**　从清洗好的订单表追溯到原始记录。哪次作业连接两个版本，回来时在哪个版本？

## 数据血缘追溯 · User decision

A steward investigating a sales discrepancy needs the exact raw ancestor of a cleaned table.

**体验目标**　暖灰分区固定数据集，等宽路径逐层追溯，返回时保留版本。

## Journey · 操作路径

**试走路径**　追到原始订单，查看两段作业，再回到清洗表第四版核对路径。

`Trace upstream` → `Show job path` → `Back to clean_orders · v4`

After **Show job path** look for `orders_raw@v2` · After **Back to clean_orders · v4** look for `clean_orders`.

## Transfer and evaluation · 迁移与验证

Ask which job removed 540 orders, then switch to report v7 and ask again. Check that the analyst cites job 12 for v8 and recognises the different input and count in v7. 询问哪次作业去掉了 540 条订单，再切换至第七版重复提问。观察能否指出第八版的作业 12，并识别第七版输入与数量均不同。

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Make each monospace path segment a return point within the pinned dataset revision. Crossing into a different catalog requires a new permission check. See [lineage states](https://github.com/Billy775326/frontend-md/blob/main/ux/infrastructure/databricks/DESIGN.md).

路径逐层返回固定版本，跨目录重新校验权限。

## Design preservation · 视觉保护

Warm stone sections alternate with navy teal. Mono labels distinguish technical names.

Keep the selected dataset in a fixed header and let people step through upstream jobs with a path back.

**Trade-off** — An expanded graph of all branches overwhelms a single investigation.

## Navigate large graphs

Turn the lineage path into a versioned job trace. Preserve the original dataset revision as earlier ancestors come into view.

Expand one upstream hop at a time. When an input is restricted, identify the blocked hop and preserve the visible dataset path. Collapse deep paths from the middle.

**交互取舍**　沿血缘逐层查任务，固定目标数据版本，返回上一层时收起更早的链路。

## Attribution by revision · 按版本归因

1. Start with sales_daily v8 and inspect clean_orders v4. One upstream step reveals orders_raw v2. Job 12 removes 540 duplicates from 15,540 orders. Job 28 groups the remaining 15,000 orders into 180 store totals.
2. The breadcrumb follows the investigation upstream. The enhanced job list reads in the opposite direction, from input to report. Opening it never changes the selected dataset. Returning to an earlier step removes the unneeded upstream tail.
3. At the import batch, compact the two middle datasets in the enhanced view. Expanding them reveals exact return targets. Check source access stops at the catalogue boundary. Keep authorized steps available. Escape dismisses the restriction, then collapses the middle, then closes the job list, one action per press.
4. Switching reports starts a fresh trace at the corresponding cleaned version. Report v7 uses clean_orders v3, orders_raw v1 and job 11, which removes 300 orders. A catalogue visit preserves the trace.
5. Both snapshots and the access boundary are local examples. Production systems must authorize each cross-catalogue read before returning metadata.

### 中文操作规则

1. 从第八版日报查看第四版清洗表，向上一步到达第二版原始订单。作业 12 从 15,540 条订单中去重 540 条。作业 28 将余下 15,000 条订单按 180 家门店汇总。
2. 面包屑沿排查方向上溯，增强版作业清单按相反方向从输入指向报表。展开不改变所选数据集。返回时移除更早的上游路径。
3. 到达导入批次后，增强版收起中间两个数据集，展开后可按版本返回。跨目录检查止于权限边界，保留已授权的路径。连续按 Esc 依次关闭权限提示、收起中间节点和关闭作业清单，每次一步。
4. 切换报表后从相应的清洗表重新追溯。第七版日报使用第三版清洗表、第一版原始订单和去重 300 条的作业 11。查看目录说明不会重置路径。
5. 两份快照与权限边界均为本地样本。生产环境在返回元数据前须逐次校验跨目录读取权限。

[Example · 示例实现](../../../examples/gallery/databricks.js) · [Browser checks · 浏览器验证](../../../tests/databricks.mjs)

## Acceptance

Follow two ancestors, then step back to the same version of the intermediate dataset.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#databricks`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Trace upstream** and check for **orders_raw**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show job path**. Look for **28 → sales_daily**.
3. Use **Hide job path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-databricks) · [Profile](../../../profiles/infrastructure/databricks.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
