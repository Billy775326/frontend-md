# HashiCorp · Review infrastructure changes

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md)

**基础设施变更审核** — 产品色标识工具，文字区分增减，筛选删除项仍能看到整体变更量。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L389) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L87)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![HashiCorp · DESIGN.md](../../docs/gallery/hashicorp-design.png)](../../docs/gallery/hashicorp-design.png) | [![HashiCorp · DESIGN.md + UX.md](../../docs/gallery/hashicorp-design-ux.png)](../../docs/gallery/hashicorp-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

**Try · 试一试**　`Removals only` → `1 of 3 changes`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-hashicorp)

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
