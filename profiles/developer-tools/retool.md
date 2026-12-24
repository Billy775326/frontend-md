# Retool · Bind data to a dashboard

[All profiles](../README.md#developer-tools) · [中文选型](../../docs/catalog.zh-CN.md#developer-tools) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/retool/DESIGN.md)

**仪表盘数据绑定** — 深浅面板并排展示字段与表格预览，映射时标出受影响列。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/developer-tools/retool/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-retool) · [Run locally · 离线试用](../../examples/gallery/README.md)

An operations builder wants to preview the scope of replacing a home address mapping with a billing field.

**Same action · 同一步操作**　`Billing city` → `Lyon`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Retool · DESIGN.md](../../docs/gallery/retool-design.png)](../../docs/gallery/retool-design.png) | [![Retool · DESIGN.md + UX.md](../../docs/gallery/retool-design-ux.png)](../../docs/gallery/retool-design-ux.png) |

Inspect the proposed city mapping by record. Line up both address values and keep the name column stable for verification. 逐行对照居住和账单城市，切换字段后突出映射结果，姓名列不参与修改。

### Try it · 试一试

**给参与者的任务**　假设把地址来源改成开票地址，两位客户各会显示哪个城市？原数据已经改变了吗？

**试走路径**　切到开票城市，比较两行映射，再切回家庭城市核对原值。

`Billing city` → `Compare city fields` → `Home city`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Compare city fields` → `Paris → Lyon`　·　Undo / 返回　`Show mapped table`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L277) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/developer-tools.js#L123) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/developer-tools.js#L163) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/developer-tools.js#L109)

</details>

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
