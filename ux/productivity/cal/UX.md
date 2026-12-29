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

For a remote interview, ask each participant for both local start dates after switching cities and replacing a lost slot. Compare wrong dates and abandoned reservations across editions. If the review adds exits without reducing date errors, try showing both dates inline.

远程面试中请参与者切换城市、替换被占时段后说出两地日期。比较两版的日期错误和放弃次数。若复核增加退出却未减少日期错误，改测直接展示两地日期的方案。

## Control choice and limits · 控件与适用边界

[Review before acting · 操作前复核](../../../patterns/forms/review.md)　Keep the zone control beside the white slot grid. Recheck both calendar dates when a zone change moves the chosen instant past midnight. See [booking states](https://github.com/Billy775326/frontend-md/blob/main/ux/productivity/cal/DESIGN.md).

时区紧邻时段，跨日后复核双方日期。

## Design preservation · 视觉保护

White space, rounded controls and one black action suit a sequential selection.

Keep date and time zone beside available slots. Confirm the full local date before booking.

**Trade-off** — A separate time-zone settings page hides the basis of the displayed times.

## Confirm one instant

Review the same appointment in both cities together. Mark the date rollover explicitly so changing display zones cannot reschedule the meeting.

Carry one UTC instant through timezone selection. If the slot is taken, offer nearby times in the chosen zone and preserve invitee details. Announce a date rollover in full.

**交互取舍**　把两地日期并排复核，标明东京已是次日，切换时区不改预约时刻。

## One instant and two local dates · 同一时刻与两地日期

1. Store the selected instant in UTC and format both cities from it. Switching city preserves the selection and its review. London at 23:30 on May 5, 2027 and Tokyo at 07:30 on May 6 both mean 22:30 UTC on May 5.
2. In the UX edition show both calendar dates before enabling reservation. Escape closes review and returns focus. Changing the day or time invalidates review. Reject blank names in both editions.
3. If the slot is taken at confirmation, keep the city and name. Mark the lost time, announce the conflict and focus an available choice. If the day is full, focus the other date. When both dates are full, offer to restore the local sample.
4. Show the reserved time in either city and make the name read-only. Undo reopens the same selection with the name intact. No calendar event is written and no invitation is sent.

### 中文操作规则

1. 以 UTC 存储预约时刻，由同一时刻换算两地时间。切换城市保留选择与复核结果。2027 年 5 月 5 日伦敦 23:30 和 5 月 6 日东京 07:30 均对应 5 月 5 日 UTC 22:30。
2. 体验版先展示两地日期再开放预约。按 Escape 关闭复核并归还焦点。改选日期或时段后重新复核。两版均拒绝空白姓名。
3. 确认时如遇抢占，保留城市与姓名，标明失效时段，播报原因并聚焦可选时间。当天约满时聚焦另一天，两天均满时提供恢复本地样本的入口。
4. 回执允许切换城市查看预约时间，姓名只读。撤销后保留原时段与姓名。示例不写入日历，也不发送邀请。

[Example · 示例实现](../../../examples/gallery/cal.js) · [Browser checks · 浏览器验证](../../../tests/cal.mjs)

## Acceptance

Change zones across a day boundary and verify the confirmation reflects the same instant.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#cal`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Tokyo** and check for **May 06**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Check both dates**. Look for **Next day · 07:30**.
3. Use **Single timezone** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-cal) · [Profile](../../../profiles/productivity/cal.md) · [All UX specs](../../README.md#productivity)

[Interaction path](../../../examples/gallery/routes/productivity.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
