# Cal.com · Reserve a meeting slot

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md)

**会议时段预约** — 白底时段旁显示时区，跨日切换后确认页保留同一时刻。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/productivity/cal/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-cal) · [Run locally · 离线试用](../../examples/gallery/README.md)

A coordinator in London scheduling with Tokyo needs to communicate the correct date across midnight.

**Same action · 同一步操作**　`Tokyo` → `May 06`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Cal.com · DESIGN.md](../../docs/gallery/cal-design.png)](../../docs/gallery/cal-design.png) | [![Cal.com · DESIGN.md + UX.md](../../docs/gallery/cal-design-ux.png)](../../docs/gallery/cal-design-ux.png) |

Review the same appointment in both cities together. Mark the date rollover explicitly so changing display zones cannot reschedule the meeting. 把两地日期并排复核，标明东京已是次日，切换时区不改预约时刻。

### Try it · 试一试

**给参与者的任务**　伦敦的同事把会议定在晚上。东京同事应该在哪一天几点加入？请证明是同一场预约。

**试走路径**　切换东京，核对两个日期，再回伦敦确认预约时刻没有改变。

`Tokyo` → `Check both dates` → `London`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Check both dates` → `Next day · 07:30`　·　Undo / 返回　`Single timezone`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 13. Localization](../../UX.md#13-localization)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L501) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L27) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L27) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/productivity.js#L18)

</details>

<!-- gallery:end -->

## Visual evidence

White space, rounded controls and one black action suit a sequential selection.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md?plain=1#L360) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md?plain=1#L412)

## Proposed interaction

Keep date and time zone beside available slots. Confirm the full local date before booking.

## Trade-off

A separate time-zone settings page hides the basis of the displayed times.

## Acceptance case

Change zones across a day boundary and verify the confirmation reflects the same instant.
