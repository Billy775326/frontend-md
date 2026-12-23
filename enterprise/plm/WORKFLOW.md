# PLM · Engineering change · 物料清单版本评审

[Enterprise · 企业应用](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm)

## Evidence · 业务依据

[Odoo · Engineering change orders](https://github.com/odoo/documentation/blob/19.0/content/applications/inventory_and_mrp/plm/manage_changes/engineering_change_orders.rst)

Engineering change orders can compare a revised bill of materials with the current version. Verification and application can be separate stages.

## State and handoff · 流程与交接

BR-240 B → draft C → filtered comparison → review request. No release action is available to this example engineer.

**Try offline · 离线试走**　Open [the examples](../index.html#plm) locally and follow the English control labels. 从解压目录打开 `enterprise/index.html#plm`，先按路径操作，切换版本可保留当前步骤。

Changed parts → Review change → Compare again → Review change → Request approval

**Acceptance · 验收**　ECO-32 waits for approval. The quantities are each 4 → 6, two additional bolts and two additional washers. B remains live.

## Deployment considerations · 真实接入边界

研发管理员配置评审与发布权限。正式应用需检查基线版本、生效日、替代料和在制工单。并发改版时重新比较。

Only the in-memory example runs here. [Browser tests](../../tests/enterprise.mjs) cover the local flow. Verify permissions, persistence and concurrent changes separately when integrating a service.
