# 企业应用与管理后台

本类收录员工自助、业务处理、现场作业和系统管理等场景，涵盖从发起申请到复核权限的不同决策。

解压项目后打开 `enterprise/index.html`，切换到中文。两版使用相同的模拟数据，参考项目仅用于说明设计来源。

<a name="examples"></a>

## 目录

- [系统管理](#administration)（3）
- [业务后台](#operations)（17）
- [现场作业](#field)（6）
- [服务与协作](#service)（3）

<a name="administration"></a>

## 系统管理

| 岗位 | 任务 | 参考项目 |
| --- | --- | --- |
| 权限管理员 | [直接与继承角色](#example-admin) | Keycloak |
| 组织管理员 | [组织成员角色](#example-org) | Grafana |
| 权限管理员 | [角色部门数据范围](#example-scope) | 芋道 Yudao |

<a name="example-admin"></a>

### 直接与继承角色

**系统管理**　·　权限管理员　·　角色矩阵

管理员能在当前表格中直接移除继承角色吗？

**同一步操作**　显示继承角色

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![直接与继承角色 · DESIGN.md](admin/design.png)](admin/design.png) | [![直接与继承角色 · DESIGN.md + UX.md](admin/design-ux.png)](admin/design-ux.png) |

解释继承行禁选与撤权范围。

**试一试**　移除直接授权，继承行仍可见且不可选。撤销后应恢复两行。

[Keycloak · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-admin) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/admin/UX.md) · [↑ 目录](#examples)

<a name="example-org"></a>

### 组织成员角色

**系统管理**　·　组织管理员　·　可编辑表格

怎样判断角色是否受身份源管理？

**同一步操作**　查看身份源同步

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![组织成员角色 · DESIGN.md](org/design.png)](org/design.png) | [![组织成员角色 · DESIGN.md + UX.md](org/design-ux.png)](org/design-ux.png) |

直接展示锁定原因，无需悬停。

**试一试**　查看锁定原因，打开移除确认后取消。关闭同步后可改角色。

[Grafana · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-org) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/org/UX.md) · [↑ 目录](#examples)

<a name="example-scope"></a>

### 角色部门数据范围

**系统管理**　·　权限管理员　·　范围树

切出自定义范围后，部门选择如何提交？

**同一步操作**　选择自定义部门

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![角色部门数据范围 · DESIGN.md](scope/design.png)](scope/design.png) | [![角色部门数据范围 · DESIGN.md + UX.md](scope/design-ux.png)](scope/design-ux.png) |

区分展开与选择，说明实际提交范围。

**试一试**　收起再展开，East 应保持选中。清空勾选后核对保存限制。

[芋道 Yudao · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scope) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/scope/UX.md) · [↑ 目录](#examples)

<a name="operations"></a>

## 业务后台

| 岗位 | 任务 | 参考项目 |
| --- | --- | --- |
| 员工 | [请假发起与修订](#example-apply) | 芋道 Yudao |
| 分析师 | [图表明细下钻](#example-bi) | Apache Superset |
| 采购员 | [询价转采购订单](#example-buy) | Odoo |
| 销售主管 | [商机合并向导](#example-crm) | Odoo |
| 主管 | [批量休假审批](#example-days) | OrangeHRM |
| 应付会计 | [采购发票取数](#example-erp) | ERPNext |
| 员工 | [移动端请假](#example-hrm) | Frappe HR |
| 设计工程师 | [装配物料清单对比](#example-inv) | InvenTree |
| 主管 | [休假审批卡片](#example-leave) | Odoo |
| 分析师 | [查询提醒](#example-met) | Metabase |
| 审批人 | [审批退回与拒绝](#example-oa) | 芋道 Yudao |
| 设计工程师 | [物料清单级联签入](#example-plm) | DocDokuPLM |
| 质检员 | [质检判定规则](#example-qms) | ERPNext |
| 质量工程师 | [纠正与预防措施](#example-quality) | ERPNext |
| 销售运营 | [线索同步失败](#example-sales) | Frappe CRM |
| 采购员 | [采购计划与入库](#example-scm) | frePPLe |
| 补货计划员 | [补货规则](#example-supply) | Odoo |

<a name="example-apply"></a>

### 请假发起与修订

**办公自动化**　·　员工　·　修订表单

修改申请是否会重新发起流程？

**同一步操作**　切换到修订

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![请假发起与修订 · DESIGN.md](apply/design.png)](apply/design.png) | [![请假发起与修订 · DESIGN.md + UX.md](apply/design-ux.png)](apply/design-ux.png) |

保留输入并标出实际变动字段。

**试一试**　将结束日改回 7 月 10 日清除差异，再改为 11 日并保存修订。

[芋道 Yudao · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-apply) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/apply/UX.md) · [↑ 目录](#examples)

<a name="example-bi"></a>

### 图表明细下钻

**商业智能**　·　分析师　·　下钻表格

分析师调整明细页大小后哪些状态会改变？

**同一步操作**　切换每页条数

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![图表明细下钻 · DESIGN.md](bi/design.png)](bi/design.png) | [![图表明细下钻 · DESIGN.md + UX.md](bi/design-ux.png)](bi/design-ux.png) |

保留过滤条件，提示返回第一页。

**试一试**　从第二页切到每页四条，再筛选 East，核对四条记录合计 130 美元。

[Apache Superset · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-bi) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/bi/UX.md) · [↑ 目录](#examples)

<a name="example-buy"></a>

### 询价转采购订单

**企业资源计划**　·　采购员　·　单据状态栏

采购员什么时候需要单独的批准动作？

**同一步操作**　查看待批准动作

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![询价转采购订单 · DESIGN.md](buy/design.png)](buy/design.png) | [![询价转采购订单 · DESIGN.md + UX.md](buy/design-ux.png)](buy/design-ux.png) |

明确交接对象，单独放置批准动作。

**试一试**　进入 PO-708 的待批准阶段，核对交接后批准。撤销后回到原决策点。

[Odoo · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-buy) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/buy/UX.md) · [↑ 目录](#examples)

<a name="example-crm"></a>

### 商机合并向导

**客户关系管理**　·　销售主管　·　合并向导

合并不同销售人员的商机时，归属如何决定？

**同一步操作**　复核归属

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![商机合并向导 · DESIGN.md](crm/design.png)](crm/design.png) | [![商机合并向导 · DESIGN.md + UX.md](crm/design-ux.png)](crm/design-ux.png) |

改负责人时优先检查团队归属。

**试一试**　改给 Noah 后，将团队切到 West 再合并，随后撤销。

[Odoo · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/crm/UX.md) · [↑ 目录](#examples)

<a name="example-days"></a>

### 批量休假审批

**人力资源管理**　·　主管　·　批量选择表

怎样确认所选申请都能执行同一动作？

**同一步操作**　保留 Noah 并勾选 Ivy

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![批量休假审批 · DESIGN.md](days/design.png)](days/design.png) | [![批量休假审批 · DESIGN.md + UX.md](days/design-ux.png)](days/design-ux.png) |

只保留共同动作并解释缺失项。

**试一试**　同时选择 Noah 和 Ivy 时只有取消是共同动作。仅保留待审批后批准，再撤销。

[OrangeHRM · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-days) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/days/UX.md) · [↑ 目录](#examples)

<a name="example-erp"></a>

### 采购发票取数

**企业资源计划**　·　应付会计　·　单据取数表单

应付会计如何确定取数来源和日期口径？

**同一步操作**　切换到采购收货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![采购发票取数 · DESIGN.md](erp/design.png)](erp/design.png) | [![采购发票取数 · DESIGN.md + UX.md](erp/design-ux.png)](erp/design-ux.png) |

在取数时标明日期口径及退货限制。

**试一试**　选择收货日期再切回订单，核对两种日期各自保留。加入所选行后撤销。

[ERPNext · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-erp) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/erp/UX.md) · [↑ 目录](#examples)

<a name="example-hrm"></a>

### 移动端请假

**人力资源管理**　·　员工　·　移动表单

员工什么时候需要另选半天假日期？

**同一步操作**　选择半天假

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![移动端请假 · DESIGN.md](hrm/design.png)](hrm/design.png) | [![移动端请假 · DESIGN.md + UX.md](hrm/design-ux.png)](hrm/design-ux.png) |

根据起止日期约束半天日期。

**试一试**　选 7 月 15 日提交，撤销后缩短区间，检查越界日期能否通过。

[Frappe HR · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/hrm/UX.md) · [↑ 目录](#examples)

<a name="example-inv"></a>

### 装配物料清单对比

**产品生命周期管理**　·　设计工程师　·　双栏对照

两个装配件的重复零件怎样对照？

**同一步操作**　仅查看差异

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![装配物料清单对比 · DESIGN.md](inv/design.png)](inv/design.png) | [![装配物料清单对比 · DESIGN.md + UX.md](inv/design-ux.png)](inv/design-ux.png) |

比较数量时保留两侧位号。

**试一试**　仅查看差异，R-2 增加两件，R-1 从差异结果隐藏。

[InvenTree · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-inv) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/inv/UX.md) · [↑ 目录](#examples)

<a name="example-leave"></a>

### 休假审批卡片

**人力资源管理**　·　主管　·　审批卡片

不同审批阶段会显示哪个审批动作？

**同一步操作**　切换到核准阶段

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![休假审批卡片 · DESIGN.md](leave/design.png)](leave/design.png) | [![休假审批卡片 · DESIGN.md + UX.md](leave/design-ux.png)](leave/design-ux.png) |

把审核阶段与可用决策放在一起。

**试一试**　对照 AL-807 的核准和拒绝。展开附件后应保留选择。

[Odoo · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-leave) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/leave/UX.md) · [↑ 目录](#examples)

<a name="example-met"></a>

### 查询提醒

**商业智能**　·　分析师　·　提醒配置

分析师如何分清触发方向和检查频率？

**同一步操作**　选择低于目标

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![查询提醒 · DESIGN.md](met/design.png)](met/design.png) | [![查询提醒 · DESIGN.md + UX.md](met/design-ux.png)](met/design-ux.png) |

在保存前一并复核方向与检查频率。

**试一试**　设目标为 80、周期为每天，保存前核对低于目标的触发方向。

[Metabase · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-met) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/met/UX.md) · [↑ 目录](#examples)

<a name="example-oa"></a>

### 审批退回与拒绝

**办公自动化**　·　审批人　·　审批决策表单

审批人如何把任务退回到指定节点？

**同一步操作**　选择退回

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![审批退回与拒绝 · DESIGN.md](oa/design.png)](oa/design.png) | [![审批退回与拒绝 · DESIGN.md + UX.md](oa/design-ux.png)](oa/design-ux.png) |

展示退回目标并分开拒绝与修订。

**试一试**　选择部门经理，修改理由后退回。核对目标节点并撤销。

[芋道 Yudao · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-oa) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/oa/UX.md) · [↑ 目录](#examples)

<a name="example-plm"></a>

### 物料清单级联签入

**产品生命周期管理**　·　设计工程师　·　版本对话框

取消填写修订说明会终止级联签入吗？

**同一步操作**　打开级联签入

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![物料清单级联签入 · DESIGN.md](plm/design.png)](plm/design.png) | [![物料清单级联签入 · DESIGN.md + UX.md](plm/design-ux.png)](plm/design-ux.png) |

区分取消签入与跳过说明。

**试一试**　取消后核对签出人，再打开并跳过说明，完成无说明签入。

[DocDokuPLM · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-plm) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/plm/UX.md) · [↑ 目录](#examples)

<a name="example-qms"></a>

### 质检判定规则

**质量管理系统**　·　质检员　·　测量记录表

质检员怎样区分漏填读数和测量超限？

**同一步操作**　检查缺失读数

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![质检判定规则 · DESIGN.md](qms/design.png)](qms/design.png) | [![质检判定规则 · DESIGN.md + UX.md](qms/design-ux.png)](qms/design-ux.png) |

判定上下界前先定位缺失值。

**试一试**　先留空 B，再填 10.2，记录并撤销。试填 10.3 比较超限结果。

[ERPNext · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-qms) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/qms/UX.md) · [↑ 目录](#examples)

<a name="example-quality"></a>

### 纠正与预防措施

**质量管理系统**　·　质量工程师　·　修订表单

保存预防措施是否会关闭评审？

**同一步操作**　选择预防措施

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![纠正与预防措施 · DESIGN.md](quality/design.png)](quality/design.png) | [![纠正与预防措施 · DESIGN.md + UX.md](quality/design-ux.png)](quality/design-ux.png) |

分开措施类型与只读状态。

**试一试**　填写预防计划并保存，确认关联评审仍在处理中。

[ERPNext · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-quality) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/quality/UX.md) · [↑ 目录](#examples)

<a name="example-sales"></a>

### 线索同步失败

**客户关系管理**　·　销售运营　·　日志检查器

销售运营人员能重试哪条同步记录？

**同一步操作**　检查重试条件

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![线索同步失败 · DESIGN.md](sales/design.png)](sales/design.png) | [![线索同步失败 · DESIGN.md + UX.md](sales/design-ux.png)](sales/design-ux.png) |

分离原因和技术详情，限制重复重试。

**试一试**　对比 eu_1 和 EU，修正区域后重试并核对日志状态。

[Frappe CRM · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-sales) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/sales/UX.md) · [↑ 目录](#examples)

<a name="example-scm"></a>

### 采购计划与入库

**供应链管理**　·　采购员　·　状态时间线

采购执行完成时，库存是否已经增加？

**同一步操作**　选择已执行

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![采购计划与入库 · DESIGN.md](scm/design.png)](scm/design.png) | [![采购计划与入库 · DESIGN.md + UX.md](scm/design-ux.png)](scm/design-ux.png) |

在时间线上区分已执行与库存已增加。

**试一试**　比较已执行和已关闭。此演示中只有已关闭会增加 45 件库存。

[frePPLe · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/scm/UX.md) · [↑ 目录](#examples)

<a name="example-supply"></a>

### 补货规则

**供应链管理**　·　补货计划员　·　可编辑表格

计划员能否改写建议订购量？

**同一步操作**　开启自动补货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![补货规则 · DESIGN.md](supply/design.png)](supply/design.png) | [![补货规则 · DESIGN.md + UX.md](supply/design-ux.png)](supply/design-ux.png) |

说明数量锁定原因并保留手动值。

**试一试**　手动填 19，切到自动核对结果 30，再切回确认手动值仍为 19。

[Odoo · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-supply) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/supply/UX.md) · [↑ 目录](#examples)

<a name="field"></a>

## 现场作业

| 岗位 | 任务 | 参考项目 |
| --- | --- | --- |
| 生产计划员 | [制造单排程与生产](#example-make) | Odoo |
| 报工员 | [生产报工审核](#example-mes) | KTG MES |
| 仓管员 | [调拨预留与确认](#example-pick) | Odoo |
| 拣货员 | [扫码拣货](#example-scan) | ERPNext |
| 仓管员 | [调拨完结](#example-stock) | InvenTree |
| 拣货员 | [出库拣货分配](#example-wms) | OpenBoxes |

<a name="example-make"></a>

### 制造单排程与生产

**制造执行系统**　·　生产计划员　·　单据状态栏

无待消耗组件时生产动作有何变化？

**同一步操作**　核对无组件生产

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![制造单排程与生产 · DESIGN.md](make/design.png)](make/design.png) | [![制造单排程与生产 · DESIGN.md + UX.md](make/design-ux.png)](make/design-ux.png) |

继续之前可以直接回到组件核对。

**试一试**　返回组件核对，确认尚未完工。重新选择无组件并确认提示。

[Odoo · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-make) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/make/UX.md) · [↑ 目录](#examples)

<a name="example-mes"></a>

### 生产报工审核

**制造执行系统**　·　报工员　·　数量录入台

报工员能否在提交前发现数量超过计划？

**同一步操作**　核对报工数量

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![生产报工审核 · DESIGN.md](mes/design.png)](mes/design.png) | [![生产报工审核 · DESIGN.md + UX.md](mes/design-ux.png)](mes/design-ux.png) |

在两项旁显示合计，定位未填数量。

**试一试**　把不合格数改为 6 触发超计划提示，改为 4 后提交合计 50 件。

[KTG MES · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-mes) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/mes/UX.md) · [↑ 目录](#examples)

<a name="example-pick"></a>

### 调拨预留与确认

**仓储管理系统**　·　仓管员　·　单据状态栏

何时应突出确认调拨而非预留？

**同一步操作**　查看预留步骤

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![调拨预留与确认 · DESIGN.md](pick/design.png)](pick/design.png) | [![调拨预留与确认 · DESIGN.md + UX.md](pick/design-ux.png)](pick/design-ux.png) |

区分预留库存与确认移动。

**试一试**　预留 12 件。确认调拨前移动量应为零，确认后撤销。

[Odoo · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pick) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/pick/UX.md) · [↑ 目录](#examples)

<a name="example-scan"></a>

### 扫码拣货

**仓储管理系统**　·　拣货员　·　扫码工作台

扫描能否增加计划外的物料？

**同一步操作**　开启手动拣货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![扫码拣货 · DESIGN.md](scan/design.png)](scan/design.png) | [![扫码拣货 · DESIGN.md + UX.md](scan/design-ux.png)](scan/design-ux.png) |

说明扫描能否新增行以及数量去向。

**试一试**　输入 BX-70，对比手动与计划模式，处理后撤销新增行。

[ERPNext · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scan) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/scan/UX.md) · [↑ 目录](#examples)

<a name="example-stock"></a>

### 调拨完结

**仓储管理系统**　·　仓管员　·　页签详情

什么条件下可以完结调拨？

**同一步操作**　查看已签发状态

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![调拨完结 · DESIGN.md](stock/design.png)](stock/design.png) | [![调拨完结 · DESIGN.md + UX.md](stock/design-ux.png)](stock/design-ux.png) |

保留分配上下文并显示完结条件。

**试一试**　打开已分配页签，完结已签发调拨，核对页签名称。撤销恢复分配视图。

[InvenTree · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-stock) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/stock/UX.md) · [↑ 目录](#examples)

<a name="example-wms"></a>

### 出库拣货分配

**仓储管理系统**　·　拣货员　·　批次分配表

哪个批次有足够的可用库存满足拣货数量？

**同一步操作**　修改批次分配

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![出库拣货分配 · DESIGN.md](wms/design.png)](wms/design.png) | [![出库拣货分配 · DESIGN.md + UX.md](wms/design-ux.png)](wms/design-ux.png) |

在改数量时保持批次和效期对齐。

**试一试**　切到 B-08。原数量 4 超过可用量 3。改成 3 保存，撤销后保留批次。

[OpenBoxes · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-wms) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/wms/UX.md) · [↑ 目录](#examples)

<a name="service"></a>

## 服务与协作

| 岗位 | 任务 | 参考项目 |
| --- | --- | --- |
| 项目负责人 | [问题状态与分派](#example-pm) | Redmine |
| 服务台专员 | [服务工单优先级](#example-serv) | GLPI |
| 服务台专员 | [批量回复工单](#example-ticket) | Frappe Helpdesk |

<a name="example-pm"></a>

### 问题状态与分派

**项目管理**　·　项目负责人　·　问题表单

什么时候可以把问题指派给自己？

**同一步操作**　查看指派给我

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![问题状态与分派 · DESIGN.md](pm/design.png)](pm/design.png) | [![问题状态与分派 · DESIGN.md + UX.md](pm/design-ux.png)](pm/design-ux.png) |

显示可分派条件并保留优先级。

**试一试**　设置高优先级，切换接手资格。负责人变化时优先级应保留。

[Redmine · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pm) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/pm/UX.md) · [↑ 目录](#examples)

<a name="example-serv"></a>

### 服务工单优先级

**IT 服务管理**　·　服务台专员　·　联动选择器

紧急度与影响范围如何影响优先级？

**同一步操作**　调整影响范围

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![服务工单优先级 · DESIGN.md](serv/design.png)](serv/design.png) | [![服务工单优先级 · DESIGN.md + UX.md](serv/design-ux.png)](serv/design-ux.png) |

显示演示优先级矩阵，方便核对联动结果。

**试一试**　切至团队影响，再选紧急，对照示例矩阵登记 P1。

[GLPI · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-serv) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/serv/UX.md) · [↑ 目录](#examples)

<a name="example-ticket"></a>

### 批量回复工单

**客户支持**　·　服务台专员　·　消息编辑器

哪些工单会收到这条回复及其附件？

**同一步操作**　核对回复范围

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![批量回复工单 · DESIGN.md](ticket/design.png)](ticket/design.png) | [![批量回复工单 · DESIGN.md + UX.md](ticket/design-ux.png)](ticket/design-ux.png) |

复用草稿前先核对接收范围。

**试一试**　附上 FAQ，取消勾选 Ivy 后重新复核。模拟发送前应只剩 HD-74。

[Frappe Helpdesk · 完整案例](https://github.com/Billy775326/frontend-md/wiki/Enterprise-ticket) · [UX.md](https://github.com/Billy775326/frontend-md/blob/main/enterprise/ticket/UX.md) · [↑ 目录](#examples)
