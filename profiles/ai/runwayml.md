# Runway · Trim a video shot

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md)

**视频片段裁切** — 暗色画面下方放入出点与时间码，键盘可精调，回放限定在选段内。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Tools displace the shot · 工具栏占据取景空间

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Runway · Tools displace the shot](../../docs/gallery/runwayml-before.png) | ![Runway · Trim to selection](../../docs/gallery/runwayml-ui.png) | ![Runway · Clip duration · 6 s](../../docs/gallery/runwayml-ux.png) |

**Try · 试一试**　`Trim to selection` → `Clip duration · 6 s`

[UX.md · 12. Responsive layouts](../../UX.md#12-responsive-layouts) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-runwayml)

<!-- gallery:end -->

## Visual evidence

Edge-to-edge film imagery dominates a dark stage with restrained editorial controls.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md?plain=1#L129) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md?plain=1#L77)

## Proposed interaction

Place in and out handles directly under the preview. Expose timecode fields for precise keyboard edits and a bounded playback loop.

## Trade-off

Persistent tool cards over the image hide framing near the edges.

## Acceptance case

Set both endpoints by keyboard, replay and verify playback stays inside the marked range.
