# HRM · Leave request · 员工请假

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)

## Evidence · 业务依据

[Frappe HR · Leave application](https://docs.frappe.io/hr/leave-application)

Leave requests identify dates, balances and an approver. Deduction follows approval in the referenced flow. The example restricts selection to one fictional five-day week.

## State and handoff · 流程与交接

Draft → review eligible dates → request LV-72 → pending. Zero or more than two days prevents review. The example stops before the manager decision.

**Try offline · 离线试走**　Open [the examples](../index.html#hrm) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#hrm`，先按路径操作，切换版本可保留当前步骤。

Select Tue and Wed → Remove last selection (or clear Wed) → Review dates → Change dates → Review dates → Request leave

**Acceptance · 验收**　LV-72 awaits Evan Park for March 9 and 10. Two days are still available. Ask whether the employee believes any leave has already been deducted.

## Deployment considerations · 真实接入边界

人事管理员维护假别、假期日历和额度。真实系统要隔离员工数据，提交时复核并发申请与余额。半天、跨假期和薪资结算另建规则。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
