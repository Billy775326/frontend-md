# Runway · Trim a video shot

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/runwayml/DESIGN.md)

**视频片段裁切** — 暗色画面下方放入出点与时间码，键盘可精调，回放限定在选段内。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/runwayml/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-runwayml) · [Run locally · 离线试用](../../examples/gallery/README.md)

A film editor must check that a six-second loop ends before the next shot.

**Same action · 同一步操作**　`Trim to selection` → `Clip duration · 6 s`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Runway · DESIGN.md](../../docs/gallery/runwayml-design.png)](../../docs/gallery/runwayml-design.png) | [![Runway · DESIGN.md + UX.md](../../docs/gallery/runwayml-design-ux.png)](../../docs/gallery/runwayml-design-ux.png) |

Use the space below the frame for a proportional trim track. Preview the selected interval before committing and keep the source recoverable. 画面下方用等比例轨道预览入出点，预览不会裁剪原片，应用后可以恢复。

### Try it · 试一试

**给参与者的任务**　需要保留原片第四秒到第十秒的画面。交付片段有多长？如果撤回这次剪辑会怎样？

**试走路径**　裁到四至十秒，预览循环，退出后恢复完整片段。

`Trim to selection` → `Preview range` → `Exit range preview` → `Restore full clip`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Preview range` → `Loop · 04–10`　·　Undo / 返回　`Exit range preview`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 12. Responsive layouts](../../UX.md#12-responsive-layouts)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L157) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L196) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L300) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L173)

</details>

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
