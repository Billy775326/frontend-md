# MES / Odoo · Manufacturing order · 制造单排程与生产

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-make)

> What changes when production has no components to consume?　无待消耗组件时生产动作有何变化？

[odoo/odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-18](https://github.com/odoo/odoo/commit/a490dbddf5938560d48e6725cfd2148597dd8378) · [Project reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

## Interaction proposals · 体验建议

### Plan　排程

Planning depends on work orders and existing planning state.　排程入口检查工序工单与计划状态。

[mrp_production_views.xml · L287–291](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/mrp/views/mrp_production_views.xml#L287-L291)　`button_plan` `is_planned` `workorder_ids`

**Proposal · 建议**　Name the missing prerequisite for scheduling.　排程不可用时提示缺少的前提。

### Produce　生产确认

Production without component moves prompts for confirmation.　没有原料移动记录时会要求额外确认。

[mrp_production_views.xml · L277–286](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/mrp/views/mrp_production_views.xml#L277-L286)　`move_raw_ids` `button_mark_done` `confirm`

**Proposal · 建议**　Offer a way back to component review before proceeding.　在确认前提供返回核对组件的入口。

### Batch　批量完工

The batch action filters manufacturing orders by state.　批量完工按制造单状态筛选。

[mrp_production_views.xml · L247–256](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/mrp/views/mrp_production_views.xml#L247-L256)　`filtered` `confirmed` `to_close` `progress` `button_mark_done`

**Proposal · 建议**　Preview excluded orders before running a batch.　执行前列出将被排除的制造单及原因。

**Verify in source · 源码复核**　Find the no-component warning and the batch state filter.　找到无组件确认分支与批量状态条件。

**Scope · 边界**　The XML cannot establish actual consumption or output.　视图定义无法证明实际耗料与产量。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Odoo · Manufacturing order · 制造单排程与生产 · DESIGN.md](design.png)

![Odoo · Manufacturing order · 制造单排程与生产 · DESIGN.md + UX.md](design-ux.png)
