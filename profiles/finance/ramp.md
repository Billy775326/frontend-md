# Ramp · Resolve missing receipts

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md)

**缺失凭据补交** — 亮色入口跟随当前费用，上传进度按记录显示，失败单独重试。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L741) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L103)

[UX.md · 体验设计与取舍](../../ux/finance/ramp/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/finance.js#L148)

A traveler wants to retry one failed upload without touching receipts that already succeeded.

**给参与者的任务**　火车票已上传，酒店凭据失败。再次处理后为什么失败列表空了？

**试走路径**　筛选失败收据，重试酒店发票，查看空结果，再还原失败场景。

Both images follow **Retry hotel**. 两版截图对应同一步操作。

[Journey code · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/finance.js#L80)　`Failed receipts only` → `Retry hotel` → `Replay upload`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Ramp · DESIGN.md](../../docs/gallery/ramp-design.png)](../../docs/gallery/ramp-design.png) | [![Ramp · DESIGN.md + UX.md](../../docs/gallery/ramp-design-ux.png)](../../docs/gallery/ramp-design-ux.png) |

**UX.md**　`Failed receipts only` → `1 file needs attention`　·　Undo / 返回　`Show all expenses`

Filter the queue to failed files while retaining the affected expense. On successful retry replace the empty queue with an explicit completion state. 只处理失败的酒店凭证，重试成功时显示队列已清空，退出筛选核对火车票。

**Try · 试一试**　`Retry hotel` → `Hotel receipt attached`

[UX.md · 04. Actions and consequences](../../UX.md#04-actions-and-consequences) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-ramp)

<!-- gallery:end -->

## Visual evidence

Neutral stone surfaces and one acid-lime action give a queue a clear next step.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md?plain=1#L350) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md?plain=1#L412)

## Proposed interaction

Filter expenses missing evidence and attach a receipt to the selected charge. Show upload progress within that record.

## Trade-off

A single undifferentiated upload area risks attaching files to the wrong expense.

## Acceptance case

Start two uploads, fail one and retry it. Only the intended record changes.
