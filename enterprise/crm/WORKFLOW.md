# CRM / Merge opportunities · 商机合并向导

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-crm)

> Who owns the result when several salespeople are involved? · 合并不同销售人员的商机时，归属如何决定？

**Role · 岗位**　Sales manager · 销售主管　　**Design language · 设计语言**　Merge wizard · 合并向导

**Same action · 同一步操作**　Review reassignment · 复核归属

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Merge opportunities · 商机合并向导 · DESIGN.md](design-en.png)](design-en.png) | [![Merge opportunities · 商机合并向导 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Check team membership before accepting an owner change. · 改负责人时优先检查团队归属。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#crm` · Merge opportunities · 商机合并向导

**Try it · 试一试**　Switch the owner to Noah. Match the team to West before merging, then undo the merge. · 改给 Noah 后，将团队切到 West 再合并，随后撤销。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-02-13](https://github.com/odoo/odoo/commit/22d286b70edb6ecfe4814a2a3a8231998552d6d8) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/HEAD/addons/crm)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Merge dialog · 候选对照 · L8–37](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/crm/wizard/crm_merge_opportunities_views.xml#L8-L37)　The wizard presents ownership and contact columns in one dialog. · 向导在同一窗口展示归属和联系人列。
- [Eligibility · 可选范围 · L20–33](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/crm/wizard/crm_merge_opportunities.py#L20-L33)　Default selection filters out won opportunities. · 默认选择排除已赢单商机。
- [Assignment · 合并后归属 · L46–62](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/crm/wizard/crm_merge_opportunities.py#L46-L62)　A single shared salesperson can carry over. Changing the owner can recompute the team. · 唯一的共同负责人可自动带入，修改负责人时可能重新选择团队。

No customer data or merge operation is included. · 未读取客户记录或执行合并。
