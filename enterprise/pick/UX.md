# WMS / Odoo · Transfer validation · 调拨预留与确认

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [example.js](example.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pick)

> When does validation take priority over reservation?　何时应突出确认调拨而非预留？

[odoo/odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-09-16](https://github.com/odoo/odoo/commit/14313fc90a302259ea85e0bec5fb0a70eedf306d) · [Project reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

## Interaction proposals · 体验建议

### Transfer　调拨方向

The list separates source, destination and deadline.　清单区分来源、目的库位与截止日期。

[stock_picking_views.xml · L72–92](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_picking_views.xml#L72-L92)　`location_id` `location_dest_id` `date_deadline`

**Proposal · 建议**　Preserve both endpoints while scrolling.　横向浏览时同时保留调拨起点与终点。

### Reserve　预留与确认

Reservation and validation have independent visibility checks.　预留有单独的可见条件，确认有主次两种样式。

[stock_picking_views.xml · L176–181](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_picking_views.xml#L176-L181)　`action_assign` `show_check_availability` `button_validate` `validate_button_style`

**Proposal · 建议**　Explain why stock can be reserved before validating a movement.　在预留旁说明与实际确认移动的区别。

### Signature　签收入口

Signature depends on an existing completed outgoing transfer and signature state.　签名入口检查已存在的出库单、完成状态和签名状态。

[stock_picking_views.xml · L182–185](https://github.com/odoo/odoo/blob/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db/addons/stock/views/stock_picking_views.xml#L182-L185)　`picking_type_code` `outgoing` `done` `is_signed`

**Proposal · 建议**　Show signature status without repeating the signing action.　已签收时保留状态，避免重复签名入口。

**Verify in source · 源码复核**　Locate the style flag and signature guard.　核对确认样式与签名显示条件。

**Scope · 边界**　No transfer, signature or stock reservation is performed.　没有执行调拨、签名或库存预留。

These images show our source reader. UX proposals have not been tested with participants. 对照图展示本项目的源码解读与 UX 建议，未采集产品运行截图、用户研究结果或业务记录。

![Odoo · Transfer validation · 调拨预留与确认 · DESIGN.md](design.png)

![Odoo · Transfer validation · 调拨预留与确认 · DESIGN.md + UX.md](design-ux.png)
