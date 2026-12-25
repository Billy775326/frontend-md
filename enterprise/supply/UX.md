# SCM / Replenishment rules · 补货规则

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-supply)

> Can a planner change the suggested order quantity? · 计划员能否改写建议订购量？

**Role · 岗位**　Replenishment planner · 补货计划员　　**Design language · 设计语言**　Editable grid · 可编辑表格

**DESIGN.md + UX.md**　Explain the quantity lock and preserve manual input. · 说明数量锁定原因并保留手动值。

**Same action · 同一步操作**　Enable automatic ordering · 开启自动补货

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Replenishment rules · 补货规则 · DESIGN.md](design-en.png)](design-en.png) | [![Replenishment rules · 补货规则 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#supply` · Replenishment rules · 补货规则

**Try it · 试一试**　Enter 19 manually. Check the automatic result of 30, then switch back to recover 19. · 手动填 19，切到自动核对结果 30，再切回确认手动值仍为 19。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Scoped input · 输入归属](../../patterns/forms/draft.md)　Pair the quantity lock with its replenishment mode. Preserve the manual number during automatic calculation and revalidate it on return.

补货数量锁定说明归属模式，切回手动后复核原值。

## Adaptation notes · 接入其他项目时的建议

**Forecast · 预测风险**　Keep outstanding receipts visible before ordering. · 下单前就近展示未到货背景。

**Override · 手动覆盖**　Explain the active rule beside the locked quantity. · 锁定数量时标明当前补货规则。

**Order · 订购与暂缓**　Make postponement scope explicit before leaving the queue. · 暂缓前说明哪些规则将离开待办。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-08-19](https://github.com/odoo/odoo/commit/5d739f24054bdb894239c21bef0c89820d3c6567) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
