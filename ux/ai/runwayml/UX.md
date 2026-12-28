# Runway · Trim a video shot

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md?plain=1#L129) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md?plain=1#L77)

**给参与者的任务**　需要保留原片第四秒到第十秒的画面。交付片段有多长？如果撤回这次剪辑会怎样？

## 视频片段裁切 · User decision

A film editor must check that a six-second loop ends before the next shot.

**体验目标**　暗色画面下方放入出点与时间码，键盘可精调，回放限定在选段内。

## Journey · 操作路径

**试走路径**　裁到四至十秒，预览循环，退出后恢复完整片段。

`Trim to selection` → `Preview range` → `Exit range preview` → `Restore full clip`

After **Preview range** look for `04–10`.

## Transfer and evaluation · 迁移与验证

For podcast edits use audio boundaries instead of frame numbers. Ask for the final duration and note end-time answers of ten seconds.

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Anchor in and out controls below the dark frame. For subframe audio edits, change the time scale before allowing finer nudges. See the [shot control states](https://github.com/Billy775326/frontend-md/blob/main/ux/ai/runwayml/DESIGN.md).

画面下按帧微调，音频精剪先切换时间尺度。

## Design preservation · 视觉保护

Edge-to-edge film imagery dominates a dark stage with restrained editorial controls.

Place in and out handles directly under the preview. Expose timecode fields for precise keyboard edits and a bounded playback loop.

**Trade-off** — Persistent tool cards over the image hide framing near the edges.

## Preserve the original take

Use the space below the frame for a proportional trim track. Preview the selected interval before committing and keep the source recoverable.

Reject an out point at or before the in point. Provide keyboard adjustment and numeric timecodes alongside touch handles. If rendering stops retain the marks, restore the original preview and offer a retry of this range.

**交互取舍**　画面下方用等比例轨道预览入出点，预览不会裁剪原片，应用后可以恢复。

## Editing contract · 剪辑约定

1. Keep the 384-frame source intact. At 24 frames per second, In 96 and Out 240 include frames 96–239. Frame 240 belongs to the next shot. The playhead can reach the exclusive boundary while the picture holds the preceding frame.
2. In the enhanced view, link numeric marks to their sliders and timecodes. Use whole frames and require In before Out. Preserve invalid entries, disable preview and applying the change, and keep the last committed cut available. Arrow keys on a mark move one frame. Left and right on the playhead move one second, or one frame with Shift.
3. Preview loops the draft without applying it. Exit or Escape restores the earlier position. Changing a mark ends the preview. Pause on interruption and keep the marks for retry. Opening the brief must not leave playback running in the background.
4. Trim applies the marks. Further changes stay pending until **Apply new marks**. Restore returns to the full take without discarding the marks. Both pages download a JSON edit list containing the applied bounds and frame rate. The local example does not encode a video.

1. 原片共 384 帧，每秒 24 帧。入点 96、出点 240 包含第 96 至 239 帧，第 240 帧属于下一镜。播放头可以到达结束边界，画面停在最后一帧有效画面。
2. 体验版的帧号、滑轨和时间码同步。入点必须早于出点，只允许整数帧。保留错误输入，禁用预览与应用，继续保留上次剪辑。标记用方向键逐帧调整，播放头左右键每次一秒，配合 Shift 每次一帧。
3. 预览仅循环草稿。退出或按 Esc 恢复之前的位置，改标记时停止循环。中断后保留标记，允许重试。打开剪辑说明时停止后台播放。
4. 裁切后修改的标记需再次应用。恢复原片保留标记。两版下载的 JSON 剪辑清单只包含已应用的边界和帧率，示例不编码视频文件。

## Acceptance

Set both endpoints by keyboard, replay and verify playback stays inside the marked range.

Watch one full preview cycle. The lake must never appear in the default loop. Change the marks to 120 and 168 without applying. Download the edit list and verify the previous cut. Simulate a rendering interruption and retry with the same marks. See [browser checks](../../../tests/runway.mjs).

完整预览一个循环，默认选段中不得出现湖面。把标记改为 120 和 168，先不应用，下载清单应仍为上次剪辑。模拟渲染中断并使用相同标记重试。

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#runwayml`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Trim to selection** and check for **Clip duration · 6 s**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview range**. Look for **Loop · 04–10**.
3. Use **Exit range preview** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-runwayml) · [Profile](../../../profiles/ai/runwayml.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
