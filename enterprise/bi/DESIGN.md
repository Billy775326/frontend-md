# BI · Drillthrough · 指标下钻与返回

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)

**Audience · 使用者**　Operations · 业务后台

## Visual hierarchy · 视觉层级

Use horizontal bars for regions and show the exact day total at the end of each. Fix the comparison scale across months. Keep the filtered month in both overview and detail.

靛蓝 #4545b1 标明所选月份，条长统一按 0–15 天绘制。整个条形是可聚焦按钮。窄屏缩短图形但保留区域名和确切值，明细表以订单为行。

## Implementation · 组件与布局

Use the `.bi` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[Carbon · Bar charts](https://charts.carbondesignsystem.com/bar). The palette and layout are original proposals.

**Same step · 截图节点**　Open June → West

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![BI · DESIGN.md](design.png) | ![BI · DESIGN.md + UX.md](design-ux.png) |

A sum and share reconcile the region with the month. 显示 5 + 4 + 3 的来源及全月分母。
