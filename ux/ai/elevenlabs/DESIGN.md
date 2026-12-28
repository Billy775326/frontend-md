# ElevenLabs · The empty station

[Upstream waveform card](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L416) · [Interaction rules](UX.md) · [Studio styles](../../../examples/gallery/elevenlabs.css) · [Browser checks](../../../tests/elevenlabs.mjs)

The original reference places a play button, waveform and voice information on a rounded light card. The following states belong to this two-narrator example.

原参考使用浅色圆角卡片集中呈现播放键、波形和音色信息。以下状态由本项目为双旁白试听场景补充。

## Waveform and time · 波形与时间

| State | Visible cues |
| --- | --- |
| Ready or paused | Keep the dark circular Play button beside the waveform. Put the narrator and elapsed time under the left edge of the waveform, with the duration on the right. Use tabular digits. |
| Fine adjustment | Use the same clock for a fractional position such as **Rowan · 00:08.1** and a whole second such as **Rowan · 00:08**. Keep the total at **00:20**. The return label uses the same precision as the saved position. |
| Focus | A blue three-pixel outline encloses the waveform. The slim dark playhead and the pale violet cue highlight remain visible inside it. |
| Playing | The play icon changes to Pause. The dark portion of the waveform grows continuously while the time label advances in whole seconds. |
| End or error | At the end the playhead rests at the right edge and the Play icon returns. A playback failure has a text alert below the clock, including the affected voice and recovery options. |

时间沿用波形下方的原位置和等宽数字。手动定位和暂停时，有小数就显示到十分之一秒，整秒保持原格式。播放时波形连续推进，时间按整秒显示。焦点描边、播放游标和句子高亮各自独立。

## Narrators and script · 旁白与台词

The active narrator has a dark outline and checked circle. Keep the colored voice orbs visible in the compact layout. In the UX version a shaded script line matches the highlighted waveform interval. Show the comparison order beside the button and distinguish the picked download with a checkmark and the narrator's name. A new preview must leave that mark legible.

当前试听音色使用深色描边和圆形勾号，窄屏保留渐变色球。增强版中，台词底色与波形区间对应。对听顺序靠近操作按钮。下载区单独使用勾号和姓名标明已选旁白。
