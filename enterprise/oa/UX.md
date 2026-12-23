# OA · Return for revision · 串行审批与退回

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa)

## Decision · 用户判断

A team lead must explain what is missing and who receives the request. Finance should not see a new task during revision.

**给参与者的任务**　活动申请只有报价，请让申请人补齐材料。看看现在由谁处理，财务是否已经收到待办。

## Interaction and trade-off · 交互与取舍

Avoid a generic reject icon next to the request title. Let the reviewer add an agenda request to their existing note and check the actual recipient before returning it.

缺少议程时允许附加具体要求，已有意见不能被覆盖。预览时显示申请人和财务节点的后果。空白退回定位到意见框。

## Evaluation · 验证

OA-116 returns to Lin with the full note. Verify that Finance still reads Not started. Ask the lead to explain how this differs from final refusal.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Add an agenda request to the revision note

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![OA · DESIGN.md](design.png) | ![OA · DESIGN.md + UX.md](design-ux.png) |

The helper appends one request and identifies the next recipient. 快捷补充意见并说明下一位处理人。
