# HashiCorp · Review infrastructure changes

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md)

**基础设施变更审核** — 产品色标识工具，文字区分增减，筛选删除项仍能看到整体变更量。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Counts conceal affected resources · 总数掩盖移除对象

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![HashiCorp · Counts conceal affected resources](../../docs/gallery/hashicorp-before.png) | ![HashiCorp · Removals only](../../docs/gallery/hashicorp-ui.png) | ![HashiCorp · 1 of 3 changes](../../docs/gallery/hashicorp-ux.png) |

**Try · 试一试**　`Removals only` → `1 of 3 changes`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-infrastructure)

<!-- gallery:end -->

## Visual evidence

Product-specific accents divide a black canvas into recognizable tool contexts.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md?plain=1#L363) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md?plain=1#L422)

## Proposed interaction

Show environment and affected resources above the plan. Use text and symbols for additions and removals.

## Trade-off

Reusing product colors for severity creates ambiguous warnings.

## Acceptance case

Filter to removals and confirm the overall pending count remains visible.
