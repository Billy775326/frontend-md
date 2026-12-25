# SCM / Purchase order status · 采购计划与入库

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-scm)

> When does completion imply a stock increase? · 采购执行完成时，库存是否已经增加？

**Role · 岗位**　Buyer · 采购员　　**Design language · 设计语言**　Status timeline · 状态时间线

**DESIGN.md + UX.md**　Distinguish execution from stock receipt on the timeline. · 在时间线上区分已执行与库存已增加。

**Same action · 同一步操作**　Select completed · 选择已执行

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Purchase order status · 采购计划与入库 · DESIGN.md](design-en.png)](design-en.png) | [![Purchase order status · 采购计划与入库 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#scm` · Purchase order status · 采购计划与入库

**Try it · 试一试**　Compare completed and closed. Only the latter adds 45 units in this exercise. · 比较已执行和已关闭。此演示中只有已关闭会增加 45 件库存。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../patterns/feedback/live.md)　Keep the inventory change at its own point on the purchase timeline. An executed order awaiting receipt still needs a separate stock event.

执行与入库分列时间点，未收货时不能提前计入库存。

## Adaptation notes · 接入其他项目时的建议

**Order identity · 订单定位**　Keep reference visible horizontally and add text for urgency. · 横向滚动时固定引用号，紧急度补文字。

**Ordering and receipt · 发出与接收**　Show both labels when comparing delivery windows. · 比较交货窗口时保留两种日期标签，避免只写开始和结束。

**Stock effect · 库存影响**　Explain the stock consequence beside the status instead of relying on color. · 状态旁直写库存影响，避免只凭颜色推断已入库。

## Reference project · 参考项目

[frePPLe · 23f2924b](https://github.com/frePPLe/frepple/tree/23f2924b4978361597c660ad411ae989cbf38b52) · [File change · 文件变更 2026-10-21](https://github.com/frePPLe/frepple/commit/884aea0c58e3d296289a950e9ecfc655d98c6c44) · [Reference · 项目参考](https://frepple.com/docs/current/model-reference/purchase-orders.html)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
