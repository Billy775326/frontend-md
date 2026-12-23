# Ramp · Resolve missing receipts

[All profiles](../README.md#finance) · [中文选型](../../docs/catalog.zh-CN.md#finance) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/ramp/DESIGN.md)

**缺失凭据补交** — 亮色入口跟随当前费用，上传进度按记录显示，失败单独重试。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L741) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/finance.js#L103)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Ramp · DESIGN.md](../../docs/gallery/ramp-design.png)](../../docs/gallery/ramp-design.png) | [![Ramp · DESIGN.md + UX.md](../../docs/gallery/ramp-design-ux.png)](../../docs/gallery/ramp-design-ux.png) |

Filter rows while keeping Trip report nearby. Clear an unmatched query to restore the table. 在表格中筛选记录，同时核对 Trip report。无匹配时可清除条件，恢复原列表。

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
