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

Ask an editor to compare the openings after moving from 38 seconds to a 24-second cut. Check whether they can explain why the current endpoint differs from the saved cue. For video edits, also test the final decodable frame.

从第 38 秒切换到 24 秒剪辑，再比较两个开头。检查编辑者能否解释当前终点与保存位置不同的原因。迁移到视频时还需验证最后一个可解码帧。

## Control choice and limits · 控件与适用边界

[Playback and time · 播放与时间定位](../../../patterns/layout/playhead.md)　Use one slider and transport for both edits. A different arrangement can require section markers instead of shared seconds. Keep the original cue distinct from the temporary opening audition. [Visual states](https://github.com/Billy775326/frontend-md/blob/main/ux/media/suno/DESIGN.md).

两段剪辑共用滑块和播放控件。编曲结构不同时可按段落定位。原定位点和临时从头试听的位置分别保存。

## Design preservation · 视觉保护

Ivory pills sit on a dark listening surface with expressive cover art.

Group takes by prompt. Synchronize a single playback position across candidates and keep the chosen take labeled.

**Trade-off** — Independent auto-playing cards prevent meaningful listening comparisons.

## Switch without overlap

Offer a common zero point for auditioning takes of unequal length. Restore the original listening position only within the current duration.

Stop the previous take before the new one starts. If loading fails retain its last position and offer resume. Announce a shortened playhead explicitly and expose timing without audio.

**交互取舍**　从同一起点比对两段试听，返回原进度时限制在当前版本时长内。

## Night train · 试听切换

1. Start paused at 00:38 of the full recording. Selecting Take B stops playback and shows the end of the 24-second edit. Switch straight back to Take A to recover 00:38.
2. In UX, Audition from start remembers the cue and plays from zero. Restore playhead pauses and returns to the saved cue within the selected duration. Switching edits during that audition must preserve the return point.
3. Seeking or replaying directly changes the shared position. Support touch, arrow keys, Home and End. Use only one audio element.
4. On failure retain the time and name the failed state. Retry the selected recording from the retained time. The short edit is an excerpt with a fade. Both recordings are local.

### 中文操作规则

1. 完整版从 00:38 暂停开始。选择 Take B 时停止播放，显示 24 秒剪辑的终点。直接切回 Take A 后回到 00:38。
2. UX 版从头试听会记住原位置并从零播放。恢复操作暂停音频，在当前版本时长内回到保存的位置。试听期间切换版本仍保留返回点。
3. 直接拖动或重播会改变共享位置。支持触控、方向键、Home 和 End。全程只用一个音频元素。
4. 加载失败时保留时间，明确显示失败状态。重试从保留位置播放当前录音。短版为带淡出的节选，两段音频均在本地。

[Example · 示例实现](../../../examples/gallery/suno.js) · [Browser checks · 浏览器验证](../../../tests/suno.mjs)

## Acceptance

Switch to a shorter take beyond its end. Show the adjusted position and stop the old audio.

### Try the prototype · 本地验证

Open the [gallery](../../../examples/gallery/README.md) at `index.html#suno`. The two pages use the same fictional records. Use Reset before each trial. The product requirements above may need additional integration tests.

1. In either version, choose **Take B** and check for **Clamped to 00:24**.
2. Reset, select **DESIGN.md + UX.md**, then choose **Audition from start**. Look for **00:00 / 01:00**.
3. Use **Restore playhead** to reverse the change. Repeat with the keyboard and on a phone.

[Full pages · 整页对照](https://github.com/Billy775326/frontend-md/wiki/Example-suno) · [Profile](../../../profiles/media/suno.md) · [All UX specs](../../README.md#media)

[Interaction path](../../../examples/gallery/routes/media.js) · [Browser checks](../../../tests/routes.mjs) · [如何验证](../../../docs/FRONTEND.zh-CN.md)
