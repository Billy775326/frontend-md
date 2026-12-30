# Enterprise workflows · 企业应用与管理后台

[Gallery · 全部分类](https://github.com/Billy775326/frontend-md/wiki/Gallery#user-content-categories) · [Index · 查找案例](https://github.com/Billy775326/frontend-md/wiki/Gallery-Index) · [UX questions · 交互问题](https://github.com/Billy775326/frontend-md/wiki/UX-Questions)

29 workflows across 14 business areas draw on 18 public repositories. Select a task to compare both versions in the Wiki.

按岗位选任务，点任务名查看两版操作对照。29 个流程覆盖 14 个业务领域，参考了 18 个开源仓库。

<a name="workflows"></a>

[Administration · 系统管理](#administration) (3) · [Operations · 业务后台](#operations) (17) · [Field · 现场作业](#field) (6) · [Service · 服务与协作](#service) (3)

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`

Filter by role, project and design language. Switch modes without losing the draft. 离线版可组合筛选，切换版本时保留草稿，也可以并排对照同类任务。

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

## Local documents · 本地文档

Use **DESIGN** for layout, **UX** for decisions and recovery, and **WORKFLOW** for pinned sources and implementation limits. 每个任务目录都提供版面、交互和流程依据。打开同目录的 `demo.js` 查看交互实现。

<a name="administration"></a>

## Administration · 系统管理

| Task and role · 任务与岗位 | Reference and pattern · 参考与交互 |
| --- | --- |
| [Role mappings · 直接与继承角色](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin)<br>Access administrator · 权限管理员<br>[DESIGN](admin/DESIGN.md) · [UX](admin/UX.md) · [WORKFLOW](admin/WORKFLOW.md) · [demo.js](admin/demo.js) | Keycloak · [ADMIN](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-ADMIN)<br>Role matrix · 角色矩阵 |
| [Organization members · 组织成员角色](https://github.com/Billy775326/frontend-md/wiki/Enterprise-org)<br>Organization admin · 组织管理员<br>[DESIGN](org/DESIGN.md) · [UX](org/UX.md) · [WORKFLOW](org/WORKFLOW.md) · [demo.js](org/demo.js) | Grafana · [ADMIN](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-ADMIN)<br>Editable grid · 可编辑表格 |
| [Department access · 角色部门数据范围](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scope)<br>Access administrator · 权限管理员<br>[DESIGN](scope/DESIGN.md) · [UX](scope/UX.md) · [WORKFLOW](scope/WORKFLOW.md) · [demo.js](scope/demo.js) | 芋道 Yudao · [ADMIN](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-ADMIN)<br>Scope tree · 范围树 |

[↑ Index · 目录](#workflows)

<a name="operations"></a>

## Operations · 业务后台

| Task and role · 任务与岗位 | Reference and pattern · 参考与交互 |
| --- | --- |
| [Leave workflow · 请假发起与修订](https://github.com/Billy775326/frontend-md/wiki/Enterprise-apply)<br>Employee · 员工<br>[DESIGN](apply/DESIGN.md) · [UX](apply/UX.md) · [WORKFLOW](apply/WORKFLOW.md) · [demo.js](apply/demo.js) | 芋道 Yudao · [OA](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-OA)<br>Revision form · 修订表单 |
| [Drill to detail · 图表明细下钻](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi)<br>Analyst · 分析师<br>[DESIGN](bi/DESIGN.md) · [UX](bi/UX.md) · [WORKFLOW](bi/WORKFLOW.md) · [demo.js](bi/demo.js) | Apache Superset · [BI](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-BI)<br>Drilldown table · 下钻表格 |
| [Request for quotation · 询价转采购订单](https://github.com/Billy775326/frontend-md/wiki/Enterprise-buy)<br>Buyer · 采购员<br>[DESIGN](buy/DESIGN.md) · [UX](buy/UX.md) · [WORKFLOW](buy/WORKFLOW.md) · [demo.js](buy/demo.js) | Odoo · [ERP](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-ERP)<br>Order header · 单据状态栏 |
| [Merge opportunities · 商机合并向导](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm)<br>Sales manager · 销售主管<br>[DESIGN](crm/DESIGN.md) · [UX](crm/UX.md) · [WORKFLOW](crm/WORKFLOW.md) · [demo.js](crm/demo.js) | Odoo · [CRM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-CRM)<br>Merge wizard · 合并向导 |
| [Bulk leave review · 批量休假审批](https://github.com/Billy775326/frontend-md/wiki/Enterprise-days)<br>Supervisor · 主管<br>[DESIGN](days/DESIGN.md) · [UX](days/UX.md) · [WORKFLOW](days/WORKFLOW.md) · [demo.js](days/demo.js) | OrangeHRM · [HRM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-HRM)<br>Selectable rows · 批量选择表 |
| [Purchase invoice sources · 采购发票取数](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp)<br>Payables clerk · 应付会计<br>[DESIGN](erp/DESIGN.md) · [UX](erp/UX.md) · [WORKFLOW](erp/WORKFLOW.md) · [demo.js](erp/demo.js) | ERPNext · [ERP](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-ERP)<br>Document picker · 单据取数表单 |
| [Leave application · 移动端请假](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)<br>Employee · 员工<br>[DESIGN](hrm/DESIGN.md) · [UX](hrm/UX.md) · [WORKFLOW](hrm/WORKFLOW.md) · [demo.js](hrm/demo.js) | Frappe HR · [HRM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-HRM)<br>Mobile form · 移动表单 |
| [Compare bills of materials · 装配物料清单对比](https://github.com/Billy775326/frontend-md/wiki/Enterprise-inv)<br>Design engineer · 设计工程师<br>[DESIGN](inv/DESIGN.md) · [UX](inv/UX.md) · [WORKFLOW](inv/WORKFLOW.md) · [demo.js](inv/demo.js) | InvenTree · [PLM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-PLM)<br>Split comparison · 双栏对照 |
| [Time off review · 休假审批卡片](https://github.com/Billy775326/frontend-md/wiki/Enterprise-leave)<br>Supervisor · 主管<br>[DESIGN](leave/DESIGN.md) · [UX](leave/UX.md) · [WORKFLOW](leave/WORKFLOW.md) · [demo.js](leave/demo.js) | Odoo · [HRM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-HRM)<br>Review card · 审批卡片 |
| [Question alerts · 查询提醒](https://github.com/Billy775326/frontend-md/wiki/Enterprise-met)<br>Analyst · 分析师<br>[DESIGN](met/DESIGN.md) · [UX](met/UX.md) · [WORKFLOW](met/WORKFLOW.md) · [demo.js](met/demo.js) | Metabase · [BI](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-BI)<br>Alert builder · 提醒配置 |
| [Task decisions · 审批退回与拒绝](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa)<br>Approver · 审批人<br>[DESIGN](oa/DESIGN.md) · [UX](oa/UX.md) · [WORKFLOW](oa/WORKFLOW.md) · [demo.js](oa/demo.js) | 芋道 Yudao · [OA](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-OA)<br>Decision form · 审批决策表单 |
| [BOM check-in · 物料清单级联签入](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm)<br>Design engineer · 设计工程师<br>[DESIGN](plm/DESIGN.md) · [UX](plm/UX.md) · [WORKFLOW](plm/WORKFLOW.md) · [demo.js](plm/demo.js) | DocDokuPLM · [PLM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-PLM)<br>Revision dialog · 版本对话框 |
| [Inspection criteria · 质检判定规则](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms)<br>Inspector · 质检员<br>[DESIGN](qms/DESIGN.md) · [UX](qms/UX.md) · [WORKFLOW](qms/WORKFLOW.md) · [demo.js](qms/demo.js) | ERPNext · [QMS](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-QMS)<br>Measurement sheet · 测量记录表 |
| [Quality action · 纠正与预防措施](https://github.com/Billy775326/frontend-md/wiki/Enterprise-quality)<br>Quality engineer · 质量工程师<br>[DESIGN](quality/DESIGN.md) · [UX](quality/UX.md) · [WORKFLOW](quality/WORKFLOW.md) · [demo.js](quality/demo.js) | ERPNext · [QMS](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-QMS)<br>Revision form · 修订表单 |
| [Lead sync failures · 线索同步失败](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales)<br>Sales operations · 销售运营<br>[DESIGN](sales/DESIGN.md) · [UX](sales/UX.md) · [WORKFLOW](sales/WORKFLOW.md) · [demo.js](sales/demo.js) | Frappe CRM · [CRM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-CRM)<br>Log inspector · 日志检查器 |
| [Purchase order status · 采购计划与入库](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)<br>Buyer · 采购员<br>[DESIGN](scm/DESIGN.md) · [UX](scm/UX.md) · [WORKFLOW](scm/WORKFLOW.md) · [demo.js](scm/demo.js) | frePPLe · [SCM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-SCM)<br>Status timeline · 状态时间线 |
| [Replenishment rules · 补货规则](https://github.com/Billy775326/frontend-md/wiki/Enterprise-supply)<br>Replenishment planner · 补货计划员<br>[DESIGN](supply/DESIGN.md) · [UX](supply/UX.md) · [WORKFLOW](supply/WORKFLOW.md) · [demo.js](supply/demo.js) | Odoo · [SCM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-SCM)<br>Editable grid · 可编辑表格 |

[↑ Index · 目录](#workflows)

<a name="field"></a>

## Field · 现场作业

| Task and role · 任务与岗位 | Reference and pattern · 参考与交互 |
| --- | --- |
| [Manufacturing order · 制造单排程与生产](https://github.com/Billy775326/frontend-md/wiki/Enterprise-make)<br>Production planner · 生产计划员<br>[DESIGN](make/DESIGN.md) · [UX](make/UX.md) · [WORKFLOW](make/WORKFLOW.md) · [demo.js](make/demo.js) | Odoo · [MES](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-MES)<br>Order header · 单据状态栏 |
| [Production feedback · 生产报工审核](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes)<br>Shop operator · 报工员<br>[DESIGN](mes/DESIGN.md) · [UX](mes/UX.md) · [WORKFLOW](mes/WORKFLOW.md) · [demo.js](mes/demo.js) | KTG MES · [MES](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-MES)<br>Production counter · 数量录入台 |
| [Transfer validation · 调拨预留与确认](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pick)<br>Warehouse clerk · 仓管员<br>[DESIGN](pick/DESIGN.md) · [UX](pick/UX.md) · [WORKFLOW](pick/WORKFLOW.md) · [demo.js](pick/demo.js) | Odoo · [WMS](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-WMS)<br>Order header · 单据状态栏 |
| [Barcode picking · 扫码拣货](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scan)<br>Picker · 拣货员<br>[DESIGN](scan/DESIGN.md) · [UX](scan/UX.md) · [WORKFLOW](scan/WORKFLOW.md) · [demo.js](scan/demo.js) | ERPNext · [WMS](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-WMS)<br>Scan station · 扫码工作台 |
| [Transfer completion · 调拨完结](https://github.com/Billy775326/frontend-md/wiki/Enterprise-stock)<br>Warehouse clerk · 仓管员<br>[DESIGN](stock/DESIGN.md) · [UX](stock/UX.md) · [WORKFLOW](stock/WORKFLOW.md) · [demo.js](stock/demo.js) | InvenTree · [WMS](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-WMS)<br>Tabbed record · 页签详情 |
| [Outbound picking · 出库拣货分配](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms)<br>Picker · 拣货员<br>[DESIGN](wms/DESIGN.md) · [UX](wms/UX.md) · [WORKFLOW](wms/WORKFLOW.md) · [demo.js](wms/demo.js) | OpenBoxes · [WMS](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-WMS)<br>Allocation sheet · 批次分配表 |

[↑ Index · 目录](#workflows)

<a name="service"></a>

## Service · 服务与协作

| Task and role · 任务与岗位 | Reference and pattern · 参考与交互 |
| --- | --- |
| [Issue assignment · 问题状态与分派](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pm)<br>Project lead · 项目负责人<br>[DESIGN](pm/DESIGN.md) · [UX](pm/UX.md) · [WORKFLOW](pm/WORKFLOW.md) · [demo.js](pm/demo.js) | Redmine · [PM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-PM)<br>Issue form · 问题表单 |
| [Ticket priority · 服务工单优先级](https://github.com/Billy775326/frontend-md/wiki/Enterprise-serv)<br>Service agent · 服务台专员<br>[DESIGN](serv/DESIGN.md) · [UX](serv/UX.md) · [WORKFLOW](serv/WORKFLOW.md) · [demo.js](serv/demo.js) | GLPI · [ITSM](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-ITSM)<br>Linked selectors · 联动选择器 |
| [Bulk replies · 批量回复工单](https://github.com/Billy775326/frontend-md/wiki/Enterprise-ticket)<br>Service agent · 服务台专员<br>[DESIGN](ticket/DESIGN.md) · [UX](ticket/UX.md) · [WORKFLOW](ticket/WORKFLOW.md) · [demo.js](ticket/demo.js) | Frappe Helpdesk · [Support](https://github.com/Billy775326/frontend-md/wiki/Gallery-workflow-Support)<br>Message composer · 消息编辑器 |

[↑ Index · 目录](#workflows)

## Maintain · 维护

Add a stable folder per distinct decision. For a new domain, define bilingual labels and scope in [categories.json](categories.json). No quota applies to projects, categories or variants. Provide a real reference at a pinned revision, a role, workflow, design language, UX question and observable trial. Keep simulated records separate from source observations.

Edit `example.js` for bilingual metadata and `demo.js` for local behavior, fictional inputs and the shared screenshot action. Run `npm run enterprise:sources` online to verify upstream hashes and identifiers. After [browser setup](../README.md#verification), use `npm run test:pages -- scan --capture` to check one workflow and refresh its images. Replace `scan` with the affected folder names. For new folders run `node scripts/enterprise-data.mjs --register` first. Run `node scripts/enterprise-docs.mjs --write` and `node scripts/gallery-docs.mjs --wiki` to update documents and stage Wiki pages. Reserve `npm run enterprise:refresh` for a full rebuild.

按真实项目、岗位、业务流程和设计语言持续收录，同类可有多套方案，不设配额。每套需说明独立决策、参考依据与可复核操作。新业务领域在 [categories.json](categories.json) 填写中英文名称与范围。单页或公共组件修改只传入受影响的目录名，新增目录先更新注册表。核对本地 Wiki 工作区可运行 `npm run wiki:check`。
