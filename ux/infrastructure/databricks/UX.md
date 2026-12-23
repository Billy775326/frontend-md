# Databricks · Trace a dataset upstream

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md?plain=1#L550) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/databricks/DESIGN.md?plain=1#L611)

**数据血缘追溯**　暖灰分区固定数据集，等宽路径逐层追溯，返回时保留版本。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#databricks`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Trace upstream** and check for **orders_raw**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show job path**. Look for **28 → sales_daily**.
3. Use **Hide job path** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-databricks) · [Profile](../../../profiles/infrastructure/databricks.md) · [All UX specs](../../README.md#infrastructure)
