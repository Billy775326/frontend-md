# BMW M · Explore a circuit lap

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md?plain=1#L329) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/bmw-m/DESIGN.md?plain=1#L381)

**给参与者的任务**　查看第四圈的第二段。该段实际用了多长时间，为什么和结束时刻不同？

## 赛道圈速分析 · User decision

A circuit analyst wants the second sector duration without confusing elapsed lap time with split time.

**体验目标**　深色赛道图与分段时间联动，选择区段同步定位视频。

## Journey · 操作路径

**试走路径**　定位第二段，显示分段计时，切回第一段核对边界。

`Sector 2` → `Show splits` → `Sector 1`

After **Show splits** look for `28 seconds` · After **Sector 1** look for `34 seconds`.

## Transfer and evaluation · 迁移与验证

For workout intervals distinguish clock position from segment duration. Ask for the duration of sector two in seconds.

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Let a sector on the dark track seek the replay. Without a matching lap timestamp, leave timing readable and disable that jump.

赛段联动同圈视频，时间戳缺失时仅展示计时。

## Design preservation · 视觉保护

White uppercase type over dark motorsport photography highlights event identity.

Keep a track outline beside split times. Selecting a sector seeks the recording and marks the corresponding segment.

**Trade-off** — A looping highlight reel hides exact sector boundaries.

## Align the sector clock

Scrub between sectors using the numbered controls. Put elapsed time beside the selected interval so a driver need not subtract timestamps.

Drive frame and interval from the same lap and sector. If footage is missing, keep timing accessible and identify the missing interval. Provide direct keyboard sector selection.

**交互取舍**　在赛段时间轴上同时核对单段用时和起止时间，换段后更新定位。

## Acceptance

Select sector two by keyboard and verify the timeline, track and split label agree.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#bmw-m`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sector 2** and check for **00:34 — 01:02**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show splits**. Look for **34 seconds**.
3. Use **Hide splits** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-bmw-m) · [Profile](../../../profiles/automotive/bmw-m.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
