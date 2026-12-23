# Enterprise source studies · 企业应用源码案例

[Project](../README.md) · [中文说明](../docs/README.zh-CN.md) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise) · [Reader design](DESIGN.md) · [Offline reader](index.html)

16 repositories · 14 categories · 25 page studies　/　16 个公开仓库，14 个分类，25 个页面案例

Each case covers a specific page or form at a pinned revision. A repository may contribute several cases. 同一项目可覆盖多个业务页面，分类数量不限制项目数量。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。

<a name="operations"></a>

## Operations · 业务后台

| Area · 领域 | Case · 源码案例 |
| --- | --- |
|ERP | [Odoo · Request for quotation · 询价转采购订单](https://github.com/Billy775326/frontend-md/wiki/Enterprise-buy)<br>[ERPNext · Purchase invoice sources · 采购发票取数](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp) |
|SCM | [frePPLe · Purchase order status · 采购计划与入库](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)<br>[Odoo · Replenishment rules · 补货规则](https://github.com/Billy775326/frontend-md/wiki/Enterprise-supply) |
|CRM | [Odoo · Merge opportunities · 商机合并向导](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm)<br>[Frappe CRM · Lead sync failures · 线索同步失败](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales) |
|OA | [芋道 Yudao · Leave workflow · 请假发起与修订](https://github.com/Billy775326/frontend-md/wiki/Enterprise-apply)<br>[芋道 Yudao · Task decisions · 审批退回与拒绝](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa) |
|HRM | [Frappe HR · Leave application · 移动端请假](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)<br>[Odoo · Time off review · 休假审批卡片](https://github.com/Billy775326/frontend-md/wiki/Enterprise-leave) |
|QMS | [ERPNext · Inspection criteria · 质检判定规则](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)<br>[ERPNext · Quality action · 纠正与预防措施](https://github.com/Billy775326/frontend-md/wiki/Enterprise-quality) |
|PLM | [InvenTree · Compare bills of materials · 装配物料清单对比](https://github.com/Billy775326/frontend-md/wiki/Enterprise-inv)<br>[DocDokuPLM · BOM check-in · 物料清单级联签入](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm) |
|BI | [Apache Superset · Drill to detail · 图表明细下钻](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)<br>[Metabase · Question alerts · 查询提醒](https://github.com/Billy775326/frontend-md/wiki/Enterprise-met) |

<a name="field"></a>

## Field · 现场作业

| Area · 领域 | Case · 源码案例 |
| --- | --- |
|WMS | [Odoo · Transfer validation · 调拨预留与确认](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pick)<br>[OpenBoxes · Outbound picking · 出库拣货分配](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms) |
|MES | [Odoo · Manufacturing order · 制造单排程与生产](https://github.com/Billy775326/frontend-md/wiki/Enterprise-make)<br>[KTG MES · Production feedback · 生产报工审核](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes) |

<a name="administration"></a>

## Administration · 系统管理

| Area · 领域 | Case · 源码案例 |
| --- | --- |
|ADMIN | [Keycloak · Role mappings · 直接与继承角色](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)<br>[芋道 Yudao · Department access · 角色部门数据范围](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scope) |

<a name="service"></a>

## Service · 服务与协作

| Area · 领域 | Case · 源码案例 |
| --- | --- |
|ITSM | [GLPI · Ticket priority · 服务工单优先级](https://github.com/Billy775326/frontend-md/wiki/Enterprise-serv) |
|Support | [Frappe Helpdesk · Bulk replies · 批量回复工单](https://github.com/Billy775326/frontend-md/wiki/Enterprise-ticket) |
|PM | [Redmine · Issue assignment · 问题状态与分派](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pm) |

## Local documents · 本地文档

- Keycloak · Role mappings · 直接与继承角色　[DESIGN](admin/DESIGN.md) · [UX](admin/UX.md) · [Workflow](admin/WORKFLOW.md)
- 芋道 Yudao · Department access · 角色部门数据范围　[DESIGN](scope/DESIGN.md) · [UX](scope/UX.md) · [Workflow](scope/WORKFLOW.md)
- 芋道 Yudao · Leave workflow · 请假发起与修订　[DESIGN](apply/DESIGN.md) · [UX](apply/UX.md) · [Workflow](apply/WORKFLOW.md)
- 芋道 Yudao · Task decisions · 审批退回与拒绝　[DESIGN](oa/DESIGN.md) · [UX](oa/UX.md) · [Workflow](oa/WORKFLOW.md)
- Apache Superset · Drill to detail · 图表明细下钻　[DESIGN](bi/DESIGN.md) · [UX](bi/UX.md) · [Workflow](bi/WORKFLOW.md)
- Metabase · Question alerts · 查询提醒　[DESIGN](met/DESIGN.md) · [UX](met/UX.md) · [Workflow](met/WORKFLOW.md)
- Odoo · Request for quotation · 询价转采购订单　[DESIGN](buy/DESIGN.md) · [UX](buy/UX.md) · [Workflow](buy/WORKFLOW.md)
- ERPNext · Purchase invoice sources · 采购发票取数　[DESIGN](erp/DESIGN.md) · [UX](erp/UX.md) · [Workflow](erp/WORKFLOW.md)
- Odoo · Merge opportunities · 商机合并向导　[DESIGN](crm/DESIGN.md) · [UX](crm/UX.md) · [Workflow](crm/WORKFLOW.md)
- Frappe CRM · Lead sync failures · 线索同步失败　[DESIGN](sales/DESIGN.md) · [UX](sales/UX.md) · [Workflow](sales/WORKFLOW.md)
- Frappe HR · Leave application · 移动端请假　[DESIGN](hrm/DESIGN.md) · [UX](hrm/UX.md) · [Workflow](hrm/WORKFLOW.md)
- Odoo · Time off review · 休假审批卡片　[DESIGN](leave/DESIGN.md) · [UX](leave/UX.md) · [Workflow](leave/WORKFLOW.md)
- InvenTree · Compare bills of materials · 装配物料清单对比　[DESIGN](inv/DESIGN.md) · [UX](inv/UX.md) · [Workflow](inv/WORKFLOW.md)
- DocDokuPLM · BOM check-in · 物料清单级联签入　[DESIGN](plm/DESIGN.md) · [UX](plm/UX.md) · [Workflow](plm/WORKFLOW.md)
- Odoo · Manufacturing order · 制造单排程与生产　[DESIGN](make/DESIGN.md) · [UX](make/UX.md) · [Workflow](make/WORKFLOW.md)
- KTG MES · Production feedback · 生产报工审核　[DESIGN](mes/DESIGN.md) · [UX](mes/UX.md) · [Workflow](mes/WORKFLOW.md)
- Odoo · Transfer validation · 调拨预留与确认　[DESIGN](pick/DESIGN.md) · [UX](pick/UX.md) · [Workflow](pick/WORKFLOW.md)
- OpenBoxes · Outbound picking · 出库拣货分配　[DESIGN](wms/DESIGN.md) · [UX](wms/UX.md) · [Workflow](wms/WORKFLOW.md)
- Redmine · Issue assignment · 问题状态与分派　[DESIGN](pm/DESIGN.md) · [UX](pm/UX.md) · [Workflow](pm/WORKFLOW.md)
- ERPNext · Inspection criteria · 质检判定规则　[DESIGN](qms/DESIGN.md) · [UX](qms/UX.md) · [Workflow](qms/WORKFLOW.md)
- ERPNext · Quality action · 纠正与预防措施　[DESIGN](quality/DESIGN.md) · [UX](quality/UX.md) · [Workflow](quality/WORKFLOW.md)
- frePPLe · Purchase order status · 采购计划与入库　[DESIGN](scm/DESIGN.md) · [UX](scm/UX.md) · [Workflow](scm/WORKFLOW.md)
- Odoo · Replenishment rules · 补货规则　[DESIGN](supply/DESIGN.md) · [UX](supply/UX.md) · [Workflow](supply/WORKFLOW.md)
- GLPI · Ticket priority · 服务工单优先级　[DESIGN](serv/DESIGN.md) · [UX](serv/UX.md) · [Workflow](serv/WORKFLOW.md)
- Frappe Helpdesk · Bulk replies · 批量回复工单　[DESIGN](ticket/DESIGN.md) · [UX](ticket/UX.md) · [Workflow](ticket/WORKFLOW.md)

## Maintain · 维护

Edit the case metadata in `<id>/example.js`. Include the upstream commit, SHA-256 of each cited file, line ranges, identifiers, behavior, proposed changes and limits. Register its script in `index.html`. For new categories update the role index in `scripts/enterprise-docs.mjs`.

After [browser setup](../README.md#verification), run `npm run enterprise:sources` online to verify source files and identifiers. Run `npm run enterprise:refresh` to rebuild documents, images and the local Wiki preview. Run `npm run enterprise:check` to check the result. Review the behavior and proposals manually before publication.

编辑案例目录中的 `example.js`，登记固定版本与行号，区分源码行为和建议。联网校验仅核对文件与标识符，业务含义需人工复核。刷新命令只生成本地文件。
