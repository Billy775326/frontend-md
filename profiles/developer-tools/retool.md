# Retool · Bind data to a dashboard

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md)

**仪表盘数据绑定** — 深浅面板并排展示字段与表格预览，映射时标出受影响列。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L277) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L123)

[Task UX.md · 专属规范](../../ux/developer-tools/retool/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L163)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Retool · DESIGN.md](../../docs/gallery/retool-design.png)](../../docs/gallery/retool-design.png) | [![Retool · DESIGN.md + UX.md](../../docs/gallery/retool-design-ux.png)](../../docs/gallery/retool-design-ux.png) |

**UX.md**　`Compare city fields` → `Paris → Lyon`　·　Undo / 返回　`Show mapped table`

Inspect the proposed city mapping by record. Line up both address values and keep the name column stable for verification. 逐行对照居住和账单城市，切换字段后突出映射结果，姓名列不参与修改。

**Try · 试一试**　`Billing city` → `Lyon`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-retool)

<!-- gallery:end -->

## Visual evidence

Charcoal and bone panels with ruled grids provide strong boundaries between tools and output.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md?plain=1#L563) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md?plain=1#L634)

## Proposed interaction

Pair a field list with a live table preview. Highlight the column affected by a binding and display sample values.

## Trade-off

A detached configuration wizard hides mapping mistakes until the end.

## Acceptance case

Map two similar fields, change one and confirm only its preview column changes.
