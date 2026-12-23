# BI · Drillthrough · 指标下钻与返回

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)

## Decision · 用户判断

An analyst needs to reconstruct the largest regional contribution without accidentally switching the reporting period.

**给参与者的任务**　六月哪个区域的累计延迟最大？展示明细如何得到这个结果，再回到六月。

## Interaction and trade-off · 交互与取舍

A pie share alone loses order-level evidence. Show the filtered sum, contributing orders and all-region denominator. Mark the last inspected bar on return.

切换月份后清除上次区域标识。下钻保留月份并列出明细加总。返回原月份继续核对，避免把总延迟天数读成订单数。

## Evaluation · 验证

June West contributes 12 of 24 late days. Returning keeps June selected. Switching months clears the prior check mark.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Open June → West

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![BI · DESIGN.md](design.png) | ![BI · DESIGN.md + UX.md](design-ux.png) |

A sum and share reconcile the region with the month. 显示 5 + 4 + 3 的来源及全月分母。
