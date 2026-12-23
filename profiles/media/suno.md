# Suno · Compare generated takes

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md)

**生成歌曲多版本试听** — 深色试听区按提示词归组，切换短版本时校正进度并停止旧音频。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L941) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/media.js#L175)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![Suno · DESIGN.md](../../docs/gallery/suno-design.png)](../../docs/gallery/suno-design.png) | [![Suno · DESIGN.md + UX.md](../../docs/gallery/suno-design-ux.png)](../../docs/gallery/suno-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`Take B` → `Clamped to 00:24`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-suno)

<!-- gallery:end -->

## Visual evidence

Ivory pills sit on a dark listening surface with expressive cover art.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md?plain=1#L639) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md?plain=1#L703)

## Proposed interaction

Group takes by prompt. Synchronize a single playback position across candidates and keep the chosen take labeled.

## Trade-off

Independent auto-playing cards prevent meaningful listening comparisons.

## Acceptance case

Switch to a shorter take beyond its end. Show the adjusted position and stop the old audio.
