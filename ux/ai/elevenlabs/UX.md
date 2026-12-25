# ElevenLabs · Audition a voice sample

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L347) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L394)

**给参与者的任务**　导演只想比较两位旁白对尾句停顿的处理。怎样确保听到的是同一句？

## 声音试听选型 · User decision

A producer is casting two narrators against the same final phrase and needs the voices aligned in time.

**体验目标**　浅色波形卡承载播放和进度，切换音色时沿用同一试读句，避免多段声音重叠。

## Journey · 操作路径

**试走路径**　跳到尾句，交替试听 June 与 Rowan，核对切换前后时间，再回到第八秒。

`Jump to final phrase` → `June` → `Rowan` → `Return to 00:08`

After **Rowan** look for `Rowan · 00:16` · After **Return to 00:08** look for `00:08`.

## Transfer and evaluation · 迁移与验证

For language lessons synchronize translations by phrase if durations differ. Measure unnecessary seeks after switching speaker.

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Place voice choice beside the waveform so one sentence survives a voice change. Comparing timings across different scripts requires independent playheads.

同句换音色沿用试读文本，不同台词分开定位。

## Design preservation · 视觉保护

Soft photographic gradients distinguish voices on an off-white canvas. The waveform card provides a natural playback target.

Keep the same sample sentence and timestamp when switching voices. Put play, pause and duration next to the waveform.

**Trade-off** — Simultaneous hover playback makes comparison unintelligible and excludes touch.

## One audible voice

Use the waveform as the playback ruler. A phrase jump should move one playhead and keep that time across auditions.

Stop the old player before starting a new voice. Preserve the phrase offset, clamp to the new duration and say when clamping occurred. Expose elapsed time and seek controls without drag. If loading fails let the listener resume the previous voice.

**交互取舍**　波形和时间码共用一个播放位置，切到另一种声音时从同一句开始。

## Acceptance

Switch voices midway. Only one sample plays and its place in the sentence is recoverable.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#elevenlabs`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **June** and check for **June · 00:08**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Jump to final phrase**. Look for **00:16**.
3. Use **Return to 00:08** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-elevenlabs) · [Profile](../../../profiles/ai/elevenlabs.md) · [All UX specs](../../README.md#ai)

[Interaction path](../../../examples/gallery/routes/ai.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
