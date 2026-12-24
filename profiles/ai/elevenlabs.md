# ElevenLabs · Audition a voice sample

[All profiles](../README.md#ai) · [中文选型](../../docs/catalog.zh-CN.md#ai) · [DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md)

**声音试听选型** — 浅色波形卡承载播放和进度，切换音色时沿用同一试读句，避免多段声音重叠。

<!-- gallery:start -->

## UI and UX example

[UX.md · 体验设计与取舍](../../ux/ai/elevenlabs/UX.md) · [Wiki walkthrough · 操作演示](https://github.com/Billy775326/frontend-md/wiki/Example-elevenlabs) · [Run locally · 离线试用](../../examples/gallery/README.md)

A producer is casting two narrators against the same final phrase and needs the voices aligned in time.

**Same action · 同一步操作**　`June` → `June · 00:08`

| DESIGN.md | DESIGN.md + UX.md |
| --- | --- |
| [![ElevenLabs · DESIGN.md](../../docs/gallery/elevenlabs-design.png)](../../docs/gallery/elevenlabs-design.png) | [![ElevenLabs · DESIGN.md + UX.md](../../docs/gallery/elevenlabs-design-ux.png)](../../docs/gallery/elevenlabs-design-ux.png) |

Use the waveform as the playback ruler. A phrase jump should move one playhead and keep that time across auditions. 波形和时间码共用一个播放位置，切到另一种声音时从同一句开始。

### Try it · 试一试

**给参与者的任务**　导演只想比较两位旁白对尾句停顿的处理。怎样确保听到的是同一句？

**试走路径**　跳到尾句，交替试听 June 与 Rowan，核对切换前后时间，再回到第八秒。

`Jump to final phrase` → `June` → `Rowan` → `Return to 00:08`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Jump to final phrase` → `00:16`　·　Undo / 返回　`Return to 00:08`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 03. Control selection](../../UX.md#03-control-selection)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L53) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/scenes/ai.js#L30) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L56) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L39)

</details>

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
