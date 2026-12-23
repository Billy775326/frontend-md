# SCM · Delay scenarios · 缺料交期推演

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)

**Audience · 使用者**　Operations · 业务后台

## Visual hierarchy · 视觉层级

Read component arrival, assembly duration and readiness along a three-stop line. Place promised and modeled dates on the same row for each customer order.

焦橙 #ac410a 标示情景和节点，浅底 #fff2e7 解释影响。日期使用同一月份，延迟按自然日计算。窄屏时间线纵向排列，保留订单编号。

## Implementation · 组件与布局

Use the `.scm` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[Carbon · Data tables](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines). The palette and layout are original proposals.

**Same step · 截图节点**　Select Express for R-88

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![SCM · DESIGN.md](design.png) | ![SCM · DESIGN.md + UX.md](design-ux.png) |

One late order remains visible beside the recovered order. 加急后仍晚一天的订单单独标明。
