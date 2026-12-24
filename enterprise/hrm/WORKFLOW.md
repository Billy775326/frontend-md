# HRM / Leave application · 移动端请假

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)

> When must an employee choose a half-day date? · 员工什么时候需要另选半天假日期？

**Role · 岗位**　Employee · 员工　　**Design language · 设计语言**　Mobile form · 移动表单

**Same action · 同一步操作**　Request a half day · 选择半天假

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Leave application · 移动端请假 · DESIGN.md](design-en.png)](design-en.png) | [![Leave application · 移动端请假 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Constrain the half-day picker to the chosen interval. · 根据起止日期约束半天日期。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#hrm` · Leave application · 移动端请假

**Try it · 试一试**　Choose July 15 and submit. Undo, then shorten the interval and check whether the now-invalid date can pass. · 选 7 月 15 日提交，撤销后缩短区间，检查越界日期能否通过。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Frappe HR · 740d08f5](https://github.com/frappe/hrms/tree/740d08f52b48adebb2e44ceae254a21861c2a7dc) · [File change · 文件变更 2026-06-22](https://github.com/frappe/hrms/commit/d66082a4c530bade3e7e6c48f61fd2e3af9b4c58) · [Reference · 项目参考](https://docs.frappe.io/hr/leave-application)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Date range · 起止日期 · L129–158](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L129-L158)　The end date can follow the start date until the employee chooses an end date. · 自动填入的结束日可跟随开始日，手动选择的结束日单独处理。
- [Half day · 半天假 · L252–274](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L252-L274)　The half-day control governs visibility and required state. A one-day range supplies its own date. · 半天开关控制日期显隐与必填，单日可自动带入，跨日选择受起止日限制。
- [Leave balance · 时长与余额 · L211–249](https://github.com/frappe/hrms/blob/740d08f52b48adebb2e44ceae254a21861c2a7dc/frontend/src/views/leave/Form.vue#L211-L249)　Duration and balance come from distinct calculations. · 时长与可用余额分别计算。

The employee calendar, policy and approval outcome require an authorized HR installation. · 实际日历、假期政策和审批结果依赖获授权的人事系统。
