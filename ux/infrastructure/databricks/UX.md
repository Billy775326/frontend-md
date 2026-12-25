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

In report lineage pair each source with a revision. Record whether a user attributes a transformation to the adjacent job.

## Control choice and limits · 控件与适用边界

[Ancestry and paths · 层级与路径](../../../patterns/navigation/breadcrumb.md)　Make each monospace path segment a return point within the pinned dataset revision. Crossing into a different catalog requires a new permission check.

路径逐层返回固定版本，跨目录重新校验权限。

## Design preservation · 视觉保护

Warm stone sections alternate with navy teal. Mono labels distinguish technical names.

Keep the selected dataset in a fixed header and let people step through upstream jobs with a path back.

**Trade-off** — An expanded graph of all branches overwhelms a single investigation.

## Navigate large graphs

Turn the lineage path into a versioned job trace. Preserve the original dataset revision as earlier ancestors come into view.

Expand one upstream hop at a time. When an input is restricted, identify the blocked hop and preserve the visible dataset path. Collapse deep paths from the middle.

**交互取舍**　沿血缘逐层查任务，固定目标数据版本，返回上一层时收起更早的链路。

## Acceptance

Follow two ancestors, then step back to the same version of the intermediate dataset.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#databricks`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Trace upstream** and check for **orders_raw**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show job path**. Look for **28 → sales_daily**.
3. Use **Hide job path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-databricks) · [Profile](../../../profiles/infrastructure/databricks.md) · [All UX specs](../../README.md#infrastructure)

[Interaction path](../../../examples/gallery/routes/infrastructure.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
