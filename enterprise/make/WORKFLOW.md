# MES / Manufacturing order · 制造单排程与生产

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-make)

> What changes when production has no components to consume? · 无待消耗组件时生产动作有何变化？

**Role · 岗位**　Production planner · 生产计划员　　**Design language · 设计语言**　Order header · 单据状态栏

**Same action · 同一步操作**　Review production without components · 核对无组件生产

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Manufacturing order · 制造单排程与生产 · DESIGN.md](design-en.png)](design-en.png) | [![Manufacturing order · 制造单排程与生产 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Provide a direct return to materials before continuing. · 继续之前可以直接回到组件核对。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#make` · Manufacturing order · 制造单排程与生产

**Try it · 试一试**　Return to components and verify that production has not been confirmed. Retry without components and acknowledge the warning. · 返回组件核对，确认尚未完工。重新选择无组件并确认提示。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-18](https://github.com/odoo/odoo/commit/a490dbddf5938560d48e6725cfd2148597dd8378) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Plan · 排程 · L287–291](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/mrp/views/mrp_production_views.xml#L287-L291)　Planning depends on work orders and existing planning state. · 排程入口检查工序工单与计划状态。
- [Produce · 生产确认 · L277–286](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/mrp/views/mrp_production_views.xml#L277-L286)　Production without component moves prompts for confirmation. · 没有原料移动记录时会要求额外确认。
- [Batch · 批量完工 · L247–256](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/mrp/views/mrp_production_views.xml#L247-L256)　The batch action filters manufacturing orders by state. · 批量完工按制造单状态筛选。

The XML cannot establish actual consumption or output. · 视图定义无法证明实际耗料与产量。
