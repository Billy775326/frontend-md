# HRM / Leave application · 移动端请假

[Index · 索引](../README.md#operations) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-hrm)

> When must an employee choose a half-day date? · 员工什么时候需要另选半天假日期？

**Role · 岗位**　Employee · 员工　　**Design language · 设计语言**　Mobile form · 移动表单

## Layout · 版面

Keep the date range and half-day toggle in one mobile form. Reveal the period only when needed. · 在同一个移动表单内填写起止日期和半天开关，仅在需要时展开时段。

**Same action · 同一步操作**　Request a half day · 选择半天假

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Leave application · 移动端请假 · DESIGN.md](design-en.png)](design-en.png) | [![Leave application · 移动端请假 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Constrain the half-day picker to the chosen interval. · 根据起止日期约束半天日期。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#hrm` · Leave application · 移动端请假

## Reference project · 参考项目

[Frappe HR · 740d08f5](https://github.com/frappe/hrms/tree/740d08f52b48adebb2e44ceae254a21861c2a7dc) · [File change · 文件变更 2026-06-22](https://github.com/frappe/hrms/commit/d66082a4c530bade3e7e6c48f61fd2e3af9b4c58) · [Reference · 项目参考](https://docs.frappe.io/hr/leave-application)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
