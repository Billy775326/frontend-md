# WMS / Transfer completion · 调拨完结

[Index · 索引](../README.md#field) · [DESIGN.md](DESIGN.md) · [UX.md](UX.md) · **WORKFLOW.md** · [demo.js](demo.js) · [Wiki](https://github.com/Billy775326/frontend-md/wiki/Enterprise-stock)

> When can a transfer be marked complete? · 什么条件下可以完结调拨？

**Role · 岗位**　Warehouse clerk · 仓管员　　**Design language · 设计语言**　Tabbed record · 页签详情

**Same action · 同一步操作**　Inspect issued status · 查看已签发状态

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Transfer completion · 调拨完结 · DESIGN.md](design-en.png)](design-en.png) | [![Transfer completion · 调拨完结 · DESIGN.md + UX.md](design-ux-en.png)](design-ux-en.png) |

**DESIGN.md + UX.md**　Keep allocation context while showing when completion is possible. · 保留分配上下文并显示完结条件。

## Walkthrough · 操作流程

[Download ZIP · 下载并解压](https://github.com/Billy775326/frontend-md/archive/refs/heads/main.zip) → `enterprise/index.html` → `#stock` · Transfer completion · 调拨完结

**Try it · 试一试**　Open allocations, complete the issued transfer and check the tab label. Undo to recover the allocation view. · 打开已分配页签，完结已签发调拨，核对页签名称。撤销恢复分配视图。

Undo after confirmation to revisit the input. Reset returns this case to its initial state. 确认后可撤销并继续编辑，重置只影响当前示例。

## Reference project · 参考项目

[InvenTree · 08acf996](https://github.com/inventree/InvenTree/tree/08acf996380f3c020a5e94c5b77c8363d4e4a387) · [File change · 文件变更 2026-12-11](https://github.com/inventree/InvenTree/commit/6bca164b38d64e95f9f802c3ad05ffcde6775355) · [Reference · 项目参考](https://github.com/inventree/InvenTree/tree/08acf996380f3c020a5e94c5b77c8363d4e4a387)

Local simulation with fictional records. Billy is a sample alias. Projects are design references. 模拟数据仅供本地交互，Billy 为示例昵称。参考项目不提供这些业务记录。

- [Editability · 可编辑状态 · L62–76](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/stock/TransferOrderDetail.tsx#L62-L76)　Allocation editing follows the line item setting. · 分配编辑跟随明细编辑条件。
- [Allocation tab · 分配页签 · L149–169](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/stock/TransferOrderDetail.tsx#L149-L169)　Completion changes the label from allocated to transferred stock. · 完成后页签从已分配切换为已调拨。
- [Completion · 完结 · L260–278](https://github.com/inventree/InvenTree/blob/08acf996380f3c020a5e94c5b77c8363d4e4a387/src/frontend/src/pages/stock/TransferOrderDetail.tsx#L260-L278)　Completion requires edit access and issued status. · 完结要求可编辑且已签发。

No stock is transferred. · 未调拨库存。
