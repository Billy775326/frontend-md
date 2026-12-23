# QMS · Incoming inspection · 来料抽检与隔离

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)

**Audience · 使用者**　Operations · 业务后台

## Visual hierarchy · 视觉层级

Place the numeric reading and unit above the range graphic. Give every sample its own row. Show the target band centered around 10.00 mm with a marker and a written deviation.

#116765 深青标记检查动作，浅绿区标记范围，茶色区提示偏离。两位小数与 mm 同时可见，超出图示范围时标记停在边缘，文字保留实测值。

## Implementation · 组件与布局

Use the `.qms` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[Carbon · Data tables](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines). The palette and layout are original proposals.

**Same step · 截图节点**　Check sample 03 at 10.08 mm

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![QMS · DESIGN.md](design.png) | ![QMS · DESIGN.md + UX.md](design-ux.png) |

The gauge and text locate a 0.03 mm upper-limit breach. 标出超上限 0.03 毫米。
