# ERP / Request for quotation · 询价转采购订单

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-buy)

> When does the buyer need a separate approval action? · 采购员什么时候需要单独的批准动作？

**Role · 岗位**　Buyer · 采购员　　**Design language · 设计语言**　Order header · 单据状态栏

**Same action · 同一步操作**　Open approval review · 查看待批准动作

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Request for quotation · 询价转采购订单 · DESIGN.md](design-en.png)](design-en.png) | [![Request for quotation · 询价转采购订单 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Name the handoff and isolate the approval step. · 明确交接对象，单独放置批准动作。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#buy` · Request for quotation · 询价转采购订单

**Try it · 试一试**　Follow PO-708 into approval, check the handoff and approve. Undo to return to the decision. · 进入 PO-708 的待批准阶段，核对交接后批准。撤销后回到原决策点。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-24](https://github.com/odoo/odoo/commit/8e2236764da419a98abba018b60707fce7427f84) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Quotation · 发送与确认 · L115–122](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L115-L122)　Draft and sent states both expose confirmation. · 草稿与已发送状态均有确认入口。
- [Approval · 批准入口 · L116–119](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L116-L119)　Approval has state and group restrictions. · 批准入口受状态和用户组约束。
- [Fulfillment · 履约列 · L299–311](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L299-L311)　Billed quantity affects unit price editing. · 已开票数量影响单价可编辑性。

View declarations do not specify local approval limits. · 视图无法确定企业实际审批额度。
