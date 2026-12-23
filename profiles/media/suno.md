# Suno · Compare generated takes

[All profiles](../README.md#media) · [中文选型](../../docs/catalog.zh-CN.md#media) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md)

**生成歌曲多版本试听** — 深色试听区按提示词归组，切换短版本时校正进度并停止旧音频。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Independent players obscure the playhead · 各版本进度相互独立

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![Suno · Independent players obscure the playhead](../../docs/gallery/suno-before.png) | ![Suno · Take B](../../docs/gallery/suno-ui.png) | ![Suno · Clamped to 00:24](../../docs/gallery/suno-ux.png) |

**Try · 试一试**　`Take B` → `Clamped to 00:24`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Gallery-media)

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
