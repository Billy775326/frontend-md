# Suno · Compare generated takes

[DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md) · [Layout](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md?plain=1#L639) · [Components](https://github.com/VoltAgent/awesome-design-md/blob/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/suno/DESIGN.md?plain=1#L703)

**给参与者的任务**　把试听从长版本换成短版本。刚才的位置还有效吗？从头听过后能回到哪里？

## 生成歌曲多版本试听 · User decision

A songwriter switching takes needs a valid time inside the shorter recording.

**体验目标**　深色试听区按提示词归组，切换短版本时校正进度并停止旧音频。

## Journey · 操作路径

**试走路径**　切到短版本，核对播放头截断位置，从头试听，再恢复进度。

`Take B` → `Audition from start` → `Restore playhead`

After **Audition from start** look for `00:00 / 00:24` · After **Restore playhead** look for `Clamped`.

## Transfer and evaluation · 迁移与验证

For video alternates bound each seek to the clip. Ask whether the previous time was valid and listen for overlapping playback in a live player.

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Group audition controls by prompt and stop the prior take. If a shorter variant ends before the current offset, show the new start explicitly.

按提示词分组试听，短版本超出时长需明确新起点。

## Design preservation · 视觉保护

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

Open the [gallery](../../../examples/gallery/README.md) at `index.html#suno`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Take B** and check for **Clamped to 00:24**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Audition from start**. Look for **00:00 / 01:00**.
3. Use **Restore playhead** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-suno) · [Profile](../../../profiles/media/suno.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
