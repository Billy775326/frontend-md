# QMS · Incoming inspection · 来料抽检与隔离

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)

## Decision · 用户判断

An inspector must tell an unread value from a valid out-of-range reading. Recording a failure preserves evidence for disposition.

**给参与者的任务**　用第三件的读数判断这批轴该如何处理。说明 10.05 毫米和 10.08 毫米的区别。

## Interaction and trade-off · 交互与取舍

Rejecting every outlier as bad input would hide valid defects. Validate syntax first. Show the signed direction against the nearest limit and let the inspector record the outlier.

空值、格式错误和超差分开处理。规格边界计合格，允许更正未提交的测量值，登记后只记录检验结论，不能直接放行。

## Evaluation · 验证

QI-09 holds S-41 for review. Both 9.95 and 10.05 pass. A missing reading must not be interpreted as a zero measurement.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Check sample 03 at 10.08 mm

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![QMS · DESIGN.md](design.png) | ![QMS · DESIGN.md + UX.md](design-ux.png) |

The gauge and text locate a 0.03 mm upper-limit breach. 标出超上限 0.03 毫米。
