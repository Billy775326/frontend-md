# OA · Return for revision · 串行审批与退回

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa)

## Evidence · 业务依据

[Power Automate · Sequential approvals](https://learn.microsoft.com/en-us/power-automate/sequential-modern-approvals)

Sequential approvals distinguish stages and decisions. Returning an incomplete request to its author is a local extension with a review screen.

## State and handoff · 流程与交接

Applicant → team lead → return for revision. Finance only follows an approved first stage. Approval, delegation and resubmission are outside this fixture.

**Try offline · 离线试走**　Open [the examples](../index.html#oa) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#oa`，先按路径操作，切换版本可保留当前步骤。

Type Check date. → Add agenda request (or write a note) → Preview return → Edit note → Preview return → Return to Lin

**Acceptance · 验收**　OA-116 returns to Lin with the full note. Verify that Finance still reads Not started. Ask the lead to explain how this differs from final refusal.

## Deployment considerations · 真实接入边界

流程管理员配置审批顺序与必交附件。真实系统应对当前节点、审批代理和请求版本二次校验。撤回与退回分别保留历史。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
