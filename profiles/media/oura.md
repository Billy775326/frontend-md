# Oura · Review a daily trend

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md)

**每日趋势回顾** — 大地色摘要联动日期，缺测保留断点并说明原因。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L901) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L106)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Oura · DESIGN.md](../../docs/gallery/oura-design.png)](../../docs/gallery/oura-design.png) | [![Oura · DESIGN.md + UX.md](../../docs/gallery/oura-design-ux.png)](../../docs/gallery/oura-design-ux.png) |

Compare records and inspect the relevant detail together. Keep the selected item when returning. 把对照数据和详情放在同一视野，返回时保留选择。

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
