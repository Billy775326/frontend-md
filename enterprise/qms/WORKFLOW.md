# QMS · Incoming inspection · 来料抽检与隔离

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)

## Evidence · 业务依据

[ERPNext · Quality inspection](https://docs.frappe.io/erpnext/quality-inspection)

Numeric quality checks can use minimum and maximum readings. This study holds a lot for review when any sampled piece is outside the inclusive range.

## State and handoff · 流程与交接

Two existing samples + one measured shaft → syntax check → inclusive range comparison → record inspection. Disposition stays with Quality.

**Try offline · 离线试走**　Open [the examples](../index.html#qms) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#qms`，先按路径操作，切换版本可保留当前步骤。

Try 10.05 → Check measurement → Correct reading → enter 10.08 → Check measurement → Record inspection

**Acceptance · 验收**　QI-09 holds S-41 for review. Both 9.95 and 10.05 pass. A missing reading must not be interpreted as a zero measurement.

## Deployment considerations · 真实接入边界

质检管理员维护抽样方案、量具和公差版本。生产环境校核量具有效期与单位。更正已提交数据应追加记录并保留原值。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
