# CRM / Odoo · Merge opportunities · 商机合并向导

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm)

> Who owns the result when several salespeople are involved?　合并不同销售人员的商机时，归属如何决定？

[odoo/odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-02-13](https://github.com/odoo/odoo/commit/22d286b70edb6ecfe4814a2a3a8231998552d6d8) · [Project reference · 项目参考](https://github.com/odoo/odoo/tree/HEAD/addons/crm)

**Reading order · 阅读顺序**　Read the salesperson and team above the candidates, then compare contact and pipeline stage.　在候选清单上方查看负责人和团队，逐条对照联系人与阶段。

## Page structure · 页面结构

### Merge dialog　候选对照

The wizard presents ownership and contact columns in one dialog.　向导在同一窗口展示归属和联系人列。

[crm_merge_opportunities_views.xml · L8–37](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/crm/wizard/crm_merge_opportunities_views.xml#L8-L37)　`user_id` `team_id` `opportunity_ids` `contact_name` `email_from` `stage_id`

### Eligibility　可选范围

Default selection filters out won opportunities.　默认选择排除已赢单商机。

[crm_merge_opportunities.py · L20–33](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/crm/wizard/crm_merge_opportunities.py#L20-L33)　`active_ids` `won_status` `opportunity_ids`

### Assignment　合并后归属

A single shared salesperson can carry over. Changing the owner can recompute the team.　唯一的共同负责人可自动带入，修改负责人时可能重新选择团队。

[crm_merge_opportunities.py · L46–62](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/crm/wizard/crm_merge_opportunities.py#L46-L62)　`user_in_team` `team_id` `user_id`

**Scope · 边界**　No customer data or merge operation is included.　未读取客户记录或执行合并。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Odoo · Merge opportunities · 商机合并向导 · DESIGN.md](design.png)

![Odoo · Merge opportunities · 商机合并向导 · DESIGN.md + UX.md](design-ux.png)
