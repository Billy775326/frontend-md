# CRM · Duplicate review · 重复线索甄别

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm)

## Evidence · 业务依据

[Odoo · Similar leads](https://github.com/odoo/documentation/blob/19.0/content/applications/sales/crm/pipeline/merge_similar.rst)

The reference prioritizes the older of two comparable leads. Shared company domains can describe different people. This sample allows one predefined pair.

## State and handoff · 流程与交接

Candidate selection → reject the domain-only pair or preview L-42 into L-17 → cancel or confirm once. A reload restores the fixture for another trial.

**Try offline · 离线试走**　Open [the examples](../index.html#crm) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#crm`，先按路径操作，切换版本可保留当前步骤。

Review merge on L-43 → select L-42 → Review merge → Cancel merge → Review merge → Merge two leads

**Acceptance · 验收**　L-17 keeps Jo and two activities. L-43 remains separate. If users cite the domain alone as evidence, revisit the comparison.

## Deployment considerations · 真实接入边界

销售管理员定义重复识别规则与合并权限。实际系统应按记录版本复核双方，检查关联商机和隐私范围，保留合并映射。共享邮箱需另行核验。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
