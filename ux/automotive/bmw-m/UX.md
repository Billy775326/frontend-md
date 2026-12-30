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

Ask the driver for the duration of sector two and the lap clock at its end. Test again with an unrecorded sector to see if timing remains discoverable independently of playback.

请驾驶者分别读出第二段用时和结束时的整圈计时，再用缺少录像的赛段检查能否独立找到计时数据。

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Choose a numbered sector to seek within the recorded lap. The timing feed can extend beyond recording coverage. Keep the unrecorded sector selectable for timing. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/automotive/bmw-m/DESIGN.md).

选择编号赛段定位回放。计时范围可能超过录像覆盖，仍允许选中未录制赛段查看时间。

## Design preservation · 视觉保护

White uppercase type over dark motorsport photography highlights event identity.

Keep a track outline beside split times. Selecting a sector seeks the recording and marks the corresponding segment.

**Trade-off** — A looping highlight reel hides exact sector boundaries.

## Align the sector clock

Scrub between sectors using the numbered controls. Put elapsed time beside the selected interval so a driver need not subtract timestamps.

Drive frame and interval from the same lap and sector. If footage is missing, keep timing accessible and identify the missing interval. Provide direct keyboard sector selection.

**交互取舍**　在赛段时间轴上同时核对单段用时和起止时间，换段后更新定位。

## Read lap and sector time · 核对整圈与分段时间

1. Lap 04 uses boundaries at 0, 34, 62 and 91 seconds. Select a recorded sector to pause and seek to its start. Scrubbing and playback update the same sector indicator.
2. The second sector starts at 00:34 and ends at 01:02. Its duration is 28 seconds. Keep that duration visible when the full split list is closed.
3. The simulated track recording ends at 62 seconds. Replay starts from zero. Explicitly selecting sector three stops the video and shows its 29 seconds on the static track. Disable playback and scrubbing until a recorded sector is chosen.
4. Ignore transient media resets during a load error. Preserve the selected time for retry and keep the split list usable. A missing recording has no retry action.

### 中文操作规则

1. 第四圈边界为 0、34、62、91 秒。选中已录制赛段时暂停并定位到起点。拖动与播放均更新同一赛段标记。
2. 第二段从 00:34 至 01:02，实际用时 28 秒。收起全部分段列表后仍显示当前段用时。
3. 模拟录像到 62 秒结束，重播从零开始。主动选择第三段后停止视频，显示静态路线和 29 秒用时。选择可回放赛段之前禁用播放和拖动。
4. 加载失败时忽略媒体临时归零，保留重试位置，分段列表继续可用。未录制的赛段不提供重试。

[Example · 示例实现](../../../examples/gallery/bmw-m.js) · [Browser checks · 浏览器验证](../../../tests/bmw-m.mjs)

## Acceptance

Select sector two by keyboard and verify the timeline, track and split label agree.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#bmw-m`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Sector 2** and check for **00:34 — 01:02**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Show splits**. Look for **34 seconds**.
3. Use **Hide splits** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-bmw-m) · [Profile](../../../profiles/automotive/bmw-m.md) · [All UX specs](../../README.md#automotive)

[Interaction path](../../../examples/gallery/routes/automotive.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
