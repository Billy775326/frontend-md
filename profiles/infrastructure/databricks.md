# Databricks · Trace a dataset upstream

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md)

**数据血缘追溯** — 暖灰分区固定数据集，等宽路径逐层追溯，返回时保留版本。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L373) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L62)

[UX.md · 体验设计与取舍](../../ux/infrastructure/databricks/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L67)

A steward investigating a sales discrepancy needs the exact raw ancestor of a cleaned table.

**给参与者的任务**　从清洗好的订单表追溯到原始记录。哪次作业连接两个版本，回来时在哪个版本？

**试走路径**　追到原始订单，查看两段作业，再回到清洗表第四版核对路径。

Both images follow **Trace upstream**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L36)　`Trace upstream` → `Show job path` → `Back to clean_orders · v4`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Databricks · DESIGN.md](../../docs/gallery/databricks-design.png)](../../docs/gallery/databricks-design.png) | [![Databricks · DESIGN.md + UX.md](../../docs/gallery/databricks-design-ux.png)](../../docs/gallery/databricks-design-ux.png) |

**UX.md**　`Show job path` → `28 → sales_daily`　·　Undo / 返回　`Hide job path`

Turn the lineage path into a versioned job trace. Preserve the original dataset revision as earlier ancestors come into view. 沿血缘逐层查任务，固定目标数据版本，返回上一层时收起更早的链路。

**Try · 试一试**　`Trace upstream` → `orders_raw`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-databricks)

<!-- gallery:end -->

## Visual evidence

Warm stone sections alternate with navy teal. Mono labels distinguish technical names.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md?plain=1#L550) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md?plain=1#L611)

## Proposed interaction

Keep the selected dataset in a fixed header and let people step through upstream jobs with a path back.

## Trade-off

An expanded graph of all branches overwhelms a single investigation.

## Acceptance case

Follow two ancestors, then step back to the same version of the intermediate dataset.
