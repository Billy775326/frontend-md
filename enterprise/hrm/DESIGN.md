# HRM · Leave request · 员工请假

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)

**Audience · 使用者**　Self-service · 员工自助

## Visual hierarchy · 视觉层级

Build a weekly picker with a date number inside each day button. Use an editorial heading above short labels and a soft green leave statement to the right. Keep the weekday order fixed when space shrinks.

#285749 深绿标识自助区，#eaf4ed 衬托假期余额。日期格保留星期、日期和选择符号，按下状态用原生按钮语义表达。小屏余额移到日期下方，五个工作日仍在同一行。

## Implementation · 组件与布局

Use the `.hrm` rules in [styles.css](../styles.css) and the [workflow view](example.js). The [shared visual rules](../DESIGN.md) cover focus, typography and the 700 px layout change. Keep the same task identity, palette and fixtures in both modes.

Pattern reference · 组件参考　[GOV.UK · Check answers](https://design-system.service.gov.uk/patterns/check-answers/). The palette and layout are original proposals.

**Same step · 截图节点**　Select March 10 and 11 with March 9 already selected

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![HRM · DESIGN.md](design.png) | ![HRM · DESIGN.md + UX.md](design-ux.png) |

The picker shows one excess day and offers last-selection undo. 选三天立即提示超一天，支持撤回最近选择。
