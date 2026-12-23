# Databricks · Trace a dataset upstream

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md)

**数据血缘追溯** — 暖灰分区固定数据集，等宽路径逐层追溯，返回时保留版本。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Lineage has no path back · 血缘关系没有返回路径

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Databricks · Lineage has no path back](../../docs/gallery/databricks-before.png) | ![Databricks · Trace upstream](../../docs/gallery/databricks-ui.png) | ![Databricks · orders_raw](../../docs/gallery/databricks-ux.png) |

**Try · 试一试**　`Trace upstream` → `orders_raw`

[UX.md · 02. Navigation](../../UX.md#02-navigation) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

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
