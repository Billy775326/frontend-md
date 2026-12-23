# WMS · Short picking · 库位扫描与短拣

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms)

**Audience · 使用者**　Field · 现场作业

## Visual hierarchy · 视觉层级

Use a single 720 px maximum picking lane. The location is the largest monospace text. Place item and unit above the scan target. After validation, collapse the destination to a verified location strip.

深色站点栏 #1e2a2c 与黄色主动作 #ffcb38 配合，黄色上用深字。扫描与数量控件至少 56px 高。手持屏按库位、物料、实拣数、差额顺序阅读。错误贴近输入，保留设备键盘的 Enter 路径。

## Implementation · 组件与布局

Use the `.wms` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[Dynamics 365 · Mobile instructions](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/mobile-app-titles-instructions). The palette and layout are original proposals.

**Same step · 截图节点**　Verify A-12 and enter 6 EA

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![WMS · DESIGN.md](design.png) | ![WMS · DESIGN.md + UX.md](design-ux.png) |

The two-unit remainder updates before confirmation. 确认前显示待重分配的两件。
