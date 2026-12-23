# Suno · Compare generated takes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md?plain=1#L639) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md?plain=1#L703)

**生成歌曲多版本试听**　深色试听区按提示词归组，切换短版本时校正进度并停止旧音频。

## Design fit

Ivory pills sit on a dark listening surface with expressive cover art.

Group takes by prompt. Synchronize a single playback position across candidates and keep the chosen take labeled.

**Trade-off** — Independent auto-playing cards prevent meaningful listening comparisons.

## Switch without overlap

Offer a common zero point for auditioning takes of unequal length. Restore the original listening position only within the current duration.

Stop the previous take before the new one starts. If loading fails retain its last position and offer resume. Announce a shortened playhead explicitly and expose timing without audio.

**交互取舍**　从同一起点比对两段试听，返回原进度时限制在当前版本时长内。

## Acceptance

Switch to a shorter take beyond its end. Show the adjusted position and stop the old audio.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#suno`. The two pages use the same fictional records. The prototype illustrates the interactions below. Verify the broader requirements above in the adopting product.

1. In either version, choose **Take B** and check for **Clamped to 00:24**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Audition from start**. Look for **00:00 / 01:00**.
3. Use **Restore playhead** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-suno) · [Profile](../../../profiles/media/suno.md) · [All UX specs](../../README.md#media)
