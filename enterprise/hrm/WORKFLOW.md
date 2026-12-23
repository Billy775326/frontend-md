# HRM / Frappe HR · Leave application · 移动端请假

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)

> When must an employee choose a half-day date?　员工什么时候需要另选半天假日期？

[frappe/hrms · 740d08f5](https://github.com/frappe/hrms/tree/740d08f52b48adebb2e44ceae254a21861c2a7dc) · [File change · 文件变更 2026-06-22](https://github.com/frappe/hrms/commit/d66082a4c530bade3e7e6c48f61fd2e3af9b4c58) · [Project reference · 项目参考](https://docs.frappe.io/hr/leave-application)

## Review path · 核对路径

Date range　起止日期 → Half day　半天假 → Leave balance　时长与余额

### Date range　起止日期

The end date can follow the start date until the employee chooses an end date.　自动填入的结束日可跟随开始日，手动选择的结束日单独处理。

[Form.vue · L129–158](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L129-L158)　`from_date` `to_date` `autoFilledToDate`

### Half day　半天假

The half-day control governs visibility and required state. A one-day range supplies its own date.　半天开关控制日期显隐与必填，单日可自动带入，跨日选择受起止日限制。

[Form.vue · L252–274](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L252-L274)　`half_day` `half_day_date` `from_date` `to_date`

### Leave balance　时长与余额

Duration and balance come from distinct calculations.　时长与可用余额分别计算。

[Form.vue · L211–249](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L211-L249)　`total_leave_days` `leave_balance`

**Verify in source · 源码复核**　Locate the single-day shortcut and explain why a multi-day request needs a separate date.　指出单日自动带入的条件及跨日时需要选定半天日期的原因。

**Scope · 边界**　The employee calendar, policy and approval outcome require an authorized HR installation.　实际日历、假期政策和审批结果依赖获授权的人事系统。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。
