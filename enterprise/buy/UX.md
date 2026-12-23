# ERP / Odoo · Request for quotation · 询价转采购订单

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-buy)

> When does the buyer need a separate approval action?　采购员什么时候需要单独的批准动作？

[odoo/odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-24](https://github.com/odoo/odoo/commit/8e2236764da419a98abba018b60707fce7427f84) · [Project reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

## Interaction proposals · 体验建议

### Quotation　发送与确认

Draft and sent states both expose confirmation.　草稿与已发送状态均有确认入口。

[purchase_views.xml · L115–122](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L115-L122)　`action_rfq_send` `button_confirm` `draft` `sent`

**Proposal · 建议**　Name the document type in the send action.　发送时写明发的是询价单还是采购单。

### Approval　批准入口

Approval has state and group restrictions.　批准入口受状态和用户组约束。

[purchase_views.xml · L116–119](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L116-L119)　`button_approve` `groups`

**Proposal · 建议**　Explain the approval handoff when confirmation is pending.　进入待批准后提示下一步由谁处理。

### Fulfillment　履约列

Billed quantity affects unit price editing.　已开票数量影响单价可编辑性。

[purchase_views.xml · L299–311](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L299-L311)　`qty_received` `qty_invoiced` `price_unit`

**Proposal · 建议**　Explain the price lock beside billed quantity.　单价锁定时关联提示已开票数量。

**Verify in source · 源码复核**　Trace confirmation and approval to separate buttons.　指出确认和批准各自的显示条件。

**Scope · 边界**　View declarations do not specify local approval limits.　视图无法确定企业实际审批额度。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Odoo · Request for quotation · 询价转采购订单 · DESIGN.md](design.png)

![Odoo · Request for quotation · 询价转采购订单 · DESIGN.md + UX.md](design-ux.png)
