# Runway · Trim a video shot

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md?plain=1#L129) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md?plain=1#L77)

**视频片段裁切**　暗色画面下方放入出点与时间码，键盘可精调，回放限定在选段内。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#runwayml`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Trim to selection** and check for **Clip duration · 6 s**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Preview range**. Look for **Loop · 04–10**.
3. Use **Exit range preview** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-runwayml) · [Profile](../../../profiles/ai/runwayml.md) · [All UX specs](../../README.md#ai)
