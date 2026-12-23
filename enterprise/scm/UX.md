# SCM · Delay scenarios · 缺料交期推演

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)

## Decision · 用户判断

A planner must identify which customer promise still needs intervention after expediting the same component.

**给参与者的任务**　试算加急运输能挽回哪张订单。向主管提交方案，并说明还有谁会晚收到货。

## Interaction and trade-off · 交互与取舍

Moving the forecast into the promise cell would erase the basis of comparison. Recalculate each delay while retaining both original dates.

标准运输与加急共用承诺日期。切换时同时更新到料、可交付日期和逐单影响。提交只生成待审方案，不修改客户约定。

## Evaluation · 验证

SC-14 forecasts June 16. SO-18 is one day late and SO-21 is on time. Both original promises remain.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Select Express for R-88

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![SCM · DESIGN.md](design.png) | ![SCM · DESIGN.md + UX.md](design-ux.png) |

One late order remains visible beside the recovered order. 加急后仍晚一天的订单单独标明。
