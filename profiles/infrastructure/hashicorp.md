# HashiCorp · Review infrastructure changes

[All profiles](../README.md#infrastructure) · [中文选型](../../docs/catalog.zh-CN.md#infrastructure) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/hashicorp/DESIGN.md)

**基础设施变更审核** — 产品色标识工具，文字区分增减，筛选删除项仍能看到整体变更量。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L389) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/infrastructure.js#L87)

[UX.md · 体验设计与取舍](../../ux/infrastructure/hashicorp/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/infrastructure.js#L100)

An operator needs to isolate destructive plan entries while retaining the total scope of a staging change.

**给参与者的任务**　这批变更里哪一项会删掉资源，影响哪个环境？只看这一项时还能说出整批规模吗？

**试走路径**　只看删除项，确认资源所属环境，再回到完整计划清点三类变更。

Both images follow **Removals only**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/infrastructure.js#L58)　`Removals only` → `Review removal` → `All changes`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![HashiCorp · DESIGN.md](../../docs/gallery/hashicorp-design.png)](../../docs/gallery/hashicorp-design.png) | [![HashiCorp · DESIGN.md + UX.md](../../docs/gallery/hashicorp-design-ux.png)](../../docs/gallery/hashicorp-design-ux.png) |

**UX.md**　`Review removal` → `1 add · 1 edit · 1 delete`　·　Undo / 返回　`Close removal review`

Keep the destructive resource name in a dedicated review line. Summarize the whole plan separately from the active filter. 单独核对将删除的资源，筛选仅删除项时依然可见整体增改删数量。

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
