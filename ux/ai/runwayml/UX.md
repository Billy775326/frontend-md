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

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Anchor in and out controls below the dark frame. For subframe audio edits, change the time scale before allowing finer nudges.

画面下按帧微调，音频精剪先切换时间尺度。

## Design preservation · 视觉保护

Edge-to-edge film imagery dominates a dark stage with restrained editorial controls.

Place in and out handles directly under the preview. Expose timecode fields for precise keyboard edits and a bounded playback loop.

**Trade-off** — Persistent tool cards over the image hide framing near the edges.

## Preserve the original take

Use the space below the frame for a proportional trim track. Preview the selected interval before committing and keep the source recoverable.

Reject an out point at or before the in point. Provide keyboard adjustment and numeric timecodes alongside touch handles. If rendering stops retain the marks, restore the original preview and offer a retry of this range.

**交互取舍**　画面下方用等比例轨道预览入出点，预览不会裁剪原片，应用后可以恢复。

## Acceptance

Set both endpoints by keyboard, replay and verify playback stays inside the marked range.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#runwayml`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Trim to selection** and check for **Clip duration · 6 s**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview range**. Look for **Loop · 04–10**.
3. Use **Exit range preview** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-runwayml) · [Profile](../../../profiles/ai/runwayml.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
