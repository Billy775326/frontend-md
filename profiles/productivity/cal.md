# Cal.com · Reserve a meeting slot

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md)

**会议时段预约** — 白底时段旁显示时区，跨日切换后确认页保留同一时刻。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L501) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/productivity.js#L27)

[Task UX.md · 专属规范](../../ux/productivity/cal/UX.md) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/productivity.js#L27)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Cal.com · DESIGN.md](../../docs/gallery/cal-design.png)](../../docs/gallery/cal-design.png) | [![Cal.com · DESIGN.md + UX.md](../../docs/gallery/cal-design-ux.png)](../../docs/gallery/cal-design-ux.png) |

**UX.md**　`Check both dates` → `Next day · 07:30`　·　Undo / 返回　`Single timezone`

Review the same appointment in both cities together. Mark the date rollover explicitly so changing display zones cannot reschedule the meeting. 把两地日期并排复核，标明东京已是次日，切换时区不改预约时刻。

**Try · 试一试**　`Tokyo` → `May 06`

[UX.md · 13. Localization](../../UX.md#13-localization) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-cal)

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
