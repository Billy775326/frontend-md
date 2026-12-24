# HRM / Bulk leave review · 批量休假审批

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-days)

> Which actions apply to every selected request? · 怎样确认所选申请都能执行同一动作？

**Role · 岗位**　Supervisor · 主管　　**Design language · 设计语言**　Selectable rows · 批量选择表

**Same action · 同一步操作**　Select Ivy alongside Noah · 保留 Noah 并勾选 Ivy

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Bulk leave review · 批量休假审批 · DESIGN.md](design-en.png)](design-en.png) | [![Bulk leave review · 批量休假审批 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Show only common decisions and explain the missing ones. · 只保留共同动作并解释缺失项。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#days` · Bulk leave review · 批量休假审批

**Try it · 试一试**　With Noah and Ivy selected, only cancellation is shared. Keep pending requests, approve and undo. · 同时选择 Noah 和 Ivy 时只有取消是共同动作。仅保留待审批后批准，再撤销。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[OrangeHRM · 230e9cfb](https://github.com/orangehrm/orangehrm/tree/230e9cfbe33c45a81e0186d5077709171cea2c7e) · [File change · 文件变更 2024-07-01](https://github.com/orangehrm/orangehrm/commit/5e6c96d4ab2b8e6b33518bc34b2fa31366a0727d) · [Reference · 项目参考](https://help.orangehrm.com/hc/en-us/articles/360036161154-How-to-Assign-Approve-Cancel-Leave-Requests)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Selection · 选集 · L29–48](https://github.com/orangehrm/orangehrm/blob/230e9cfbe33c45a81e0186d5077709171cea2c7e/src/client/src/orangehrmLeavePlugin/components/LeaveListTable.vue#L29-L48)　The card table shares its selection with the header. · 卡片表与表头共享选集。
- [Common actions · 共同动作 · L312–336](https://github.com/orangehrm/orangehrm/blob/230e9cfbe33c45a81e0186d5077709171cea2c7e/src/client/src/orangehrmLeavePlugin/components/LeaveListTable.vue#L312-L336)　Each action checks every selected row. · 每个动作都检查所有选中行。
- [Confirmation · 确认 · L509–550](https://github.com/orangehrm/orangehrm/blob/230e9cfbe33c45a81e0186d5077709171cea2c7e/src/client/src/orangehrmLeavePlugin/components/LeaveListTable.vue#L509-L550)　Confirmation precedes processing and refresh. · 确认后处理并刷新列表。

Approval rights depend on the deployed policy. · 审批权限由实际部署决定。
