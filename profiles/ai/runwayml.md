# Runway · Trim a video shot

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md)

**视频片段裁切** — 暗色画面下方放入出点与时间码，键盘可精调，回放限定在选段内。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L157) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L227)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Runway · DESIGN.md](../../docs/gallery/runwayml-design.png)](../../docs/gallery/runwayml-design.png) | [![Runway · DESIGN.md + UX.md](../../docs/gallery/runwayml-design-ux.png)](../../docs/gallery/runwayml-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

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
