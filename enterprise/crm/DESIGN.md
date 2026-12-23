# CRM · Duplicate review · 重复线索甄别

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm)

**Audience · 使用者**　Operations · 业务后台

## Visual hierarchy · 视觉层级

Place candidate cards beside a fixed original. Let a violet selection cover the whole active card. Use a single row per identity field when comparing. Preserve the original lead ID at confirmation.

#6637b0 紫色实底标记当前候选，#f2edfc 底区保留原线索。邮箱、日期和负责人独立可读。窄屏先列候选，再列保留对象与对照表，长邮箱允许折行。

## Implementation · 组件与布局

Use the `.crm` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[Carbon · Data tables](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines). The palette and layout are original proposals.

**Same step · 截图节点**　Select L-42 as the candidate

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![CRM · DESIGN.md](design.png) | ![CRM · DESIGN.md + UX.md](design-ux.png) |

Identity fields line up and name the surviving owner. 逐字段核对邮箱与保留的负责人。
