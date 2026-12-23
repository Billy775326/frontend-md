# HRM · Leave request · 员工请假

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)

## Decision · 用户判断

An employee wants time away without accidentally spending more than two available days. The manager should receive only the final selection.

**给参与者的任务**　本周有两天年假余额。先考虑三天，再调整到可以提交的日期。主管还没处理时剩几天？

## Interaction and trade-off · 交互与取舍

A submit-time warning alone makes the employee count days again. Calculate the projection during selection. Undo the last addition even if dates were selected out of order.

用勾号和按下状态标记选中日。超额时保留选择并说明超出天数。返回修改时日期不丢，回执将待审批与实际扣减分开。

## Evaluation · 验证

LV-72 awaits Evan Park for March 9 and 10. Two days are still available. Ask whether the employee believes any leave has already been deducted.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Select March 10 and 11 with March 9 already selected

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![HRM · DESIGN.md](design.png) | ![HRM · DESIGN.md + UX.md](design-ux.png) |

The picker shows one excess day and offers last-selection undo. 选三天立即提示超一天，支持撤回最近选择。
