# SCM / Replenishment rules · 补货规则

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-supply)

> Can a planner change the suggested order quantity? · 计划员能否改写建议订购量？

**Role · 岗位**　Replenishment planner · 补货计划员　　**Design language · 设计语言**　Editable grid · 可编辑表格

**Same action · 同一步操作**　Enable automatic ordering · 开启自动补货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Replenishment rules · 补货规则 · DESIGN.md](design-en.png)](design-en.png) | [![Replenishment rules · 补货规则 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Explain the quantity lock and preserve manual input. · 说明数量锁定原因并保留手动值。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#supply` · Replenishment rules · 补货规则

**Try it · 试一试**　Enter 19 manually. Check the automatic result of 30, then switch back to recover 19. · 手动填 19，切到自动核对结果 30，再切回确认手动值仍为 19。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-08-19](https://github.com/odoo/odoo/commit/5d739f24054bdb894239c21bef0c89820d3c6567) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Forecast · 预测风险 · L36–45](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L36-L45)　A warning links to forecast information for future receipts. · 未来到货造成的过量风险可从警告进入预测报告。
- [Override · 手动覆盖 · L46–54](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L46-L54)　Automatic mode makes order quantity read-only. · 自动模式下订购量只读。
- [Order · 订购与暂缓 · L58–63](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_orderpoint_views.xml#L58-L63)　Ordering depends on quantity and snoozing on manual mode. · 订购入口检查数量，暂缓入口检查手动模式。

No demand forecast or purchase quantity is provided. · 没有提供实际需求预测和采购量。
