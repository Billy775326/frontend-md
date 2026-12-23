# Retool · Bind data to a dashboard

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md)

**仪表盘数据绑定** — 深浅面板并排展示字段与表格预览，映射时标出受影响列。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Field binding lacks a preview · 配置字段时看不到结果

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Retool · Field binding lacks a preview](../../docs/gallery/retool-before.png) | ![Retool · Billing city](../../docs/gallery/retool-ui.png) | ![Retool · Lyon](../../docs/gallery/retool-ux.png) |

**Try · 试一试**　`Billing city` → `Lyon`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-developer-tools)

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
