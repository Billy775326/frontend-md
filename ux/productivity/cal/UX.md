# Cal.com · Reserve a meeting slot

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md?plain=1#L360) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/cal/DESIGN.md?plain=1#L412)

**给参与者的任务**　伦敦的同事把会议定在晚上。东京同事应该在哪一天几点加入？请证明是同一场预约。

## 会议时段预约 · User decision

A coordinator in London scheduling with Tokyo needs to communicate the correct date across midnight.

**体验目标**　白底时段旁显示时区，跨日切换后确认页保留同一时刻。

## Journey · 操作路径

**试走路径**　切换东京，核对两个日期，再回伦敦确认预约时刻没有改变。

`Tokyo` → `Check both dates` → `London`

After **Check both dates** look for `Next day`.

## Transfer and evaluation · 迁移与验证

For remote interviews show local dates in invitations. Ask each attendee for the start day in their own zone.

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the zone control beside the white slot grid. Recheck both calendar dates when a zone change moves the chosen instant past midnight.

时区紧邻时段，跨日后复核双方日期。

## Design preservation · 视觉保护

White space, rounded controls and one black action suit a sequential selection.

Keep date and time zone beside available slots. Confirm the full local date before booking.

**Trade-off** — A separate time-zone settings page hides the basis of the displayed times.

## Confirm one instant

Review the same appointment in both cities together. Mark the date rollover explicitly so changing display zones cannot reschedule the meeting.

Carry one UTC instant through timezone selection. If the slot is taken, offer nearby times in the chosen zone and preserve invitee details. Announce a date rollover in full.

**交互取舍**　把两地日期并排复核，标明东京已是次日，切换时区不改预约时刻。

## Acceptance

Change zones across a day boundary and verify the confirmation reflects the same instant.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#cal`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Tokyo** and check for **May 06**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check both dates**. Look for **Next day · 07:30**.
3. Use **Single timezone** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-cal) · [Profile](../../../profiles/productivity/cal.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
