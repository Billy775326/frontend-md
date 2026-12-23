# Oura · Review a daily trend

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md)

**每日趋势回顾** — 大地色摘要联动日期，缺测保留断点并说明原因。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Missing readings look continuous · 连续图形隐藏缺测日期

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Oura · Missing readings look continuous](../../docs/gallery/oura-before.png) | ![Oura · Remove Wednesday](../../docs/gallery/oura-ui.png) | ![Oura · Wednesday missing](../../docs/gallery/oura-ux.png) |

**Try · 试一试**　`Remove Wednesday` → `Wednesday missing`

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-media)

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
