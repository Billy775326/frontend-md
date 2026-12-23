# PLM · Engineering change · 物料清单版本评审

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm)

**Audience · 使用者**　Operations · 业务后台

## Visual hierarchy · 视觉层级

Use a fine drafting grid behind an opaque parts table. Indent child parts with a path and an arrow. Align live B and draft C in monospace columns.

浅蓝网点保留图纸感，#205e84 指向评审动作。删除线、下划线和带符号的数量共同表达差异。窄屏允许表格内部滚动，父项编号在过滤后保留。

## Implementation · 组件与布局

Use the `.plm` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[Carbon · Data tables](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines). The palette and layout are original proposals.

**Same step · 截图节点**　Choose Changed parts

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![PLM · DESIGN.md](design.png) | ![PLM · DESIGN.md + UX.md](design-ux.png) |

Both additions retain parent 20 and live revision B. 两个增量仍能追溯到父项 20。
