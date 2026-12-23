# Oura · Review a daily trend

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md)

**每日趋势回顾** — 大地色摘要联动日期，缺测保留断点并说明原因。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L901) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L106)

[Task UX.md · 专属规范](../../ux/media/oura/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L137)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Oura · DESIGN.md](../../docs/gallery/oura-design.png)](../../docs/gallery/oura-design.png) | [![Oura · DESIGN.md + UX.md](../../docs/gallery/oura-design-ux.png)](../../docs/gallery/oura-design-ux.png) |

**UX.md**　`Check coverage` → `7 of 7 days`　·　Undo / 返回　`Close coverage`

Pair the visual week with a count of recorded days. Retain the missing day in the sequence and exclude it from coverage. 用覆盖天数解释缺测，周三仍占原位置，缺失值不会按零计算。

**Try · 试一试**　`Remove Wednesday` → `Wednesday missing`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-oura)

<!-- gallery:end -->

## Visual evidence

Cream and earth tones with a high-contrast serif support calm narrative summaries.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md?plain=1#L418) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md?plain=1#L488)

## Proposed interaction

Link a short daily summary to its dated trend points. Show missing readings as gaps with an explanation.

## Trade-off

A continuous line across missing days implies measurements that never happened.

## Acceptance case

Remove one day from the fixture. The graph and text summary both identify the missing reading.
