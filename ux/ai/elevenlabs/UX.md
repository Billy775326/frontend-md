# ElevenLabs · Audition a voice sample

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L347) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/elevenlabs/DESIGN.md?plain=1#L394)

**声音试听选型**　浅色波形卡承载播放和进度，切换音色时沿用同一试读句，避免多段声音重叠。

## Design fit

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#elevenlabs`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **June** and check for **June · 00:08**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Jump to final phrase**. Look for **00:16**.
3. Use **Return to 00:08** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-elevenlabs) · [Profile](../../../profiles/ai/elevenlabs.md) · [All UX specs](../../README.md#ai)
