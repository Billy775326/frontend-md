# WMS / Transfer validation · 调拨预留与确认

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pick)

> When does validation take priority over reservation? · 何时应突出确认调拨而非预留？

**Role · 岗位**　Warehouse clerk · 仓管员　　**Design language · 设计语言**　Order header · 单据状态栏

**Same action · 同一步操作**　Inspect reservation · 查看预留步骤

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Transfer validation · 调拨预留与确认 · DESIGN.md](design-en.png)](design-en.png) | [![Transfer validation · 调拨预留与确认 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Distinguish reserving stock from validating a move. · 区分预留库存与确认移动。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#pick` · Transfer validation · 调拨预留与确认

**Try it · 试一试**　Reserve 12 units. Verify that no stock moves until validation, then undo the transfer. · 预留 12 件。确认调拨前移动量应为零，确认后撤销。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-09-16](https://github.com/odoo/odoo/commit/14313fc90a302259ea85e0bec5fb0a70eedf306d) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Transfer · 调拨方向 · L72–92](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_picking_views.xml#L72-L92)　The list separates source, destination and deadline. · 清单区分来源、目的库位与截止日期。
- [Reserve · 预留与确认 · L176–181](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_picking_views.xml#L176-L181)　Reservation and validation have independent visibility checks. · 预留有单独的可见条件，确认有主次两种样式。
- [Signature · 签收入口 · L182–185](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_picking_views.xml#L182-L185)　Signature depends on an existing completed outgoing transfer and signature state. · 签名入口检查已存在的出库单、完成状态和签名状态。

No transfer, signature or stock reservation is performed. · 没有执行调拨、签名或库存预留。
