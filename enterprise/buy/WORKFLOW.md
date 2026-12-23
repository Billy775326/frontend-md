# ERP / Odoo · Request for quotation · 询价转采购订单

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-buy)

> When does the buyer need a separate approval action?　采购员什么时候需要单独的批准动作？

[odoo/odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-24](https://github.com/odoo/odoo/commit/8e2236764da419a98abba018b60707fce7427f84) · [Project reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

## Review path · 核对路径

Quotation　发送与确认 → Approval　批准入口 → Fulfillment　履约列

### Quotation　发送与确认

Draft and sent states both expose confirmation.　草稿与已发送状态均有确认入口。

[purchase_views.xml · L115–122](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L115-L122)　`action_rfq_send` `button_confirm` `draft` `sent`

### Approval　批准入口

Approval has state and group restrictions.　批准入口受状态和用户组约束。

[purchase_views.xml · L116–119](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L116-L119)　`button_approve` `groups`

### Fulfillment　履约列

Billed quantity affects unit price editing.　已开票数量影响单价可编辑性。

[purchase_views.xml · L299–311](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/purchase/views/purchase_views.xml#L299-L311)　`qty_received` `qty_invoiced` `price_unit`

**Verify in source · 源码复核**　Trace confirmation and approval to separate buttons.　指出确认和批准各自的显示条件。

**Scope · 边界**　View declarations do not specify local approval limits.　视图无法确定企业实际审批额度。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。
