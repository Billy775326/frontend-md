# ElevenLabs · Audition a voice sample

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md)

**声音试听选型** — 浅色波形卡承载播放和进度，切换音色时沿用同一试读句，避免多段声音重叠。

<!-- gallery:start -->

## UI and UX example

**Illustrative baseline · 模拟反例** — Two players compete · 两路音频同时播放

| Before · 模拟反例 | UI · 调整后 | UX · 操作结果 |
| --- | --- | --- |
| ![ElevenLabs · Two players compete](../../docs/gallery/elevenlabs-before.png) | ![ElevenLabs · June](../../docs/gallery/elevenlabs-ui.png) | ![ElevenLabs · June · 00:08](../../docs/gallery/elevenlabs-ux.png) |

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
