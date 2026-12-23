# WMS / Transfer validation · 调拨预留与确认

[Index · 索引](../README.md) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-pick)

**Role · 岗位**　Warehouse clerk · 仓管员　　**Design language · 设计语言**　Order header · 单据状态栏

> When does validation take priority over reservation? · 何时应突出确认调拨而非预留？

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

## Layout · 版面

Pair the transfer direction with a reservation control before validation. · 在调拨方向下方选择是否预留，再确认移动。

**Same action · 同一步操作**　Inspect reservation · 查看预留步骤

![Transfer validation · 调拨预留与确认 · DESIGN](design-en.png)

**DESIGN.md + UX.md**　Distinguish reserving stock from validating a move. · 区分预留库存与确认移动。

![Transfer validation · 调拨预留与确认 · DESIGN + UX](design-ux-en.png)

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#pick` · Transfer validation · 调拨预留与确认

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-09-16](https://github.com/odoo/odoo/commit/14313fc90a302259ea85e0bec5fb0a70eedf306d) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)
