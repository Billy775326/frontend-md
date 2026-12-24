# SCM / Replenishment rules · 补货规则

[Index · 索引](../README.md#operations) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-supply)

> Can a planner change the suggested order quantity? · 计划员能否改写建议订购量？

**Role · 岗位**　Replenishment planner · 补货计划员　　**Design language · 设计语言**　Editable grid · 可编辑表格

## Layout · 版面

Compare on-hand and forecast stock before the minimum and maximum bands. · 先比较在手与预测库存，再看补货上下限。

**Same action · 同一步操作**　Enable automatic ordering · 开启自动补货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Replenishment rules · 补货规则 · DESIGN.md](design-en.png)](design-en.png) | [![Replenishment rules · 补货规则 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Explain the quantity lock and preserve manual input. · 说明数量锁定原因并保留手动值。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#supply` · Replenishment rules · 补货规则

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-08-19](https://github.com/odoo/odoo/commit/5d739f24054bdb894239c21bef0c89820d3c6567) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
