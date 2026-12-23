# Cal.com · Reserve a meeting slot

[All profiles](../README.md#productivity) · [中文选型](../../docs/catalog.zh-CN.md#productivity) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md)

**会议时段预约** — 白底时段旁显示时区，跨日切换后确认页保留同一时刻。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Time without date or zone · 预约时刻缺少日期和时区

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Cal.com · Time without date or zone](../../docs/gallery/cal-before.png) | ![Cal.com · Tokyo](../../docs/gallery/cal-ui.png) | ![Cal.com · May 06](../../docs/gallery/cal-ux.png) |

**Try · 试一试**　`Tokyo` → `May 06`

[UX.md · 13. Localization](../../UX.md#13-localization) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-productivity)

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
