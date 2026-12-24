# Oura · Review a daily trend

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/oura/DESIGN.md)

**每日趋势回顾** — 大地色摘要联动日期，缺测保留断点并说明原因。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/media/oura/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-oura) · [Run locally · 离线试用](../../examples/gallery/README.md)

A wearer reviewing a week wants to tell a missing recording from a measured low point.

**Same action · 同一步操作**　`Remove Wednesday` → `Wednesday missing`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Oura · DESIGN.md](../../docs/gallery/oura-design.png)](../../docs/gallery/oura-design.png) | [![Oura · DESIGN.md + UX.md](../../docs/gallery/oura-design-ux.png)](../../docs/gallery/oura-design-ux.png) |

Pair the visual week with a count of recorded days. Retain the missing day in the sequence and exclude it from coverage. 用覆盖天数解释缺测，周三仍占原位置，缺失值不会按零计算。

### Try it · 试一试

**给参与者的任务**　周中有一天没有记录。你会把它解释为数值很低吗？说说这周覆盖了几天。

**试走路径**　移除周三记录，查覆盖天数，恢复后检查空缺已填。

`Remove Wednesday` → `Check coverage` → `Restore reading`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check coverage` → `7 of 7 days`　·　Undo / 返回　`Close coverage`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 08. Feedback and states](../../UX.md#08-feedback-and-states)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L901) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L70) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/media.js#L95) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/media.js#L54)

</details>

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
