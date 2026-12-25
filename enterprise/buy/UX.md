# ERP / Request for quotation · 询价转采购订单

[Index · 索引](../README.md#operations) · [DESIGN.md](DESIGN.md) · **UX.md** · [WORKFLOW.md](WORKFLOW.md) · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-buy)

> When does the buyer need a separate approval action? · 采购员什么时候需要单独的批准动作？

**Role · 岗位**　Buyer · 采购员　　**Design language · 设计语言**　Order header · 单据状态栏

**DESIGN.md + UX.md**　Name the handoff and isolate the approval step. · 明确交接对象，单独放置批准动作。

**Same action · 同一步操作**　Open approval review · 查看待批准动作

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Request for quotation · 询价转采购订单 · DESIGN.md](design-en.png)](design-en.png) | [![Request for quotation · 询价转采购订单 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#buy` · Request for quotation · 询价转采购订单

**Try it · 试一试**　Follow PO-708 into approval, check the handoff and approve. Undo to return to the decision. · 进入 PO-708 的待批准阶段，核对交接后批准。撤销后回到原决策点。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../patterns/forms/review.md)　Give the purchasing approver a distinct decision after the quotation handoff. A pending order can identify its next owner without implying approval.

询价交接后标明下一处理人，批准独立于转单。

## Adaptation notes · 接入其他项目时的建议

**Quotation · 发送与确认**　Name the document type in the send action. · 发送时写明发的是询价单还是采购单。

**Approval · 批准入口**　Explain the approval handoff when confirmation is pending. · 进入待批准后提示下一步由谁处理。

**Fulfillment · 履约列**　Explain the price lock beside billed quantity. · 单价锁定时关联提示已开票数量。

## Reference project · 参考项目

[Odoo · 29b724d9](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db) · [File change · 文件变更 2026-11-24](https://github.com/odoo/odoo/commit/8e2236764da419a98abba018b60707fce7427f84) · [Reference · 项目参考](https://github.com/odoo/odoo/tree/29b724d9d1df2da6df07f9e6b79a7bdefc40a8db)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。
