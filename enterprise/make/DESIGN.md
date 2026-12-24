# MES / Manufacturing order · 制造单排程与生产

[Index · 索引](../README.md#field) · **DESIGN.md** · [UX.md](UX.md) · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-make)

> What changes when production has no components to consume? · 无待消耗组件时生产动作有何变化？

**Role · 岗位**　Production planner · 生产计划员　　**Design language · 设计语言**　Order header · 单据状态栏

## Layout · 版面

Place the order and planned output above the components. Show the production decision below. · 先展示制造单与计划产量，再展示组件，最后放置生产确认动作。

**Same action · 同一步操作**　Review production without components · 核对无组件生产

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Manufacturing order · 制造单排程与生产 · DESIGN.md](design-en.png)](design-en.png) | [![Manufacturing order · 制造单排程与生产 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Provide a direct return to materials before continuing. · 继续之前可以直接回到组件核对。

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#make` · Manufacturing order · 制造单排程与生产

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-18](https://github.com/odoo/odoo/commit/a490dbddf5938560d48e6725cfd2148597dd8378) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
