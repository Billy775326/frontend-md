# SCM / Purchase order status · 采购计划与入库

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)

> When does completion imply a stock increase? · 采购执行完成时，库存是否已经增加？

**Role · 岗位**　Buyer · 采购员　　**Design language · 设计语言**　Status timeline · 状态时间线

**Same action · 同一步操作**　Select completed · 选择已执行

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Purchase order status · 采购计划与入库 · DESIGN.md](design-en.png)](design-en.png) | [![Purchase order status · 采购计划与入库 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Distinguish execution from stock receipt on the timeline. · 在时间线上区分已执行与库存已增加。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#scm` · Purchase order status · 采购计划与入库

**Try it · 试一试**　Compare completed and closed. Only the latter adds 45 units in this exercise. · 比较已执行和已关闭。此演示中只有已关闭会增加 45 件库存。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[frePPLe · 23f2924b](https://github.com/frePPLe/frepple/tree/23f2924b4978361597c660ad411ae989cbf38b52) · [File change · 文件变更 2026-10-21](https://github.com/frePPLe/frepple/commit/884aea0c58e3d296289a950e9ecfc655d98c6c44) · [Reference · 项目参考](https://frepple.com/docs/current/model-reference/purchase-orders.html)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Order identity · 订单定位 · L795–836](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/freppledb/input/views/purchasing.py#L795-L836)　Stock urgency and supplier are separate columns. · 库存紧急度与供应商分别成列。
- [Ordering and receipt · 发出与接收 · L837–858](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/freppledb/input/views/purchasing.py#L837-L858)　Ordering and receipt dates have different column labels. · 计划发出与接收是两列日期。
- [Stock effect · 库存影响 · L29–44](https://github.com/frePPLe/frepple/blob/23f2924b4978361597c660ad411ae989cbf38b52/doc/model-reference/purchase-orders.rst#L29-L44)　Completed means executed before the stock increase. Closed includes delivery and stock increase. · completed 表示已执行且尚未增加库存，closed 表示已交付且库存已增加。

The model describes semantics. No supplier lead times are available. · 模型描述状态语义，此处没有供应商实际交期。
