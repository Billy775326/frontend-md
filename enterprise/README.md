# Enterprise workflows · 企业应用

[Project](../README.md) · [中文说明](../docs/README.zh-CN.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Enterprise) · [Shared design](DESIGN.md) · [Interactive examples](index.html)

Choose by actor and decision. These ten application examples and one administrator example use independently authored visual systems and synthetic records. Each covers a single workflow across multiple views. The original [134 visual references](../profiles/README.md) remain separately indexed.

按角色选型。10 类企业应用各演示一条业务流程，另有一个跨系统的管理员示例。每套可单独读取视觉规则、体验设计和状态变化。控件使用英文，任务与设计说明提供中文。示例没有接入生产系统。

| Audience · 角色 | Walkthrough · 任务 | Documents · 方案 |
| --- | --- | --- |
| Administration · 系统管理 | [ADMIN · Scoped access · 管理员授权与审计](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin) | [DESIGN](admin/DESIGN.md) · [UX](admin/UX.md) · [Workflow](admin/WORKFLOW.md) |
| Field · 现场作业 | [WMS · Short picking · 库位扫描与短拣](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms) | [DESIGN](wms/DESIGN.md) · [UX](wms/UX.md) · [Workflow](wms/WORKFLOW.md) |
| Field · 现场作业 | [MES · Production reporting · 工序报工](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes) | [DESIGN](mes/DESIGN.md) · [UX](mes/UX.md) · [Workflow](mes/WORKFLOW.md) |
| Operations · 业务后台 | [ERP · Invoice matching · 采购三单匹配](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp) | [DESIGN](erp/DESIGN.md) · [UX](erp/UX.md) · [Workflow](erp/WORKFLOW.md) |
| Operations · 业务后台 | [OA · Return for revision · 串行审批与退回](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa) | [DESIGN](oa/DESIGN.md) · [UX](oa/UX.md) · [Workflow](oa/WORKFLOW.md) |
| Operations · 业务后台 | [CRM · Duplicate review · 重复线索甄别](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm) | [DESIGN](crm/DESIGN.md) · [UX](crm/UX.md) · [Workflow](crm/WORKFLOW.md) |
| Operations · 业务后台 | [SCM · Delay scenarios · 缺料交期推演](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm) | [DESIGN](scm/DESIGN.md) · [UX](scm/UX.md) · [Workflow](scm/WORKFLOW.md) |
| Operations · 业务后台 | [PLM · Engineering change · 物料清单版本评审](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm) | [DESIGN](plm/DESIGN.md) · [UX](plm/UX.md) · [Workflow](plm/WORKFLOW.md) |
| Operations · 业务后台 | [QMS · Incoming inspection · 来料抽检与隔离](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms) | [DESIGN](qms/DESIGN.md) · [UX](qms/UX.md) · [Workflow](qms/WORKFLOW.md) |
| Operations · 业务后台 | [BI · Drillthrough · 指标下钻与返回](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi) | [DESIGN](bi/DESIGN.md) · [UX](bi/UX.md) · [Workflow](bi/WORKFLOW.md) |
| Self-service · 员工自助 | [HRM · Leave request · 员工请假](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm) | [DESIGN](hrm/DESIGN.md) · [UX](hrm/UX.md) · [Workflow](hrm/WORKFLOW.md) |

## Try a workflow · 离线操作

Download and extract the repository. Open `enterprise/index.html` and pick a workflow. Change modes at the same step. Each workflow keeps its own draft until **Reset** or reload. A reset affects the selected workflow. Reload clears all examples, including local audit history. The page makes no network requests. Open the Markdown files in your editor for the full guidance.

下载解压后双击 `enterprise/index.html`，也可在本地文件地址末尾加 `#wms` 或 `#admin`。两版共用虚构数据和业务约束。切换工作流后返回会恢复上次输入。Reset 只重置当前场景，刷新清除所有示例状态。仓库授权演示与现场拣货使用独立样本，不会互相修改。

For example, try a short pick as a warehouse worker. Then use the admin demo to test whether a reviewer can adjust stock. These are separate simulated identities. Access checks in a browser cannot enforce a real policy.

## Coverage · 范围

An ERP receipt query does not post an invoice. HRM stops at a pending request. A short pick has no scanner or inventory integration. A production report does not operate equipment. OA illustrates the return branch. CRM merges only a predefined pair. SCM submits a proposal. PLM stops before release. QMS records an inspection. BI uses two months of fixture data. The access example has one grant and no server.

本批没有覆盖整套进销存、薪酬、人事档案、仓库出入库全链、设备联动、全部审批分支或组织权限继承。每份 WORKFLOW.md 都列出实际边界与接入时需要单独验证的规则。

## Maintain · 维护

After [browser setup](../README.md#verification), run `npm run enterprise:check` at the repository root. Run `npm run enterprise:refresh` to recapture the paired PNGs and stage the native Wiki pages in `wiki-preview/`. Review both sides before publishing. These commands never update GitHub.

Every workflow has a public source in WORKFLOW.md and a pattern reference in DESIGN.md. Adapt the underlying decision to the local product. The fixtures, controls, palettes and screenshots are original proposals. No vendor endorsement or measured usability improvement is implied.
