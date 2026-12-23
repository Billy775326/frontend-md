# MES · Production reporting · 工序报工

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes)

## Decision · 用户判断

An operator reports one interval without mixing lifetime output with newly produced pieces. The next shift needs both yield and work remaining.

**给参与者的任务**　上班次报了 48 件，其中 1 件不合格。本次合格 20 件，毛刺 2 件。记录后向交班人说明还剩多少。

## Interaction and trade-off · 交互与取舍

A single completion percentage hides rejected units. Show the recorded batch first and project the unsaved change separately. Require a reason for any reject count above zero.

在同一工位对照已报和预计累计值。超出剩余 32 件时阻止复核，缺少原因时保留输入并定位到原因框。返回修正后使用最新数字。

## Evaluation · 验证

RP-71 reports 70 processed, 67 good, 3 rejected and 10 left. Reject a display that permits 70 to be mistaken for accepted output.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　20 good, 2 rejected, Burr selected

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![MES · DESIGN.md](design.png) | ![MES · DESIGN.md + UX.md](design-ux.png) |

A live projection distinguishes processed and accepted totals. 录入中区分累计加工与合格数。
