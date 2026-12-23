# SCM / Odoo · Replenishment rules · 补货规则

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-supply)

> Can a planner change the suggested order quantity?　计划员能否改写建议订购量？

[odoo/odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-08-19](https://github.com/odoo/odoo/commit/5d739f24054bdb894239c21bef0c89820d3c6567) · [Project reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

## Review path · 核对路径

Forecast　预测风险 → Override　手动覆盖 → Order　订购与暂缓

### Forecast　预测风险

A warning links to forecast information for future receipts.　未来到货造成的过量风险可从警告进入预测报告。

[stock_orderpoint_views.xml · L36–45](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L36-L45)　`qty_on_hand` `qty_forecast` `unwanted_replenish`

### Override　手动覆盖

Automatic mode makes order quantity read-only.　自动模式下订购量只读。

[stock_orderpoint_views.xml · L46–54](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L46-L54)　`product_min_qty` `product_max_qty` `qty_to_order` `trigger`

### Order　订购与暂缓

Ordering depends on quantity and snoozing on manual mode.　订购入口检查数量，暂缓入口检查手动模式。

[stock_orderpoint_views.xml · L58–63](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L58-L63)　`action_replenish` `action_orderpoint_snooze` `manual`

**Verify in source · 源码复核**　Compare the quantity lock with the snooze condition.　比较数量锁定和暂缓条件。

**Scope · 边界**　No demand forecast or purchase quantity is provided.　没有提供实际需求预测和采购量。

[Download ZIP · 下载仓库](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html`. Read offline in English or Chinese. Follow source links online. 解压后可离线切换中英文和阅读模式，同类案例可并排阅读，查看上游源码需要联网。
