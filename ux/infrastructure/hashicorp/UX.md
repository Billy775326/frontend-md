# HashiCorp · Review infrastructure changes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md?plain=1#L422)

**基础设施变更审核**　产品色标识工具，文字区分增减，筛选删除项仍能看到整体变更量。

## Design fit

Product-specific accents divide a black canvas into recognizable tool contexts.

Show environment and affected resources above the plan. Use text and symbols for additions and removals.

**Trade-off** — Reusing product colors for severity creates ambiguous warnings.

## Inspect destructive changes

Keep the destructive resource name in a dedicated review line. Summarize the whole plan separately from the active filter.

Use words alongside diff signs. On stale plans require regeneration before applying. Keep the environment and total removal count visible while the plan scrolls.

**交互取舍**　单独核对将删除的资源，筛选仅删除项时依然可见整体增改删数量。

## Acceptance

Filter to removals and confirm the overall pending count remains visible.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#hashicorp`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Removals only** and check for **1 of 3 changes**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Review removal**. Look for **1 add · 1 edit · 1 delete**.
3. Use **Close removal review** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-hashicorp) · [Profile](../../../profiles/infrastructure/hashicorp.md) · [All UX specs](../../README.md#infrastructure)
