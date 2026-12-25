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

For a broadcast schedule tie reminders to one instant. Ask for the revised local time and verify the player stayed paused.

## Control choice and limits · 控件与适用边界

[Live updates · 实时变化](../../../patterns/feedback/live.md)　Keep mission status and zone in a timeline independent of playback. A replay needs its recorded date alongside any live launch changes.

任务时间线独立于视频，回放时间与实时变更分开。

## Design preservation · 视觉保护

White uppercase headings and full-bleed imagery stand out against black.

Give the current milestone a text timeline below the media. Pair countdowns with an absolute time and zone.

**Trade-off** — A video-only status page hides changes when playback is unavailable.

## Keep mission time independent

Attach a time conversion to the mission clock independently of video. Propagate schedule changes to both zones together.

Keep the schedule available without video. On delay update both zone labels and dates together. If a new time is unknown, show the hold explicitly and remove the countdown.

**交互取舍**　在暂停视频时也能查看北京时间，延期后两地时钟同步更新。

## Acceptance

Pause media and delay the scheduled event. The new time and status remain readable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#spacex`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Delay 30 min** and check for **14:30 UTC**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Add Beijing time**. Look for **22:00**.
3. Use **UTC only** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-spacex) · [Profile](../../../profiles/media/spacex.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
