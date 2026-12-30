# SpaceX · Track a mission timeline

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md?plain=1#L225) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/spacex/DESIGN.md?plain=1#L267)

**给参与者的任务**　发射推迟后，北京的提醒应调到几点？保持视频暂停也能找到答案吗？

## 任务时间线跟踪 · User decision

A viewer following a delayed launch needs to update a local reminder without resuming video.

**体验目标**　黑色影像下保留独立时间线，暂停视频后仍可查看延期状态和时区。

## Journey · 操作路径

**试走路径**　显示北京时间，模拟延后半小时，再查看原时间并核对两个时区。

`Add Beijing time` → `Delay 30 min` → `View original time`

After **Delay 30 min** look for `22:30` · After **View original time** look for `22:00`.

## Transfer and evaluation · 迁移与验证

Ask the viewer for the date as well as the time after a hold crosses midnight in Beijing. Check whether they confuse the saved reminder with the new schedule. For a broadcast, keep the replay timestamp separate from any rescheduled event.

待定后新时间跨过北京午夜，请观看者同时读出日期和时间。观察是否把旧提醒当成新安排。迁移到转播场景时，回放时间也要和调整后的活动时间分开。

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Keep the dated UTC window accessible even if playback fails. A second zone helps remote viewers. For a larger audience, let viewers choose their zone and render both from one instant. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/spacex/DESIGN.md).

即便回放失败也保留带日期的 UTC 时间。异地观看者可增加第二时区。面向更多地区时允许选区，从同一时刻计算两地时间。

## Design preservation · 视觉保护

White uppercase headings and full-bleed imagery stand out against black.

Give the current milestone a text timeline below the media. Pair countdowns with an absolute time and zone.

**Trade-off** — A video-only status page hides changes when playback is unavailable.

## Keep mission time independent

Attach a time conversion to the mission clock independently of video. Propagate schedule changes to both zones together.

Keep the schedule available without video. On delay update both zone labels and dates together. If a new time is unknown, show the hold explicitly and remove the countdown.

**交互取舍**　在暂停视频时也能查看北京时间，延期后两地时钟同步更新。

## Mission 08 · 任务时间与提醒

1. The fictional window starts on June 14 at 14:00 UTC. Add Beijing time in UX to see 22:00. A 30-minute delay updates both clocks. Original time opens a labeled history entry and never rolls back the current window.
2. Save a reminder for this visit. A delay marks it as needing an update. Keep its previous time distinguishable until the viewer updates or clears it. This preview sends no notifications.
3. Put the launch on hold. Hide the target times and suspend the reminder. The new window is June 14 at 16:20 UTC, which falls on June 15 at 00:20 in Beijing. Resetting the schedule leaves the saved reminder independent.
4. Play or pause the June 12 rehearsal. Changing the timeline must not seek, start or interrupt the video. Return from the guide to the paused position. Media failure leaves the text schedule and controls available.

### 中文操作规则

1. 模拟窗口从 6 月 14 日 14:00 UTC 开始。UX 版加上北京时间后显示 22:00。延后半小时同时更新两地时间。查看原定时间时标明已被取代，不回滚当前窗口。
2. 提醒仅保留在本次访问中。延期后标明需要更新。更新或清除前，区分旧提醒和新时间。示例不发送通知。
3. 发射待定时撤下目标时间并暂停提醒。新窗口为 6 月 14 日 16:20 UTC，对应北京 6 月 15 日 00:20。重置安排不覆盖已保存提醒。
4. 可以播放或暂停 6 月 12 日的预演。时间线变化不跳转、启动或中断回放。从说明页返回时保留暂停位置。媒体加载失败时仍可使用文字时间线和相关操作。

[Example · 示例实现](../../../examples/gallery/spacex.js) · [Browser checks · 浏览器验证](../../../tests/spacex.mjs)

## Acceptance

Pause media and delay the scheduled event. The new time and status remain readable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#spacex`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Delay 30 min** and check for **14:30 UTC**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Add Beijing time**. Look for **22:00**.
3. Use **UTC only** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-spacex) · [Profile](../../../profiles/media/spacex.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
