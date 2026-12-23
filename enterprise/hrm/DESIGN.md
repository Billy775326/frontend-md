# HRM / Frappe HR · Leave application · 移动端请假

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)

> When must an employee choose a half-day date?　员工什么时候需要另选半天假日期？

[frappe/hrms · 740d08f5](https://github.com/frappe/hrms/tree/740d08f52b48adebb2e44ceae254a21861c2a7dc) · [File change · 文件变更 2026-06-22](https://github.com/frappe/hrms/commit/d66082a4c530bade3e7e6c48f61fd2e3af9b4c58) · [Project reference · 项目参考](https://docs.frappe.io/hr/leave-application)

**Reading order · 阅读顺序**　Follow the mobile form in date order. Place computed days and remaining leave next to the dates they describe.　沿手机端表单从上到下读取起止日期、半天日期和计算结果，区分请假时长与余额。

## Page structure · 页面结构

### Date range　起止日期

The end date can follow the start date until the employee chooses an end date.　自动填入的结束日可跟随开始日，手动选择的结束日单独处理。

[Form.vue · L129–158](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L129-L158)　`from_date` `to_date` `autoFilledToDate`

### Half day　半天假

The half-day control governs visibility and required state. A one-day range supplies its own date.　半天开关控制日期显隐与必填，单日可自动带入，跨日选择受起止日限制。

[Form.vue · L252–274](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L252-L274)　`half_day` `half_day_date` `from_date` `to_date`

### Leave balance　时长与余额

Duration and balance come from distinct calculations.　时长与可用余额分别计算。

[Form.vue · L211–249](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L211-L249)　`total_leave_days` `leave_balance`

**Scope · 边界**　The employee calendar, policy and approval outcome require an authorized HR installation.　实际日历、假期政策和审批结果依赖获授权的人事系统。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Frappe HR · Leave application · 移动端请假 · DESIGN.md](design.png)

![Frappe HR · Leave application · 移动端请假 · DESIGN.md + UX.md](design-ux.png)
