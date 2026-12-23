# ERP · Invoice matching · 采购三单匹配

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp)

## Evidence · 业务依据

[Microsoft Dynamics 365 · Three-way matching](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching)

The matching model compares ordered price and invoice price, plus received and invoiced quantities. This fixture fixes prices and isolates one quantity mismatch.

## State and handoff · 流程与交接

INV-408 / PO-719 → hold on line 02 → receipt GR-513 → receiving query RQ-18. Returning from the receipt preserves 1 of 3 lines. No ledger entry is created.

**Try offline · 离线试走**　Open [the examples](../index.html#erp) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#erp`，先按路径操作，切换版本可保留当前步骤。

Exceptions only → Check receipt GR-513 → Back to match → Check receipt GR-513 → Send query to Receiving

**Acceptance · 验收**　RQ-18 references line 02. USD 96 remains on hold. Reject the design if someone reads USD 1,392 as the disputed amount.

## Deployment considerations · 真实接入边界

审批阈值与三单匹配容差由财务管理员配置。生产环境重新核对凭证版本、单位与币种。已有并发收货时重新匹配，不能沿用旧差额。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
