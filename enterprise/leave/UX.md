# HRM / Odoo · Time off review · 休假审批卡片

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-leave)

> Which action does the reviewer see at each approval stage?　不同审批阶段会显示哪个审批动作？

[odoo/odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-24](https://github.com/odoo/odoo/commit/ee41652d91732b5b7a7a9cfd4c9a80e3b45c92bb) · [Project reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

## Interaction proposals · 体验建议

### Duration　时段

The card checks day, unit and period before formatting time.　卡片按日期、单位和时段组织时间。

[hr_leave_views.xml · L159–176](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/hr_holidays/views/hr_leave_views.xml#L159-L176)　`same_day` `leave_unit` `same_period`

**Proposal · 建议**　Keep morning and afternoon explicit on short requests.　短假保留上下午标识。

### Evidence　附件

The attachment control includes a count.　附件入口包含数量。

[hr_leave_views.xml · L214–223](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/hr_holidays/views/hr_leave_views.xml#L214-L223)　`supported_attachment_ids_count`

**Proposal · 建议**　Return to the same card after preview.　预览后回到原卡片，保留审核位置。

### Review　审批阶段

Approve and Validate share a handler with different visibility conditions.　批准与核准共用处理函数，显示条件不同。

[hr_leave_views.xml · L224–238](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/hr_holidays/views/hr_leave_views.xml#L224-L238)　`can_approve` `can_validate` `can_refuse` `action_approve`

**Proposal · 建议**　State the current review stage beside the action.　在动作旁写清当前是批准还是核准。

**Verify in source · 源码复核**　Identify when Validate replaces Approve.　指出核准替代批准的显示条件。

**Scope · 边界**　Actual reviewer rights require the deployed HR policy.　实际审核资格由部署环境决定。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Odoo · Time off review · 休假审批卡片 · DESIGN.md](design.png)

![Odoo · Time off review · 休假审批卡片 · DESIGN.md + UX.md](design-ux.png)
