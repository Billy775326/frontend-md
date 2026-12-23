# SCM / Odoo · Replenishment rules · 补货规则

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-supply)

> Can a planner change the suggested order quantity?　计划员能否改写建议订购量？

[odoo/odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-08-19](https://github.com/odoo/odoo/commit/5d739f24054bdb894239c21bef0c89820d3c6567) · [Project reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

## Interaction proposals · 体验建议

### Forecast　预测风险

A warning links to forecast information for future receipts.　未来到货造成的过量风险可从警告进入预测报告。

[stock_orderpoint_views.xml · L36–45](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L36-L45)　`qty_on_hand` `qty_forecast` `unwanted_replenish`

**Proposal · 建议**　Keep outstanding receipts visible before ordering.　下单前就近展示未到货背景。

### Override　手动覆盖

Automatic mode makes order quantity read-only.　自动模式下订购量只读。

[stock_orderpoint_views.xml · L46–54](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L46-L54)　`product_min_qty` `product_max_qty` `qty_to_order` `trigger`

**Proposal · 建议**　Explain the active rule beside the locked quantity.　锁定数量时标明当前补货规则。

### Order　订购与暂缓

Ordering depends on quantity and snoozing on manual mode.　订购入口检查数量，暂缓入口检查手动模式。

[stock_orderpoint_views.xml · L58–63](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L58-L63)　`action_replenish` `action_orderpoint_snooze` `manual`

**Proposal · 建议**　Make postponement scope explicit before leaving the queue.　暂缓前说明哪些规则将离开待办。

**Verify in source · 源码复核**　Compare the quantity lock with the snooze condition.　比较数量锁定和暂缓条件。

**Scope · 边界**　No demand forecast or purchase quantity is provided.　没有提供实际需求预测和采购量。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Odoo · Replenishment rules · 补货规则 · DESIGN.md](design.png)

![Odoo · Replenishment rules · 补货规则 · DESIGN.md + UX.md](design-ux.png)
