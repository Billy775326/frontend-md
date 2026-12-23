# ElevenLabs · Audition a voice sample

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md)

**声音试听选型** — 浅色波形卡承载播放和进度，切换音色时沿用同一试读句，避免多段声音重叠。

<!-- gallery:start -->

## UI and UX example

Same task and fictional data · 两版使用相同的演示数据　[Page · 页面](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L53) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L61)

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![ElevenLabs · DESIGN.md](../../docs/gallery/elevenlabs-design.png)](../../docs/gallery/elevenlabs-design.png) | [![ElevenLabs · DESIGN.md + UX.md](../../docs/gallery/elevenlabs-design-ux.png)](../../docs/gallery/elevenlabs-design-ux.png) |

Keep the working surface visible while inspecting a setting. Zoom in or collapse the inspector for more space. 在工作区旁核对设置，可放大画布或收起检查器，保留编辑状态。

**Try · 试一试**　`June` → `June · 00:08`

[UX.md · 03. Control selection](../../UX.md#03-control-selection) · [Run locally](../../examples/gallery/README.md) · [Wiki gallery](https://github.com/Billy775326/frontend-md/wiki/Example-elevenlabs)

<!-- gallery:end -->

## Visual evidence

Soft photographic gradients distinguish voices on an off-white canvas. The waveform card provides a natural playback target.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L347) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L394)

## Proposed interaction

Keep the same sample sentence and timestamp when switching voices. Put play, pause and duration next to the waveform.

## Trade-off

Simultaneous hover playback makes comparison unintelligible and excludes touch.

## Acceptance case

Switch voices midway. Only one sample plays and its place in the sentence is recoverable.
