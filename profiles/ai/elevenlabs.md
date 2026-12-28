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

Play the selected line twice, once per narrator. Keep the download tied to the producer’s pick while they audition the other voice. 点选台词即可依次对听两位旁白。切换试听时，下载目标始终跟随已选定的声音。

### Try it · 试一试

**给参与者的任务**　导演要比较两位旁白在最后一个词前的停顿。选好后再听听另一位，把最终选定的完整录音交给剪辑师。

**试走路径**　跳到尾句，交替试听 June 与 Rowan，核对切换前后时间，再回到第八秒。

`Jump to final phrase` → `June` → `Rowan` → `Return to 00:08`

**Reset for a separate trial · 重置后另试**

**UX.md**　`Jump to final phrase` → `00:16`　·　Undo / 返回　`Return to 00:08`

<details>
<summary>Implementation and rules · 实现与规范</summary>

Both views use the same fictional data. 两版使用相同的模拟数据。

[UX.md · 03. Control selection](../../UX.md#03-control-selection)

[Page data · 页面数据](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/pages.js#L53) · [Interaction · 交互](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/elevenlabs.js#L26) · [UX code · 交互实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/interactions/ai.js#L56) · [Journey · 流程实现](https://github.com/Billy775326/frontend-md/blob/main/examples/gallery/routes/ai.js#L39)

</details>

<!-- gallery:end -->

## Visual evidence

Soft photographic gradients distinguish voices on an off-white canvas. The waveform card provides a natural playback target.

[Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L347) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L394)

## Proposed interaction

Follow the script on the waveform. Play a line in both voices, then pick a full take independently of the current preview.

## Trade-off

Separate players let two readings overlap. A shared ruler works here because both recordings use the same sentence boundaries.

## Acceptance case

Pick June, compare the last line starting with Rowan, then download. Both voices should play in sequence and the file should contain June’s entire take.
