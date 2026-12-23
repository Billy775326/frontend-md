# ERP · Invoice matching · 采购三单匹配

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp)

## Decision · 用户判断

An AP analyst must decide whether line 02 has enough supporting evidence before posting. A missing receipt and a supplier overcharge need different follow-up.

**给参与者的任务**　核对这张发票，找出需要补证的项目并告知相应岗位。现在账上发生了什么？

## Interaction and trade-off · 交互与取舍

Do not bury each source in its own detail drawer. At the exception, show 20 billed minus 16 received, then four units at USD 24. Keep the filter when checking GR-513.

缩小到异常行后，直接解释数量与金额的关系。收货岗可以补凭证，应付岗只能发起核查。送查后保留挂起状态，不能出现“已入账”反馈。

## Evaluation · 验证

RQ-18 references line 02. USD 96 remains on hold. Reject the design if someone reads USD 1,392 as the disputed amount.

Observe the task without naming controls first. Repeat after a reset in the other mode. These are proposed checks, with fictional data and no participant results.

**Same step · 截图节点**　Exceptions only · INV-408

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| ![ERP · DESIGN.md](design.png) | ![ERP · DESIGN.md + UX.md](design-ux.png) |

Unmatched units and their value stay beside line 02. 同一差异行显示 4 件和 96 美元。
