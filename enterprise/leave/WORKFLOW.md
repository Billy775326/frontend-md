# HRM / Time off review · 休假审批卡片

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-leave)

> Which action does the reviewer see at each approval stage? · 不同审批阶段会显示哪个审批动作？

**Role · 岗位**　Supervisor · 主管　　**Design language · 设计语言**　Review card · 审批卡片

**Same action · 同一步操作**　Switch to validation · 切换到核准阶段

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Time off review · 休假审批卡片 · DESIGN.md](design-en.png)](design-en.png) | [![Time off review · 休假审批卡片 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Pair the review stage with its permitted decision. · 把审核阶段与可用决策放在一起。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#leave` · Time off review · 休假审批卡片

**Try it · 试一试**　Compare validation with refusal on AL-807. Open the attachment and check that the selected decision survives. · 对照 AL-807 的核准和拒绝。展开附件后应保留选择。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-24](https://github.com/odoo/odoo/commit/ee41652d91732b5b7a7a9cfd4c9a80e3b45c92bb) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Duration · 时段 · L159–176](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/hr_holidays/views/hr_leave_views.xml#L159-L176)　The card checks day, unit and period before formatting time. · 卡片按日期、单位和时段组织时间。
- [Evidence · 附件 · L214–223](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/hr_holidays/views/hr_leave_views.xml#L214-L223)　The attachment control includes a count. · 附件入口包含数量。
- [Review · 审批阶段 · L224–238](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/hr_holidays/views/hr_leave_views.xml#L224-L238)　Approve and Validate share a handler with different visibility conditions. · 批准与核准共用处理函数，显示条件不同。

Actual reviewer rights require the deployed HR policy. · 实际审核资格由部署环境决定。
