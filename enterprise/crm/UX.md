# CRM · Duplicate review · 重复线索甄别

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm)

## Decision · 用户判断

A coordinator needs one owner for the same customer while keeping two colleagues at the same company distinct.

**给参与者的任务**　同一家公司来了三条线索。整理重复联系，指出保留了谁的跟进记录，谁仍是独立联系人。

## Interaction and trade-off · 交互与取舍

Do not select every same-domain lead by default. Compare the mailbox and owner separately, show which activity moves and require a distinct confirmation of the surviving ID.

只匹配公司域名时保留两人。切换候选后同步更新匹配依据。合并前可取消，合并后提示哪些记录保留，不提供虚假撤销。

## Evaluation · 验证

L-17 keeps Jo and two activities. L-43 remains separate. If users cite the domain alone as evidence, revisit the comparison.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Select L-42 as the candidate

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![CRM · DESIGN.md](design.png) | ![CRM · DESIGN.md + UX.md](design-ux.png) |

Identity fields line up and name the surviving owner. 逐字段核对邮箱与保留的负责人。
